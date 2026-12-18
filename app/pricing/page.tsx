import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PlanCards } from "@/components/plan-cards";
import { faqItems, planTerms } from "@/lib/offer";
import { articleJsonLd, faqJsonLd, UPDATED_DEC } from "@/lib/site";

const title = "Leadmill pricing: what marketing costs a sign shop";
const description =
  "Two flat plans for sign shops. Core is $499 a month: website, SEO, AI search and a CRM. Growth is $950 a month and adds Facebook, Instagram and Google ads. 30-day money-back guarantee, no setup fee, no contract.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
};

// Every line a sign shop pays, and who it is paid to.
const lines = [
  { item: "Leadmill fee", core: "$499 a month", growth: "$950 a month", to: "Leadmill" },
  { item: "First 30 days", core: "Money back if you are not happy", growth: "Money back if you are not happy", to: "" },
  { item: "Setup fee", core: "None", growth: "None", to: "" },
  { item: "Ad spend", core: "None. Core has no ads.", growth: "At least $25 a day, about $750 a month", to: "Facebook and Google, from your own ad accounts" },
  { item: "Website hosting and small edits", core: "Included", growth: "Included", to: "" },
  { item: "Contract", core: "None. Month to month.", growth: "None. Month to month.", to: "" },
  { item: "Share of your jobs", core: "None", growth: "None", to: "" },
];

const totals = [
  { plan: "Core", n: "$499", l: "a month, all in", d: "The fee is the whole cost. There is no ad spend on Core." },
  {
    plan: "Growth",
    n: "About $1,700",
    l: "a month, with ads at $25 a day",
    d: "$950 to Leadmill, and about $750 to Facebook and Google for the ads. Spend more on ads and the fee stays the same.",
  },
];

const shared = (questions: string[]) =>
  questions.map((q) => {
    const item = faqItems.find((f) => f.q === q);
    if (!item) throw new Error(`FAQ question not found in lib/offer.ts: ${q}`);
    return item;
  });

const faq = [
  ...shared(["How much does it cost?"]),
  {
    q: "Is there a setup fee?",
    a: "No. There is no setup fee on either plan. You pay the first month and the full work starts: we build the website, and on Growth we start the ads. If you are not happy in the first 30 days, we refund our fee.",
  },
  {
    q: "What is the difference between Core and Growth?",
    a: "Core is the website, SEO, ChatGPT and AI search, and the CRM and project tracker. Growth is everything in Core plus Facebook, Instagram and Google ads. Core gets you found by people who are already searching. Growth also puts your signs in front of local business owners every week.",
  },
  {
    q: "Can I switch plans?",
    a: "Yes, any time. Shops drop to Core in a busy season and keep the website and SEO running, then move back to Growth when they want more leads.",
  },
  {
    q: "How much does a sign shop spend on ads?",
    a: "At least $25 a day on Growth, which is about $750 a month. You pay Facebook and Google directly from your own ad accounts. For scale, one four-person sign and wrap shop spent $603 on ads in its first month and sold about $24,000 in jobs.",
  },
  ...shared([
    "Is there a contract?",
    "Who owns the website?",
    "Do you take a percentage of my sale?",
    "Do you guarantee closed jobs?",
    "Do you build signs too?",
  ]),
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={articleJsonLd({ path: "/pricing", headline: title, description, updated: UPDATED_DEC })} />
      <JsonLd data={faqJsonLd(faq)} />

      {/* The answer first */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="font-medium text-accent">Pricing</p>
          <h1 className="display mt-3 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            What does Leadmill cost a sign shop?
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-muted">
            <p>
              Leadmill has two flat plans. Core is $499 a month: a rebuilt website, SEO, ChatGPT and
              AI search, and a CRM and project tracker. Growth is $950 a month and adds Facebook,
              Instagram and Google ads.
            </p>
            <p>
              Both come with a 30-day money-back guarantee. There is no setup fee, no contract and no
              percentage of your jobs. On Growth you also pay Facebook and Google directly for
              your ads, at least $25 a day.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/apply" className="btn-primary text-lg">
              Book a call
            </Link>
            <Link href="/compare/sign-shop-marketing-companies" className="btn-secondary text-lg">
              Compare with other companies
            </Link>
          </div>
          <div className="mt-8">
            <Byline updated={UPDATED_DEC} />
          </div>
        </div>
        <div className="hazard" />
      </section>

      {/* The two plans */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">What is in each plan?</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Growth includes everything in Core. Both plans are done for you: you don&apos;t log in to
            anything or manage a campaign.
          </p>
          <PlanCards />
        </div>
      </section>

      {/* Every line */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">What do I pay, line by line?</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Every charge on each plan, and who it is paid to. Nothing else is billed.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[44rem] border-collapse text-left">
            <thead className="bg-panel text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">What</th>
                <th scope="col" className="px-5 py-3 font-semibold">Core</th>
                <th scope="col" className="px-5 py-3 font-semibold">Growth</th>
                <th scope="col" className="px-5 py-3 font-semibold">Paid to</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((r) => (
                <tr key={r.item} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-4 font-semibold">{r.item}</th>
                  <td className="px-5 py-4 text-muted">{r.core}</td>
                  <td className="px-5 py-4 text-muted">{r.growth}</td>
                  <td className="px-5 py-4 text-muted">{r.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* The month in total */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">What does a month cost in total?</h2>
          <div className="mt-10 grid gap-x-12 lg:grid-cols-2">
            {totals.map((t) => (
              <div key={t.plan} className="border-t border-white/20 py-8">
                <p className="font-medium text-white/60">{t.plan}</p>
                <p className="display mt-2 text-6xl sm:text-7xl">{t.n}</p>
                <p className="mt-2 text-xl text-white/80">{t.l}</p>
                <p className="mt-4 max-w-md text-lg text-white/70">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">What are the terms?</h2>
            <p className="mt-6 text-lg text-muted">
              The same on both plans. To cancel, send an email. See{" "}
              <Link href="/who-its-for" className="font-medium text-foreground underline underline-offset-4">
                who Leadmill is for
              </Link>{" "}
              before you book a call.
            </p>
          </div>
          <ul className="space-y-4 self-start rounded-2xl border-2 border-ink bg-background p-6 text-lg sm:p-8">
            {planTerms.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-bright text-[0.65rem] font-bold text-accent-ink"
                >
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="display text-4xl sm:text-6xl">Pricing questions</h2>
          <ul className="mt-8 space-y-2 text-lg">
            <li>
              <Link href="/sign-shop-marketing" className="font-medium underline underline-offset-4">
                Marketing for sign shops: what we do
              </Link>
            </li>
            <li>
              <Link href="/compare/sign-shop-marketing-companies" className="font-medium underline underline-offset-4">
                Marketing companies for sign shops, compared
              </Link>
            </li>
            <li>
              <Link href="/fabrication" className="font-medium underline underline-offset-4">
                Wholesale fabrication, quoted per job
              </Link>
            </li>
          </ul>
        </div>
        <FaqList items={faq} />
      </section>

      <CtaSection />
    </>
  );
}
