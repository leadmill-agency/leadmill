import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { AgencyStack } from "@/components/agency-stack";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PlanTable } from "@/components/plan-table";
import { ServicePlans } from "@/components/service-plans";
import { GUARANTEE_DAYS, pickFaq, planTerms, plans } from "@/lib/b2b";
import { articleJsonLd, faqJsonLd, UPDATED_B2B } from "@/lib/site";

const title = "Leadmill pricing: three flat plans for B2B service firms";
const description = `Foundation is $1,200 a month, Growth is $1,500 and Scale is $3,000. No setup fee and no contract. On Growth and Scale: your first qualified conversation within ${GUARANTEE_DAYS} days of launch, or we work free until you get it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
};

const faq = [
  {
    q: "What is the difference between the three plans?",
    a: "Foundation is the website that follows up: a new website, search articles, the names of companies that visit, and follow-up emails in your name. Growth adds a case study a month, company LinkedIn posts, a list of firms showing a buying signal with emails to them, and the guarantee. Scale adds ads, larger lists, a private page for each top target firm, posts for your own LinkedIn, a newsletter and a monthly call.",
  },
  ...pickFaq(["Can I switch plans?", "How does the guarantee work?", "What counts as a qualified conversation?"]),
  {
    q: "What does ad spend cost on Scale?",
    a: "You decide. You pay LinkedIn, Google and Meta directly from your own ad accounts, and our fee stays the same whatever you spend. Foundation and Growth have no ads and no ad spend.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={articleJsonLd({ path: "/pricing", headline: title, description, updated: UPDATED_B2B })} />
      <JsonLd data={faqJsonLd(faq)} />

      {/* The answer first: the three prices, large. */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <h1 className="display max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            Three flat plans. No contract.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted">
            Each plan includes everything in the one before it. There is no setup fee. On Growth
            and Scale you get your first qualified conversation within {GUARANTEE_DAYS} days of
            launch, or we work free until you do.
          </p>
          <dl className="mt-10 grid gap-x-12 sm:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className="border-t border-ink py-5">
                <dt className="text-lg font-semibold">{p.name}</dt>
                <dd className="display mt-1 text-6xl sm:text-7xl">{p.price}</dd>
                <dd className="mt-1 text-muted">a month. {p.blurb}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/apply" className="btn-primary text-lg">
              Book a call
            </Link>
            <Byline updated={UPDATED_B2B} />
          </div>
        </div>
        <div className="hazard" />
      </section>

      {/* The three plans */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">What is in each plan</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            The short version is on the cards. Every line is in the table below them.
          </p>
          <ServicePlans />
        </div>
      </section>

      {/* What the parts cost bought separately */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">
            What it costs to buy each part on its own
          </h2>
          <p className="mb-10 mt-5 max-w-2xl text-lg text-muted">
            Most firms would need four agencies for this: one for the website, one for search, one
            for outbound email and one for ads.
          </p>
          <AgencyStack />
        </div>
      </section>

      {/* Every line */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">Every line, in every plan</h2>
        <div className="mt-8">
          <PlanTable />
        </div>
      </section>

      {/* Terms */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">The terms</h2>
            <p className="mt-6 text-lg text-muted">
              The same on every plan. See{" "}
              <Link href="/who-its-for" className="font-medium text-foreground underline underline-offset-4">
                who Leadmill is for
              </Link>{" "}
              before you book a call.
            </p>
          </div>
          <ul className="self-start border-b border-ink text-lg">
            {planTerms.map((f) => (
              <li key={f} className="border-t border-ink py-4">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="display text-4xl sm:text-6xl">Questions</h2>
        <FaqList items={faq} />
      </section>

      <CtaSection />
    </>
  );
}
