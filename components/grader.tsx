"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Candidate, Check, Report } from "@/lib/grader";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/links";
import { getUtms, persistUtms, track } from "@/lib/track";

const inputCls =
  "w-full rounded-[10px] border border-line bg-background px-4 py-3 text-lg outline-none transition focus:border-foreground";

const WAITING = [
  "Finding your Google listing…",
  "Running the searches your buyers type…",
  "Seeing who is above you…",
  "Opening your website on a phone…",
  "Scoring your shop…",
];

type Step = "find" | "pick" | "contact" | "working" | "report" | "limit";

export function Grader() {
  const [step, setStep] = useState<Step>("find");
  const [q, setQ] = useState("");
  const [company, setCompany] = useState(""); // hidden field; only a bot fills it in
  const [shops, setShops] = useState<Candidate[]>([]);
  const [shop, setShop] = useState<Candidate | null>(null);
  const [contact, setContact] = useState({ fullName: "", phone: "", email: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => persistUtms(), []);
  useEffect(() => {
    if (step !== "working") return;
    const id = setInterval(() => setTick((t) => Math.min(t + 1, WAITING.length - 1)), 4500);
    return () => clearInterval(id);
  }, [step]);

  async function find(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/grader/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q, company }),
      });
      const json = await res.json();
      if (res.status === 429) return setStep("limit");
      if (!res.ok) return setError(json.error || "Something went wrong. Please try again.");
      setShops(json.shops);
      setStep("pick");
      track("GraderSearch");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (!shop) return;
    setError("");
    setTick(0);
    setStep("working");
    try {
      const res = await fetch("/api/grader/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placeId: shop.id, ...contact, company, utm: getUtms() }),
      });
      const json = await res.json();
      if (res.status === 429) return setStep("limit");
      if (!res.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        return setStep("contact");
      }
      setReport(json.report);
      setStep("report");
      window.scrollTo({ top: 0 });
      track("GraderReport", { score: json.report.score });
      window.fbq?.("track", "Lead");
    } catch {
      setError("Something went wrong. Please try again.");
      setStep("contact");
    }
  }

  if (step === "report" && report) return <ReportView report={report} />;

  const heading =
    step === "pick"
      ? shops.length
        ? "Which one is yours?"
        : "We couldn't find that shop"
      : step === "contact"
        ? "Where should we send your report?"
        : step === "working"
          ? `Grading ${shop?.name ?? "your shop"}`
          : step === "limit"
            ? "The grader is busy right now"
            : "Enter your shop's name to see your Google score";

  return (
    <section className="flex min-h-[calc(100dvh-4rem)] flex-col bg-panel">
      <div className="mx-auto w-full max-w-2xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-24">
        <h1 className="mx-auto max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-[2.5rem]">
          {heading}
        </h1>

        {step === "find" && (
          <>
            <p className="mt-3 text-lg text-muted">
              Free for sign and print shops. See where you rank and who&apos;s beating you, in about a minute.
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
                  placeholder="Find your sign shop: name and city"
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
            <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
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
                      setStep("contact");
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
          <form onSubmit={run} className="mx-auto mt-3 grid max-w-lg gap-4 text-left">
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

        {step === "working" && (
          <div className="mt-6" role="status" aria-live="polite">
            <p className="text-lg text-muted">{WAITING[tick]}</p>
            <div className="mx-auto mt-6 h-2 max-w-xs overflow-hidden rounded-full bg-panel-2">
              <div
                className="h-full rounded-full bg-accent-bright transition-all duration-[4500ms] ease-linear"
                style={{ width: `${((tick + 1) / WAITING.length) * 100}%` }}
              />
            </div>
            <p className="mt-6 text-sm text-muted">This takes up to a minute. Keep this page open.</p>
          </div>
        )}

        {step === "limit" && (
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
  );
}

const verdict = (score: number) =>
  score >= 80 ? "Strong. A few gaps to close." : score >= 60 ? "Buyers can find you, but you are losing some." : score >= 40 ? "Buyers are finding other shops first." : "Most buyers never see your shop.";

function Mark({ pass }: { pass: boolean | null }) {
  const cls = pass === null ? "bg-panel-2 text-muted" : pass ? "bg-accent-bright text-accent-ink" : "bg-ink text-white";
  return (
    <span aria-hidden className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${cls}`}>
      {pass === null ? "?" : pass ? "✓" : "✕"}
    </span>
  );
}

function Checks({ title, points, of, checks }: { title: string; points: number; of: number; checks: Check[] }) {
  return (
    <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="display text-3xl sm:text-4xl">{title}</h2>
        <p className="display text-2xl text-muted">
          {points}/{of}
        </p>
      </div>
      <ul className="mt-5 grid gap-4">
        {checks.map((c) => (
          <li key={c.label} className="flex items-start gap-3">
            <Mark pass={c.pass} />
            <div>
              <p className="font-semibold leading-snug">
                {c.label}
                <span className="sr-only">: {c.pass === null ? "not tested" : c.pass ? "passed" : "failed"}</span>
              </p>
              <p className="mt-0.5 text-muted">{c.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReportView({ report }: { report: Report }) {
  const top = report.ranks[0];
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="rounded-2xl bg-ink p-8 text-white sm:p-10">
            <p className="font-medium text-white/70">Your score</p>
            <p className="display mt-1 text-8xl sm:text-9xl">
              {report.score}
              <span className="text-4xl text-white/60">/100</span>
            </p>
            <p className="mt-3 text-xl text-white/85">{verdict(report.score)}</p>
          </div>
          <div>
            <p className="font-medium text-accent-text">Report for</p>
            <h1 className="display mt-2 text-5xl sm:text-6xl">{report.shop.name}</h1>
            <p className="mt-2 text-muted">{report.shop.address}</p>
            <p className="mt-6 text-2xl font-semibold">
              {report.issues} thing{report.issues === 1 ? "" : "s"} to fix.
            </p>
            <p className="mt-2 max-w-xl text-lg text-muted">
              {top.position && top.position <= 3
                ? `You are #${top.position} when a nearby buyer searches "${top.search}".`
                : top.position
                  ? `You are #${top.position} when a nearby buyer searches "${top.search}". Buyers call the top three.`
                  : `You are not in the top 20 when a nearby buyer searches "${top.search}".`}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/apply" className="btn-primary text-lg">
                Book a call to fix it
              </Link>
              <a href={PHONE_HREF} className="font-medium text-accent-text">
                Or call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="display text-3xl sm:text-4xl">Where you rank on Google</h2>
              <p className="display text-2xl text-muted">{report.parts.ranking}/40</p>
            </div>
            <p className="mt-2 text-muted">Searches made from your shop&apos;s area.</p>
            <table className="mt-5 w-full text-left">
              <thead className="sr-only">
                <tr>
                  <th>Search</th>
                  <th>Your position</th>
                </tr>
              </thead>
              <tbody>
                {report.ranks.map((r) => (
                  <tr key={r.search} className="border-t border-line">
                    <td className="py-3 pr-4 font-medium">&ldquo;{r.search}&rdquo;</td>
                    <td className="py-3 text-right">
                      <span
                        className={`inline-block rounded-md px-2.5 py-1 text-sm font-semibold ${
                          r.position && r.position <= 3 ? "bg-accent-bright text-accent-ink" : r.position ? "bg-panel-2 text-foreground" : "bg-ink text-white"
                        }`}
                      >
                        {r.position ? `#${r.position}` : "Not in top 20"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid content-start gap-6">
            <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <h2 className="display text-3xl sm:text-4xl">
                {report.above.length ? `Above you for "${top.search}"` : `Nobody is above you for "${top.search}"`}
              </h2>
              {report.above.length > 0 && (
                <ol className="mt-5 grid gap-3">
                  {report.above.map((name, i) => (
                    <li key={name} className="flex items-center gap-3 text-lg">
                      <span className="display w-8 text-2xl text-muted">#{i + 1}</span>
                      <span className="font-semibold">{name}</span>
                    </li>
                  ))}
                </ol>
              )}
              <p className="mt-5 text-muted">
                {report.above.length ? "These are the shops a buyer sees before yours." : "Keep it that way: the checks below show where you can still slip."}
              </p>
            </div>
            <Checks title="Your Google listing" points={report.parts.listing} of={30} checks={report.listing} />
          </div>

          <div className="lg:col-span-2">
            <Checks title="Your website" points={report.parts.website} of={30} checks={report.website} />
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8 px-4 py-16 sm:px-6">
          <div>
            <h2 className="display text-5xl text-white sm:text-6xl">We fix all of it for you.</h2>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              A website built to win quotes, a page for every sign you make and every town you
              serve, your Google listing kept up, and ads when you want more. Free for 14 days.
            </p>
          </div>
          <Link
            href="/apply"
            className="inline-block rounded-[10px] bg-white px-8 py-4 text-lg font-medium text-ink transition hover:opacity-90"
          >
            Book a call
          </Link>
        </div>
      </section>
    </>
  );
}
