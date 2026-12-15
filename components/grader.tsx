"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Candidate, Stage } from "@/lib/grader";
import { ReportView } from "@/components/grader-report";
import { Scan, type Live } from "@/components/grader-scan";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/links";
import { getUtms, persistUtms, track } from "@/lib/track";

const inputCls =
  "w-full rounded-[10px] border border-line bg-background px-4 py-3 text-lg outline-none transition focus:border-foreground";

type Step = "find" | "pick" | "contact" | "working" | "report" | "limit";

/**
 * `owner` is the private grader at /grader/owner: no contact step, and each report gets a link to send.
 * `children` is the explainer under the grader. It shows only on the first screen, so it never sits
 * under the form steps, the waiting screen or a report.
 */
export function Grader({ owner = false, children }: { owner?: boolean; children?: React.ReactNode }) {
  const [step, setStep] = useState<Step>("find");
  const [q, setQ] = useState("");
  const [company, setCompany] = useState(""); // hidden field; only a bot fills it in
  const [shops, setShops] = useState<Candidate[]>([]);
  const [shop, setShop] = useState<Candidate | null>(null);
  const [contact, setContact] = useState({ fullName: "", phone: "", email: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // What the server has sent so far: the shop, the shops around it, then the finished report.
  const [live, setLive] = useState<Live>({});
  // The id of the saved copy of the report (owner only).
  const [share, setShare] = useState<string | null>(null);

  useEffect(() => persistUtms(), []);

  async function find(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/grader/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q, company, owner }),
      });
      const json = await res.json();
      if (res.status === 429) return setStep("limit");
      if (!res.ok) return setError(json.error || "Something went wrong. Please try again.");
      setShops(json.shops);
      setStep("pick");
      if (!owner) track("GraderSearch");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (shop) run(shop);
  }

  async function run(shop: Candidate) {
    setError("");
    setLive({});
    setShare(null);
    setStep("working");
    window.scrollTo({ top: 0 });
    const fail = (message?: string) => {
      setError(message || "Something went wrong. Please try again.");
      setStep(owner ? "pick" : "contact");
    };
    try {
      const res = await fetch("/api/grader/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placeId: shop.id, ...contact, company, owner, utm: getUtms() }),
      });
      if (res.status === 429) return setStep("limit");
      if (!res.ok || !res.body) return fail((await res.json().catch(() => ({}))).error);

      // The answer arrives as one JSON line per stage: the shop, the shops around it, then the report.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let settled = false;
      const take = (stage: Stage) => {
        if (stage.type === "shop") return setLive((l) => ({ ...l, shop: stage.shop, aiQuestions: stage.aiQuestions }));
        if (stage.type === "field") return setLive((l) => ({ ...l, rivals: stage.rivals, ranks: stage.ranks }));
        settled = true;
        if (stage.type === "limit") setStep("limit");
        else if (stage.type === "error") fail(stage.error);
        else {
          setLive((l) => ({ ...l, shop: stage.report.shop, rivals: stage.report.rivals, ranks: stage.report.ranks, report: stage.report }));
          setShare(stage.share ?? null);
          // The owner's own runs are not leads.
          if (owner) return;
          track("GraderReport", { score: stage.report.score });
          window.fbq?.("track", "Lead");
        }
      };
      for (;;) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });
        let end: number;
        while ((end = buffer.indexOf("\n")) >= 0) {
          const line = buffer.slice(0, end).trim();
          buffer = buffer.slice(end + 1);
          if (line) take(JSON.parse(line) as Stage);
        }
        if (done) break;
      }
      if (buffer.trim()) take(JSON.parse(buffer) as Stage);
      // The connection closed with no report and no message: treat it as a failure.
      if (!settled) fail();
    } catch {
      fail();
    }
  }

  // The waiting screen has played through and the report is in.
  const showReport = () => {
    setStep("report");
    window.scrollTo({ top: 0 });
  };

  if (step === "working") return <Scan live={live} name={shop?.name ?? "your shop"} onDone={showReport} />;
  if (step === "report" && live.report) {
    if (!owner) return <ReportView report={live.report} />;
    return (
      <>
        <ShareBar id={share} onAgain={() => setStep("find")} />
        <ReportView report={live.report} />
      </>
    );
  }

  const heading =
    step === "pick"
      ? shops.length
        ? "Which one is yours?"
        : "We couldn't find that shop"
      : step === "contact"
        ? "Where should we send your report?"
        : step === "limit"
          ? owner
            ? "The grader has reached its limit"
            : "The grader is busy right now"
          : owner
            ? "Run a report to send"
            : "Enter your shop's name to see your Google score";

  return (
    <>
    <section className="flex min-h-[calc(100dvh-4rem)] flex-col bg-panel">
      <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-24">
        <h1 className="mx-auto max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-[2.5rem]">
          {heading}
        </h1>

        {step === "find" && (
          <>
            <p className="mt-3 text-lg text-muted">
              {owner
                ? "Your private grader. No lead is added. Each report gets a link you can send."
                : "Free for sign and print shops. See where you rank and who's beating you, in about a minute."}
            </p>
            <form onSubmit={find} className="mt-8">
              <label
                htmlFor="grader-q"
                className="block cursor-text rounded-[28px] bg-panel-2 p-4 text-left transition focus-within:bg-background focus-within:shadow-[0_0_0_2px_var(--ink)] sm:p-5"
              >
                <span className="sr-only">Your shop&apos;s name and city</span>
                <input
                  id="grader-q"
                  className="w-full bg-transparent text-lg outline-none placeholder:text-muted"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={owner ? "Shop name and city" : "Find your sign shop: name and city"}
                  required
                  minLength={3}
                  maxLength={120}
                  autoComplete="organization"
                />
                <span className="mt-4 flex justify-end sm:mt-6">
                  <button
                    type="submit"
                    disabled={busy}
                    aria-label={busy ? "Searching" : "Find my shop"}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition hover:opacity-90 disabled:opacity-60"
                  >
                    {busy ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    ) : (
                      <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" />
                      </svg>
                    )}
                  </button>
                </span>
              </label>
              <input
                type="text"
                name="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="hidden"
              />
            </form>
            <ul className={owner ? "hidden" : "mt-6 flex flex-wrap justify-center gap-2.5"}>
              {[
                { t: "Where do I rank on Google?", d: "M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm4.5-1.5L17 17" },
                { t: "What's my website missing?", d: "M3 5h14v10H3zM3 8h14M6.5 12h4" },
                { t: "Who's beating me and how?", d: "M3 7l3.5 3L10 5l3.5 5L17 7l-1.5 8h-11z" },
              ].map((c) => (
                <li key={c.t}>
                  <button
                    type="button"
                    onClick={() => document.getElementById("grader-q")?.focus()}
                    className="flex items-center gap-2.5 rounded-full bg-panel-2 py-1.5 pl-1.5 pr-4 font-medium transition hover:bg-background hover:shadow-[0_0_0_1px_var(--border)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-bright text-accent-ink">
                      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d={c.d} />
                      </svg>
                    </span>
                    {c.t}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {step === "pick" && (
          <div className="mx-auto mt-8 max-w-lg text-left">
            {!shops.length && <p className="text-center text-muted">Try the name the way it appears on Google Maps, with your city.</p>}
            <ul className="grid gap-3">
              {shops.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setShop(s);
                      if (owner) run(s);
                      else setStep("contact");
                    }}
                    className="w-full rounded-2xl border border-line bg-background px-5 py-4 text-left transition hover:border-foreground"
                  >
                    <span className="block text-lg font-semibold">{s.name}</span>
                    <span className="block text-muted">{s.address}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center">
              <button type="button" onClick={() => setStep("find")} className="font-medium underline underline-offset-4">
                Search again
              </button>
            </p>
          </div>
        )}

        {step === "contact" && shop && (
          <form onSubmit={submit} className="mx-auto mt-3 grid max-w-lg gap-4 text-left">
            <p className="text-center text-lg text-muted">
              {shop.name}, {shop.address}
            </p>
            <div className="mt-4 grid gap-4 rounded-[28px] border border-line bg-background p-5 sm:p-7">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Your name</span>
                <input className={inputCls} value={contact.fullName} onChange={(e) => setContact({ ...contact, fullName: e.target.value })} autoComplete="name" required />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Mobile number</span>
                <input className={inputCls} type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} autoComplete="tel" required />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Email</span>
                <input className={inputCls} type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} autoComplete="email" required />
              </label>
              <button type="submit" className="btn-primary w-full text-lg">
                Get my score
              </button>
              <p className="text-xs text-muted">
                By continuing you agree that Leadmill may contact you by phone, text or email about
                your report. We never sell your information. See our{" "}
                <Link href="/privacy" className="underline">
                  privacy policy
                </Link>
                .
              </p>
            </div>
          </form>
        )}

        {step === "limit" && owner && (
          <p className="mt-3 text-lg text-muted">
            The private grader runs up to 30 reports a day, and the whole grader stops at its Google spending limit for the
            month. One of those has been reached.
          </p>
        )}

        {step === "limit" && !owner && (
          <div className="mt-3">
            <p className="text-lg text-muted">
              Book a call and we&apos;ll run your report with you on the phone, or call{" "}
              <a href={PHONE_HREF} className="font-medium text-accent-text">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <Link href="/apply" className="btn-primary mt-6 text-lg">
              Book a call
            </Link>
          </div>
        )}

        {error && (
          <p role="alert" className="mt-5 font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    </section>
    {step === "find" && children}
    </>
  );
}

/** Above the owner's report: the link to send, and a way to run the next shop. */
function ShareBar({ id, onAgain }: { id: string | null; onAgain: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = id ? `${window.location.origin}/grader/r/${id}` : "";
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link", url);
    }
  }
  return (
    <section className="border-b border-line bg-panel">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted">Link to send</p>
          {id ? (
            <a href={url} target="_blank" rel="noreferrer" className="block truncate text-lg font-medium underline underline-offset-4">
              {url.replace(/^https?:\/\//, "")}
            </a>
          ) : (
            <p className="text-lg text-danger">This report could not be saved, so it has no link. Run it again.</p>
          )}
        </div>
        <div className="flex shrink-0 gap-3">
          {id && (
            <button type="button" onClick={copy} className="btn-primary">
              {copied ? "Copied" : "Copy link"}
            </button>
          )}
          <button type="button" onClick={onAgain} className="rounded-[10px] border border-line bg-background px-5 py-3 font-medium transition hover:border-foreground">
            Run another shop
          </button>
        </div>
      </div>
    </section>
  );
}
