"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { AiAnswer, Check, Report, Rival } from "@/lib/grader";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/links";

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
// A part has to be nearly clean to read as strong: one or two real gaps and it "needs work".
const tone = (share: number) => (share >= 0.85 ? "good" : share >= 0.6 ? "warn" : "bad");
const toneText = { good: "text-good", warn: "text-accent-text", bad: "text-danger" };
const toneBar = { good: "bg-good", warn: "bg-accent-bright", bad: "bg-danger" };
const toneWord = { good: "Strong", warn: "Needs work", bad: "Weak" };

/** The score as a ring that fills, with the number counting up. */
export function ScoreRing({ score, size = 176 }: { score: number; size?: number }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setShown(score));
      return () => cancelAnimationFrame(id);
    }
    const started = performance.now();
    let id = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / 1100);
      setShown(Math.round(score * (1 - (1 - t) ** 3)));
      if (t < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [score]);
  const r = 44;
  const around = 2 * Math.PI * r;
  const t = tone(score / 100);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`Score: ${score} out of 100`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--panel-2)" strokeWidth="9" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={t === "good" ? "var(--good)" : t === "warn" ? "var(--accent-bright)" : "var(--danger)"}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={around}
          strokeDashoffset={around * (1 - shown / 100)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="display text-6xl">{shown}</span>
        <span className="text-sm font-medium text-muted">out of 100</span>
      </div>
    </div>
  );
}

export function Stars({ rating }: { rating: number | null }) {
  if (rating === null) return <span className="text-muted">No rating yet</span>;
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="font-semibold">{rating.toFixed(1)}</span>
      <span aria-hidden className="relative inline-block leading-none text-panel-2">
        ★★★★★
        <span className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-accent-bright" style={{ width: `${(rating / 5) * 100}%` }}>
          ★★★★★
        </span>
      </span>
      <span className="sr-only">stars</span>
    </span>
  );
}

