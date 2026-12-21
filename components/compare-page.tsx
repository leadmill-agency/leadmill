import Link from "next/link";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import type { CompareConfig } from "@/lib/compare";
import { articleJsonLd, faqJsonLd, UPDATED_DEC } from "@/lib/site";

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

// One layout for every comparison page. The copy comes from lib/compare.ts.
// Rules for these pages: say who wrote it, state only what the other company publishes about
// itself, link to where it says so, and say when the other choice is the better one.
export function ComparePage({ page }: { page: CompareConfig }) {
  return (
    <>
      <JsonLd
        data={articleJsonLd({ path: page.path, headline: page.title, description: page.description, updated: UPDATED_DEC })}
      />
      <JsonLd data={faqJsonLd(page.faq)} />

      {/* The answer first */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="font-medium text-accent">{page.eyebrow}</p>
            <h1 className="display mt-3 text-5xl sm:text-6xl lg:text-7xl">{page.h1}</h1>
            <div className="mt-6 space-y-4 text-lg text-muted">
              {page.answer.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-line bg-panel px-5 py-4 text-muted">
              <span className="font-semibold text-foreground">Who wrote this: </span>
              {page.disclosure}
            </p>
            <div className="mt-8">
              <Byline updated={UPDATED_DEC} />
            </div>
          </div>
          <aside className="self-start rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <h2 className="text-lg font-semibold">The short version</h2>
            <ul className="mt-4 space-y-3.5">
              {page.takeaways.map((t) => (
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

      {/* The table */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">{page.tableHeading}</h2>
        <p className="mt-5 max-w-3xl text-lg text-muted">{page.tableIntro}</p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <thead className="bg-panel text-sm">
              <tr>
                {page.columns.map((c) => (
                  <th key={c} scope="col" className="px-5 py-3 font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {page.rows.map((r) => (
                <tr key={r.name} className={`border-t border-line align-top ${r.ours ? "bg-ink text-white" : ""}`}>
                  <th scope="row" className="px-5 py-4 font-semibold">
                    {r.name}
                  </th>
                  {r.cells.map((cell, i) => (
                    <td key={i} className={`px-5 py-4 ${r.ours ? "text-white/85" : "text-muted"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {page.tableNote && <p className="mt-4 max-w-3xl text-muted">{page.tableNote}</p>}
      </section>

      {/* Each option in turn */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">{page.optionsHeading}</h2>
          <div className="mt-10 grid gap-x-12 lg:grid-cols-2">
            {page.options.map((o) => (
              <article key={o.name} className="border-t border-ink py-7">
                <h3 className="text-2xl font-semibold">{o.name}</h3>
                <div className="mt-3 space-y-3 text-lg text-muted">
                  {o.p.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <p className="mt-4 text-lg">
                  <span className="font-semibold">A better fit when: </span>
                  {o.fit}
                </p>
                {o.source && (
                  <p className="mt-3">
                    <a href={o.source.url} rel="noopener" className="font-medium underline underline-offset-4">
                      {o.source.label}
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How to choose */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">{page.chooseHeading}</h2>
        <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {page.choose.map((m) => (
            <div key={m.t} className="border-t border-ink py-5">
              <dt className="text-lg font-semibold">{m.t}</dt>
              <dd className="mt-1 text-lg text-muted">{m.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">{page.faqHeading}</h2>
            <ul className="mt-8 space-y-2 text-lg">
              {page.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="font-medium underline underline-offset-4">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <FaqList items={page.faq} />
        </div>
      </section>

      <CtaSection
        headline="30-day money-back guarantee."
        sub="Book a call and we'll tell you honestly whether this fits your shop."
        note="No contract. Core from $499 a month."
      />
    </>
  );
}
