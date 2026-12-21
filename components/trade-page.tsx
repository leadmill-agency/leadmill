import Image from "next/image";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { cases } from "@/lib/cases";
import { planTerms } from "@/lib/offer";
import { articleJsonLd, faqJsonLd, UPDATED_DEC } from "@/lib/site";
import type { TradeConfig } from "@/lib/trades";

// When each part starts (wording follows lib/offer.ts).
const timeline = [
  { t: "Weeks 1 and 2", d: "We build the website. You review it before it goes live." },
  { t: "Week 1, on Growth", d: "Your ads go live." },
  { t: "Week 3", d: "SEO and AI search start." },
  { t: "First 30 days", d: "Not happy? Email us and we refund our fee." },
];

function Check() {
  return (
    <span
      aria-hidden
      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-bright text-[0.65rem] font-bold text-accent-ink"
    >
      ✓
    </span>
  );
}

// One layout for every trade page. The copy comes from lib/trades.ts.
export function TradePage({ trade }: { trade: TradeConfig }) {
  const proof = trade.caseSlugs.map((slug) => cases.find((c) => c.slug === slug)!);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          path: trade.path,
          headline: trade.title,
          description: trade.description,
          image: proof[0].photo,
          updated: UPDATED_DEC,
        })}
      />
      <JsonLd data={faqJsonLd(trade.faq)} />

      {/* The answer first: who it is for, what you get, what it costs, the proof. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="font-medium text-accent">{trade.eyebrow}</p>
            <h1 className="display mt-3 text-5xl sm:text-6xl lg:text-7xl">{trade.h1}</h1>
            <div className="mt-6 space-y-4 text-lg text-muted">
              {trade.answer.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/apply" className="btn-primary text-lg">
                Book a call
              </Link>
              <Link href="/pricing" className="btn-secondary text-lg">
                See pricing
              </Link>
            </div>
            <div className="mt-8">
              <Byline updated={UPDATED_DEC} />
            </div>
          </div>
          <aside className="self-start rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <h2 className="text-lg font-semibold">The short version</h2>
            <ul className="mt-4 space-y-3.5">
              {trade.takeaways.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="hazard" />
      </section>

      {/* The trade's own proof */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-16 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">{trade.proofHeading}</h2>
          <p className="mt-4 max-w-2xl text-lg text-white/75">{trade.proofIntro}</p>
          <div className="mt-10">
            {proof.map((c) => (
              <article
                key={c.slug}
                className="grid gap-x-12 gap-y-8 border-t border-white/20 py-10 lg:grid-cols-[0.85fr_1fr_1fr]"
              >
                <figure className="relative self-start">
                  <Image
                    src={c.photo}
                    alt={c.photoAlt}
                    width={1400}
                    height={1050}
                    className="h-64 w-full rounded-lg object-cover sm:h-72 lg:h-80"
                  />
                  <span className="absolute bottom-3 left-3 flex h-14 items-center rounded-md bg-white px-3">
                    <Image src={c.logo} alt={`${c.name} logo`} width={c.logoW} height={c.logoH} className="h-9 w-auto" />
                  </span>
                </figure>
                <div>
                  <h3 className="display text-4xl">{c.name}</h3>
                  <p className="mt-2 font-medium text-white/60">{c.what}</p>
                  <p className="mt-4 text-lg text-white/80">{c.story}</p>
                  {c.quote && (
                    <blockquote className="mt-5 border-l-2 border-accent-bright pl-5">
                      <p className="text-xl leading-snug">&ldquo;{c.quote}&rdquo;</p>
                      <footer className="mt-2 text-white/60">{c.who}</footer>
                    </blockquote>
                  )}
                  <Link href={`/results/${c.slug}`} className="mt-6 inline-block font-medium underline underline-offset-4">
                    Read the full result
                  </Link>
                </div>
                <div>
                  <p className="display text-6xl sm:text-7xl">{c.big.n}</p>
                  <p className="mt-3 text-xl text-white/80">{c.big.l}</p>
                  <dl className="mt-7 grid grid-cols-2 gap-x-8 border-t border-white/20 pt-5">
                    {c.rest.map((st) => (
                      <div key={st.l}>
                        <dd className="display text-4xl">{st.n}</dd>
                        <dt className="mt-1 text-white/70">{st.l}</dt>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">{trade.doHeading}</h2>
        <ol className="mt-10 rounded-2xl border border-line bg-panel">
          {trade.parts.map((p, i) => (
            <li
              key={p.t}
              className={`grid grid-cols-[2.5rem_1fr] gap-x-3 px-5 py-6 sm:px-8 ${i > 0 ? "border-t border-line" : ""}`}
            >
              <p className="display pt-0.5 text-2xl text-muted">0{i + 1}</p>
              <div>
                <h3 className="text-xl font-semibold leading-snug">{p.t}</h3>
                <p className="mt-2 max-w-3xl text-lg text-muted">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Cost */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">{trade.costHeading}</h2>
            <p className="mt-6 text-lg text-muted">{trade.costNote}</p>
          </div>
          <ul className="space-y-4 self-start rounded-2xl border-2 border-ink bg-background p-6 text-lg sm:p-8">
            {planTerms.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">{trade.compareHeading}</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">{trade.compareIntro}</p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[46rem] border-collapse text-left">
            <thead className="bg-panel text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Option</th>
                <th scope="col" className="px-5 py-3 font-semibold">What you get</th>
                <th scope="col" className="px-5 py-3 font-semibold">What you pay</th>
                <th scope="col" className="px-5 py-3 font-semibold">Who owns the leads and accounts</th>
                <th scope="col" className="px-5 py-3 font-semibold">A better fit when</th>
              </tr>
            </thead>
            <tbody>
              {trade.compare.map((r) => {
                const ours = r.option === "Leadmill";
                return (
                  <tr key={r.option} className={`border-t border-line align-top ${ours ? "bg-ink text-white" : ""}`}>
                    <th scope="row" className="px-5 py-4 font-semibold">{r.option}</th>
                    <td className={`px-5 py-4 ${ours ? "text-white/85" : "text-muted"}`}>{r.get}</td>
                    <td className={`px-5 py-4 ${ours ? "text-white/85" : "text-muted"}`}>{r.pay}</td>
                    <td className={`px-5 py-4 ${ours ? "text-white/85" : "text-muted"}`}>{r.owns}</td>
                    <td className={`px-5 py-4 ${ours ? "text-white/85" : "text-muted"}`}>{r.fit}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display text-4xl sm:text-6xl">{trade.timelineHeading}</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            The 30 days count from the day you pay. {trade.timelineNote}
          </p>
          <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((s) => (
              <li key={s.t} className="border-t border-ink py-5">
                <h3 className="text-lg font-semibold">{s.t}</h3>
                <p className="mt-1 text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fit */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">{trade.fitHeading}</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <h3 className="text-xl font-semibold">It fits when</h3>
            <ul className="mt-4 space-y-3 text-lg">
              {trade.good.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <Check />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line p-6 sm:p-8">
            <h3 className="text-xl font-semibold">It does not fit when</h3>
            <ul className="mt-4 space-y-3 text-lg text-muted">
              {trade.poor.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span aria-hidden className="mt-0.5 w-5 shrink-0 text-center text-danger">
                    ✕
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-lg text-muted">
          More detail on{" "}
          <Link href="/who-its-for" className="font-medium text-foreground underline underline-offset-4">
            who Leadmill is for
          </Link>
          .
        </p>
      </section>

      {/* Mistakes */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">{trade.mistakesHeading}</h2>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {trade.mistakes.map((m) => (
              <div key={m.t} className="border-t border-ink py-5">
                <dt className="text-lg font-semibold">{m.t}</dt>
                <dd className="mt-1 text-lg text-muted">{m.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="display text-4xl sm:text-6xl">{trade.faqHeading}</h2>
          <ul className="mt-8 space-y-2 text-lg">
            {trade.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="font-medium underline underline-offset-4">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <FaqList items={trade.faq} />
      </section>

      <CtaSection
        headline="30-day money-back guarantee."
        sub="Book a call and we'll tell you honestly whether this fits your shop."
        note="No contract. Core from $499 a month."
      />
    </>
  );
}