function Icon({ pass }: { pass: boolean | null }) {
  const cls = pass === null ? "bg-panel-2 text-muted" : pass ? "bg-good text-white" : "bg-danger text-white";
  return (
    <span aria-hidden className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${cls}`}>
      {pass === null ? "?" : pass ? "✓" : "✕"}
    </span>
  );
}

/** One failed check, spelled out: what we found, why it matters, how to fix it. */
function Problem({ check }: { check: Check }) {
  return (
    <li className="rounded-xl border border-danger/25 bg-danger/[0.04] p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <Icon pass={false} />
        <div className="min-w-0">
          <h4 className="text-lg font-semibold leading-snug">
            <span className="sr-only">To fix: </span>
            {check.label}
          </h4>
          <p className="mt-1">{check.detail}</p>
          <dl className="mt-3 grid gap-2 text-[0.95rem]">
            <div>
              <dt className="inline font-semibold">Why it matters: </dt>
              <dd className="inline text-muted">{check.why}</dd>
            </div>
            <div>
              <dt className="inline font-semibold">How to fix it: </dt>
              <dd className="inline text-muted">{check.fix}</dd>
            </div>
          </dl>
        </div>
      </div>
    </li>
  );
}

function CheckList({ checks }: { checks: Check[] }) {
  const bad = checks.filter((c) => c.pass === false).sort((a, b) => b.weight - a.weight);
  const good = checks.filter((c) => c.pass === true);
  const unknown = checks.filter((c) => c.pass === null);
  return (
    <div className="grid gap-6">
      {bad.length > 0 && (
        <div>
          <h3 className="font-semibold text-danger">To fix ({bad.length})</h3>
          <ul className="mt-3 grid gap-3">
            {bad.map((c) => (
              <Problem key={c.label} check={c} />
            ))}
          </ul>
        </div>
      )}
      {good.length > 0 && (
        <div>
          <h3 className="font-semibold text-good">Already good ({good.length})</h3>
          <ul className="mt-3 grid gap-3">
            {good.map((c) => (
              <li key={c.label} className="flex items-start gap-3">
                <Icon pass />
                <p className="leading-snug">
                  <span className="sr-only">Good: </span>
                  <span className="font-semibold">{c.label}.</span> <span className="text-muted">{c.detail}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {unknown.length > 0 && (
        <div>
          <h3 className="font-semibold text-muted">Could not check ({unknown.length})</h3>
          <ul className="mt-3 grid gap-3">
            {unknown.map((c) => (
              <li key={c.label} className="flex items-start gap-3">
                <Icon pass={null} />
                <p className="leading-snug">
                  <span className="font-semibold">{c.label}.</span> <span className="text-muted">{c.detail}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Section({ id, step, title, lead, points, of, children }: { id: string; step: string; title: string; lead: string; points?: number; of?: number; children: React.ReactNode }) {
  const t = points !== undefined && of ? tone(points / of) : null;
  return (
    <section id={id} className="scroll-mt-20 border-b border-line">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="max-w-2xl">
            <p className="eyebrow">{step}</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl">{title}</h2>
            <p className="mt-3 text-lg text-muted">{lead}</p>
          </div>
          {t && (
            <p className="text-right">
              <span className={`display text-4xl ${toneText[t]}`}>{points}</span>
              <span className="display text-2xl text-muted"> / {of}</span>
              <span className={`block text-sm font-semibold ${toneText[t]}`}>{toneWord[t]}</span>
            </p>
          )}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

const rankMeaning = (p: number | null) =>
  p === null
    ? { chip: "Not in the first 20", say: "Buyers do not find you with this search.", cls: "bg-danger text-white" }
    : p <= 3
      ? { chip: `#${p}`, say: "In the top three. Buyers see you.", cls: "bg-good text-white" }
      : p <= 10
        ? { chip: `#${p}`, say: "Below the top three. Most buyers stop before they reach you.", cls: "bg-accent-bright text-accent-ink" }
        : { chip: `#${p}`, say: "Far down the list. Few buyers scroll this far.", cls: "bg-danger/10 text-danger ring-1 ring-inset ring-danger/40" };

/** The first search, shop by shop: who a buyer sees, in Google's order, down to this shop. */
function Lineup({ report }: { report: Report }) {
  const you = report.rivals.find((r) => r.you);
  const others = report.rivals.filter((r) => !r.you);
  const rows: (Rival | "gap")[] = [];
  if (you && you.position <= 7) rows.push(...report.rivals.filter((r) => r.position <= you.position));
  else {
    rows.push(...others.slice(0, 5));
    if (you) {
      if (you.position > 6) rows.push("gap");
      rows.push(you);
    }
  }
  const skipped = you ? you.position - 6 : 0;
  return (
    <ol className="overflow-hidden rounded-2xl border border-line bg-background">
      {rows.map((r, i) =>
        r === "gap" ? (
          <li key="gap" className="border-t border-line px-5 py-3 text-center text-muted">
            {plural(skipped, "more shop")} here
          </li>
        ) : (
          <li key={r.position} className={`flex items-center gap-4 px-4 py-4 sm:px-6 ${i ? "border-t border-line" : ""} ${r.you ? "bg-accent-bright/20" : ""}`}>
            <span className={`display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ${r.you ? "bg-ink text-white" : r.position <= 3 ? "bg-good text-white" : "bg-panel-2"}`}>{r.position}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg font-semibold">
                {r.name}
                {r.you && <span className="ml-2 rounded-md bg-ink px-2 py-0.5 align-middle text-xs font-semibold text-white">You</span>}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-muted">
                <Stars rating={r.rating} />
                {r.reviews !== null && <span>{plural(r.reviews, "review")}</span>}
              </p>
            </div>
          </li>
        ),
      )}
      {!you && (
        <li className="flex items-center gap-4 border-t border-line bg-danger/[0.06] px-4 py-4 sm:px-6">
          <span className="display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-danger text-xl text-white">?</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-semibold">
              {report.shop.name}
              <span className="ml-2 rounded-md bg-ink px-2 py-0.5 align-middle text-xs font-semibold text-white">You</span>
            </p>
            <p className="mt-0.5 text-danger">Not in the first 20 shops.</p>
          </div>
        </li>
      )}
    </ol>
  );
}

/** A plain copy of the shop's Google listing, built from what Google told us. */
function ListingCard({ report }: { report: Report }) {
  const s = report.shop;
  const rows: [string, string, boolean][] = [
    ["Phone", s.phone ?? "Missing", !!s.phone],
    ["Hours", s.hasHours ? "Listed" : "Missing", s.hasHours],
    ["Website", s.website ? s.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") : "Missing", !!s.website],
    ["Photos", s.photos >= 10 ? "10 or more" : String(s.photos), s.photos >= 10],
  ];
  return (
    <div className="rounded-2xl border border-line bg-background p-6 lg:sticky lg:top-24">
      <p className="text-sm font-medium text-muted">Your listing on Google</p>
      <p className="mt-2 text-2xl font-semibold leading-tight">{s.name}</p>
      <p className="mt-1 text-muted">{s.address}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-3">
        <Stars rating={s.rating} />
        <span className="text-muted">{plural(s.reviews, "review")}</span>
      </p>
      <dl className="mt-5 grid gap-2.5 border-t border-line pt-5">
        {rows.map(([k, v, ok]) => (
          <div key={k} className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">{k}</dt>
            <dd className={`truncate text-right font-medium ${ok ? "" : "text-danger"}`}>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** How the shop's homepage looks in Google's results, and on a phone when we have the picture. */
function SiteCard({ report }: { report: Report }) {
  const site = report.site;
  if (!site) return null;
  let host = site.url;
  try {
    host = new URL(site.url).host.replace(/^www\./, "");
  } catch {}
  return (
    <div className="grid gap-5 lg:sticky lg:top-24">
      <div className="rounded-2xl border border-line bg-background p-6">
        <p className="text-sm font-medium text-muted">How your shop looks in Google&apos;s results</p>
        <div className="mt-4 flex items-center gap-3">
          <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-panel-2 text-sm font-semibold">
            {report.shop.name.slice(0, 1)}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{report.shop.name}</span>
            <span className="block truncate text-xs text-muted">{host}</span>
          </span>
        </div>
        <p className={`mt-2 text-xl leading-snug ${site.title ? "text-[#1a0dab]" : "text-danger"}`}>{site.title || "No title"}</p>
        <p className={`mt-1 text-[0.95rem] leading-relaxed ${site.description ? "text-muted" : "text-danger"}`}>
          {site.description ? site.description.slice(0, 170) + (site.description.length > 170 ? "…" : "") : "No description. Google picks words from your page to fill this space."}
        </p>
      </div>
      {site.screenshot && (
        <div className="rounded-2xl border border-line bg-background p-6">
          <p className="text-sm font-medium text-muted">Your website on a phone{site.loadSeconds ? `, after about ${site.loadSeconds} seconds` : ""}</p>
          <div className="mx-auto mt-4 w-48 overflow-hidden rounded-[22px] border-[6px] border-ink bg-ink">
            {/* A data: picture from Google's speed test, so next/image has nothing to optimise. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.screenshot} alt={`${report.shop.name}'s homepage on a phone`} className="block w-full" />
          </div>
        </div>
      )}
    </div>
  );
}

/** One question we put to the AI: whether it named this shop, who it named, and what it read. */
function AiCard({ answer }: { answer: AiAnswer }) {
  return (
    <li className={`rounded-2xl border p-5 sm:p-6 ${answer.named ? "border-line bg-background" : "border-danger/25 bg-danger/[0.04]"}`}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <p className="max-w-xl text-lg font-semibold leading-snug">&ldquo;{answer.question}&rdquo;</p>
        <span className={`shrink-0 rounded-md px-2.5 py-1 text-sm font-semibold ${answer.named ? "bg-good text-white" : "bg-danger text-white"}`}>
          {answer.named ? "It named you" : "It did not name you"}
        </span>
      </div>
      {answer.shops.length > 0 && (
        <>
          <p className="mt-4 text-sm font-medium text-muted">It named these shops, in this order:</p>
          <ol className="mt-2 grid gap-1.5">
            {answer.shops.map((n, i) => (
              <li key={n} className="flex items-baseline gap-3">
                <span className="w-5 shrink-0 text-right font-semibold text-muted">{i + 1}</span>
                <span className={answer.youAt === i ? "rounded bg-accent-bright/30 px-1.5 font-semibold" : "font-medium"}>
                  {n}
                  {answer.youAt === i && <span className="ml-2 rounded-md bg-ink px-2 py-0.5 align-middle text-xs font-semibold text-white">You</span>}
                </span>
              </li>
            ))}
          </ol>
        </>
      )}
      {answer.sources.length > 0 && (
        <p className="mt-4 text-sm text-muted">
          It read:{" "}
          {answer.sources.map((src, i) => (
            <span key={src.url}>
              {i > 0 && ", "}
              <a href={src.url} target="_blank" rel="noreferrer nofollow" className="underline underline-offset-2">
                {src.site}
              </a>
            </span>
          ))}
        </p>
      )}
    </li>
  );
}

export function ReportView({ report }: { report: Report }) {
  const top = report.ranks[0];
  const inTop3 = report.ranks.filter((r) => r.position !== null && r.position <= 3).length;
  const fixFirst = [...report.listing, ...report.website]
    .filter((c) => c.pass === false)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 4);
  const groups = [...new Set(report.website.map((c) => c.group ?? ""))];
  const ahead = top.position ? top.position - 1 : null;
  const headline =
    ahead === 0
      ? `You are the first shop buyers see for "${top.search}".`
      : ahead === null
        ? `20 or more shops show up before you when a buyer 5 miles away searches "${top.search}".`
        : `${plural(ahead, "shop")} ${ahead === 1 ? "shows" : "show"} up before you when a buyer 5 miles away searches "${top.search}".`;
  const tiles = [
    { href: "#found", label: "Getting found on Google", points: report.parts.ranking, of: 40 },
    { href: "#listing", label: "Your Google listing", points: report.parts.listing, of: 30 },
    { href: "#website", label: "Your website", points: report.parts.website, of: 30 },
  ];
  const ai = report.ai;
  const aiNamed = ai ? ai.answers.filter((a) => a.named).length : 0;
  const aiTone = ai ? (aiNamed === ai.answers.length ? "good" : aiNamed > 0 ? "warn" : "bad") : "bad";
  const partsTotal = ai ? 4 : 3;
  const city = report.shop.address.split(",").slice(-3, -2)[0]?.trim() || "your city";

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
            <ScoreRing score={report.score} />
            <div className="min-w-0">
              <p className="text-muted">
                {report.shop.name} · {report.shop.address.replace(/, USA$/, "")}
              </p>
              <h1 className="display mt-2 text-4xl sm:text-5xl">
                {report.shop.name} has {plural(report.issues, "thing")} to fix.
              </h1>
              <p className="mt-3 max-w-2xl text-xl">{headline}</p>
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

          <p className="mt-10 font-semibold">{ai ? "Your score has three parts, plus an AI test. Tap one to see it." : "Your score has three parts. Tap one to see it."}</p>
          <ul className={`mt-3 grid gap-3 ${ai ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {tiles.map((t) => {
              const k = tone(t.points / t.of);
              return (
                <li key={t.href}>
                  <a href={t.href} className="block rounded-2xl border border-line p-5 transition hover:border-foreground">
                    <span className="block font-medium">{t.label}</span>
                    <span className="mt-2 block">
                      <span className={`display text-4xl ${toneText[k]}`}>{t.points}</span>
                      <span className="display text-xl text-muted"> / {t.of}</span>
                    </span>
                    <span aria-hidden className="mt-3 block h-2 overflow-hidden rounded-full bg-panel-2">
                      <span className={`block h-full rounded-full ${toneBar[k]}`} style={{ width: `${Math.max(4, (t.points / t.of) * 100)}%` }} />
                    </span>
                    <span className={`mt-2 block text-sm font-semibold ${toneText[k]}`}>{toneWord[k]}</span>
                  </a>
                </li>
              );
            })}
            {ai && (
              <li>
                <a href="#ai" className="block rounded-2xl border border-line p-5 transition hover:border-foreground">
                  <span className="block font-medium">Named by {ai.engine}</span>
                  <span className="mt-2 block">
                    <span className={`display text-4xl ${toneText[aiTone]}`}>{aiNamed}</span>
                    <span className="display text-xl text-muted"> of {ai.answers.length}</span>
                  </span>
                  <span aria-hidden className="mt-3 block h-2 overflow-hidden rounded-full bg-panel-2">
                    <span className={`block h-full rounded-full ${toneBar[aiTone]}`} style={{ width: `${Math.max(4, (aiNamed / ai.answers.length) * 100)}%` }} />
                  </span>
                  <span className={`mt-2 block text-sm font-semibold ${toneText[aiTone]}`}>
                    {aiNamed === 0 ? "It never named you" : aiNamed === ai.answers.length ? "Named every time" : "Named some of the time"}
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>

      {fixFirst.length > 0 && (
        <section className="border-b border-line bg-panel">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
            <p className="eyebrow">Start here</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl">
              {fixFirst.length === 1 ? "The fix that matters most" : `The ${fixFirst.length} fixes that matter most`}
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">If you only fix a few things, fix these. They cost you the most buyers.</p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {fixFirst.map((c, i) => (
                <li key={c.label} className="flex gap-4 rounded-2xl border border-line bg-background p-5">
                  <span className="display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-danger text-xl text-white">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug">{c.label}</h3>
                    <p className="mt-1">{c.detail}</p>
                    <p className="mt-2 text-muted">{c.fix}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <Section
        id="found"
        step={`Part 1 of ${partsTotal}`}
        title="Getting found on Google"
        lead="We searched Google from two spots about 5 miles from your shop, one on each side, the way buyers across your area do. We show the lower of your two results. Most buyers call one of the first three shops they see."
        points={report.parts.ranking}
        of={40}
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold">Who a buyer 5 miles away sees for &ldquo;{top.search}&rdquo;</h3>
            <p className="mt-1 text-muted">{report.above.length ? "These shops are shown before yours." : "Nobody is shown before you."}</p>
            <div className="mt-4">
              <Lineup report={report} />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Where you show up for {report.ranks.length} searches</h3>
            <p className="mt-1 text-muted">
              You are in the top three for {inTop3} of {report.ranks.length}.
            </p>
            <ul className="mt-4 overflow-hidden rounded-2xl border border-line bg-background">
              {report.ranks.map((r, i) => {
                const m = rankMeaning(r.position);
                return (
                  <li key={r.search} className={`flex items-center gap-4 px-4 py-3.5 sm:px-5 ${i ? "border-t border-line" : ""}`}>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">&ldquo;{r.search}&rdquo;</p>
                      <p className="text-sm text-muted">{m.say}</p>
                    </div>
                    <span className={`shrink-0 rounded-md px-2.5 py-1 text-sm font-semibold ${m.cls}`}>{m.chip}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        id="listing"
        step={`Part 2 of ${partsTotal}`}
        title="Your Google listing"
        lead="This is the box with your name, stars and phone number that shows up on Google and Google Maps. Buyers read it before they call."
        points={report.parts.listing}
        of={30}
      >
        <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:items-start">
          <ListingCard report={report} />
          <CheckList checks={report.listing} />
        </div>
      </Section>

      <Section
        id="website"
        step={`Part 3 of ${partsTotal}`}
        title="Your website"
        lead={
          report.site
            ? "We opened your homepage and looked for the things that turn a visitor into a quote request."
            : "We tried to open your website from your Google listing."
        }
        points={report.parts.website}
        of={30}
      >
        <div className={report.site ? "grid gap-8 lg:grid-cols-[20rem_1fr] lg:items-start" : ""}>
          <SiteCard report={report} />
          <div className="grid gap-10">
            {groups.map((g) => {
              const checks = report.website.filter((c) => (c.group ?? "") === g);
              const good = checks.filter((c) => c.pass).length;
              return (
                <div key={g}>
                  {g && (
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line pb-3">
                      <h3 className="text-2xl font-semibold">{g}</h3>
                      <p className="text-muted">
                        {good} of {checks.length} good
                      </p>
                    </div>
                  )}
                  <CheckList checks={checks} />
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {ai && (
        <section id="ai" className="scroll-mt-20 border-b border-line">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <div className="max-w-2xl">
                <p className="eyebrow">Part 4 of 4</p>
                <h2 className="display mt-2 text-4xl sm:text-5xl">Getting named by {ai.engine}</h2>
                <p className="mt-3 text-lg text-muted">
                  More buyers now ask an AI instead of searching. We asked the AI behind {ai.engine} three questions a buyer in {city} would ask, and wrote down who it named.
                </p>
              </div>
              <p className="text-right">
                <span className={`display text-4xl ${toneText[aiTone]}`}>{aiNamed}</span>
                <span className="display text-2xl text-muted"> of {ai.answers.length}</span>
                <span className={`block text-sm font-semibold ${toneText[aiTone]}`}>answers named you</span>
              </p>
            </div>
            <ul className="mt-8 grid gap-3">
              {ai.answers.map((a) => (
                <AiCard key={a.question} answer={a} />
              ))}
            </ul>
            {aiNamed < ai.answers.length && (
              <dl className="mt-6 grid gap-2 rounded-2xl border border-line p-5 sm:p-6">
                <div>
                  <dt className="inline font-semibold">Why it matters: </dt>
                  <dd className="inline text-muted">A buyer who asks an AI gets a short list of shops and calls one of them. If you are not on the list, you never hear about the job.</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">How to fix it: </dt>
                  <dd className="inline text-muted">
                    An AI builds its answer from what it reads online: your website, your reviews and business listings. Give it more to read: a page for each kind of sign, more reviews, and the same name, address and phone number everywhere.
                  </dd>
                </div>
              </dl>
            )}
            <p className="mt-5 text-sm text-muted">
              Asked on {ai.askedOn}, with web search on. An AI can answer differently each time it is asked, so this part is not in your score.
            </p>
          </div>
        </section>
      )}

      <section className="bg-ink">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="display text-5xl text-white sm:text-6xl">We fix all of it for you.</h2>
          <p className="mt-4 max-w-2xl text-lg text-white/75">
            A website built to win quotes, a page for every sign you make and every town you serve,
            your Google listing kept up, and ads when you want more.
          </p>
          <ul className={`mt-8 grid gap-3 text-white ${ai ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {[
              ["Getting found on Google", "A page for every kind of sign and every town, so you show up for more searches."],
              ["Your Google listing", "Photos, categories and a steady flow of new reviews."],
              ["Your website", "Fast on a phone, with a quote form that asks for the sign type, size and photos."],
              ...(ai ? [["Getting named by AI", "Pages, reviews and listings an AI can read, so it has reasons to name you."]] : []),
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-white/15 p-5">
                <p className="font-semibold">{t}</p>
                <p className="mt-1 text-white/70">{d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/apply" className="inline-block rounded-[10px] bg-white px-8 py-4 text-lg font-medium text-ink transition hover:opacity-90">
              Book a call
            </Link>
            <p className="text-white/70">Free for 14 days. No contract. Core from $499 a month after that.</p>
          </div>
        </div>
      </section>
    </>
  );
}
