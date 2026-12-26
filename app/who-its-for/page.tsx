import type { Metadata } from "next";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { industries } from "@/lib/commercial";
import { UPDATED_COMMERCIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who Leadmill is for: commercial service companies",
  description:
    "Leadmill is for companies that sell a service to other businesses in a set area: HVAC, plumbing, electrical, landscaping, cleaning, painting, roofing and more.",
  alternates: { canonical: "/who-its-for" },
};

const goodFit = [
  ["You sell to other businesses", "Most of your work is commercial, in an area you can name."],
  ["You are independent", "Roughly 5 to 50 people, with no marketing team of your own."],
  ["You have room for more work", "There is no use finding work you cannot take on."],
  ["You have finished jobs to show", "Photos of your own work, which you are happy to publish."],
  ["Someone can answer a buyer quickly", "We pass the inquiry to your sales rep. Pricing and closing stay with you."],
];

const poorFit = [
  ["You sell only to homeowners", "The buyers we look for are businesses."],
  ["You are fully booked", "Come back when you have room. The website will wait."],
  ["You only win work through closed bid lists", "We cannot help if the buyer can only choose from a fixed list."],
  ["You want a guaranteed number of leads", "We do not promise one."],
];

function FitList({ title, rows, good }: { title: string; rows: string[][]; good: boolean }) {
  return (
    <div className={`rounded-3xl p-7 sm:p-9 ${good ? "bg-ink text-background" : "border border-line bg-panel"}`}>
      <h2 className="display text-4xl sm:text-5xl">{title}</h2>
      <dl className="mt-7 space-y-6">
        {rows.map(([t, d]) => (
          <div key={t} className="flex gap-4">
            <span
              aria-hidden
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                good ? "bg-accent-bright text-ink" : "border border-ink/30 text-muted"
              }`}
            >
              {good ? "✓" : "✕"}
            </span>
            <div>
              <dt className="text-xl font-semibold leading-snug">{t}</dt>
              <dd className={`mt-1 text-lg ${good ? "text-background/70" : "text-muted"}`}>{d}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function WhoItsForPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h1 className="display max-w-4xl text-5xl sm:text-6xl">
            For independent companies that do commercial work.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            If you sell a service to other businesses, it is probably for you.
          </p>
          <div className="mt-8">
            <Byline updated={UPDATED_COMMERCIAL} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <FitList title="A good fit" rows={goodFit} good />
        <FitList title="Probably not a fit" rows={poorFit} good={false} />
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="display text-4xl sm:text-5xl">What we look for, by trade</h2>
          <ul className="mt-8 border-b border-ink">
            {industries.map((x) => (
              <li key={x.t} className="grid gap-x-8 gap-y-1 border-t border-ink py-5 md:grid-cols-[1.1fr_1.7fr_1fr]">
                <p className="text-xl font-semibold">{x.t}</p>
                <p className="text-lg text-muted">{x.signal}</p>
                <p className="text-lg">{x.next}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
