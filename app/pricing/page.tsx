import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { TierCards } from "@/components/tier-cards";
import { TierTable } from "@/components/tier-table";
import { PRICING_INTRO, pickFaq, terms } from "@/lib/commercial";
import { articleJsonLd, faqJsonLd, UPDATED_COMMERCIAL } from "@/lib/site";

const title = "Leadmill pricing: four plans for commercial service companies";
const description =
  "Launch is $79 a month, Grow is $199, Pro is $499 and Scale is $999. Buying signals, outreach, ads, SEO and AI search. No setup fee. Ad spend is separate.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
};

const faq = pickFaq([
  "How does the free preview work?",
  "What is a buying signal?",
  "Who owns the website?",
  "Can I switch plans?",
  "Do you guarantee results?",
  "I am already a client. Does this change my plan?",
]);

export default function PricingPage() {
  return (
    <>
      <JsonLd data={articleJsonLd({ path: "/pricing", headline: title, description, updated: UPDATED_COMMERCIAL })} />
      <JsonLd data={faqJsonLd(faq)} />

      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
          <h1 className="display max-w-4xl text-5xl sm:text-6xl lg:text-7xl">Four plans. Flat prices.</h1>
          <p className="mt-5 max-w-2xl text-xl text-muted">{PRICING_INTRO}</p>
          <p className="mt-3 text-lg font-medium">No setup fee. Month to month.</p>
          <TierCards />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">Compare the plans</h2>
        <div className="mt-10">
          <TierTable />
        </div>
      </section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">The terms</h2>
            <p className="mt-6 text-lg text-muted">
              The same on every plan. The full version is in the{" "}
              <Link href="/terms" className="font-medium text-foreground underline underline-offset-4">
                terms of service
              </Link>
              .
            </p>
          </div>
          <ul className="self-start border-b border-ink text-lg">
            {terms.map((f) => (
              <li key={f} className="border-t border-ink py-4">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="display text-4xl sm:text-6xl">Questions</h2>
        <FaqList items={faq} />
      </section>

      <CtaSection />
    </>
  );
}
