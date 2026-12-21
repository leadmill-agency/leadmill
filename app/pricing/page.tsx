import type { Metadata } from "next";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PlanTable } from "@/components/plan-table";
import { ServicePlans } from "@/components/service-plans";
import { GUARANTEE_DAYS, pickFaq, planTerms } from "@/lib/b2b";
import { articleJsonLd, faqJsonLd, UPDATED_B2B } from "@/lib/site";

const title = "Leadmill pricing: three flat plans for B2B service firms";
const description = `Foundation is $1,200 a month, Growth is $1,500 and Scale is $3,000. No setup fee and no contract. On Growth and Scale: your first qualified conversation within ${GUARANTEE_DAYS} days of launch, or we work free until you get it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
};

// Every line a firm pays, and who it is paid to.
const lines = [
  { item: "Leadmill fee", a: "$1,200 a month", b: "$1,500 a month", c: "$3,000 a month", to: "Leadmill" },
  { item: "Setup fee", a: "None", b: "None", c: "None", to: "" },
  { item: "Ad spend", a: "None. No ads.", b: "None. No ads.", c: "You set the budget", to: "LinkedIn, Google and Meta, from your own ad accounts" },
  { item: "Website hosting and edits", a: "Included", b: "Included", c: "Included", to: "" },
  { item: "Sending domain and mailboxes", a: "Not needed", b: "Included", c: "Included", to: "" },
  { item: "Contract", a: "None. Month to month.", b: "None. Month to month.", c: "None. Month to month.", to: "" },
  { item: "Share of the work you win", a: "None", b: "None", c: "None", to: "" },
];

const faq = [
  ...pickFaq(["How much does it cost?"]),
  {
    q: "Is there a setup fee?",
    a: "No. There is no setup fee on any plan. You pay the first month and the full work starts: we build the website and write the first case study.",
  },
  {
    q: "What is the difference between the three plans?",
    a: "Foundation gets you found: a website, case studies, search pages and LinkedIn posts. Growth adds the outreach: a list of firms showing a buying signal, emails in your name, the names of companies that visit your site, and the guarantee. Scale adds larger lists, a private page for each top target firm, posts for your own LinkedIn, ads, a newsletter and a monthly call.",
  },
  ...pickFaq([
    "Can I switch plans?",
    "How does the guarantee work?",
    "What counts as a qualified conversation?",
    "Is there a contract?",
    "Who owns the website?",
  ]),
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

      {/* The answer first */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="font-medium text-accent">Pricing</p>
          <h1 className="display mt-3 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            What does Leadmill cost?
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-muted">
            <p>
              Leadmill has three flat plans for B2B service firms. Foundation is $1,200 a month,
              Growth is $1,500 a month and Scale is $3,000 a month. Each one includes everything
              in the plan before it.
            </p>
            <p>
              There is no setup fee and no contract. On Growth and Scale you get your first
              qualified conversation within {GUARANTEE_DAYS} days of launch, or we work free until
              you do.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/apply" className="btn-primary text-lg">
              Book a call
            </Link>
            <Link href="/how-it-works" className="btn-secondary text-lg">
              See how it works
            </Link>
          </div>
          <div className="mt-8">
            <Byline updated={UPDATED_B2B} />
          </div>
        </div>
        <div className="hazard" />
      </section>

      {/* The three plans */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">What is in each plan?</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            The short version is on the cards. Every line is in the table below them.
          </p>
          <ServicePlans />
          <div className="mt-14">
            <PlanTable />
          </div>
        </div>
      </section>

      {/* Every charge */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">What do I pay, line by line?</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Every charge on each plan, and who it is paid to. Nothing else is billed.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <thead className="bg-panel text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">What</th>
                <th scope="col" className="px-5 py-3 font-semibold">Foundation</th>
                <th scope="col" className="px-5 py-3 font-semibold">Growth</th>
                <th scope="col" className="px-5 py-3 font-semibold">Scale</th>
                <th scope="col" className="px-5 py-3 font-semibold">Paid to</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((r) => (
                <tr key={r.item} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-4 font-semibold">{r.item}</th>
                  <td className="px-5 py-4 text-muted">{r.a}</td>
                  <td className="px-5 py-4 text-muted">{r.b}</td>
                  <td className="px-5 py-4 text-muted">{r.c}</td>
                  <td className="px-5 py-4 text-muted">{r.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Terms */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">What are the terms?</h2>
            <p className="mt-6 text-lg text-muted">
              The same on every plan. To cancel, send an email. See{" "}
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
        <h2 className="display text-4xl sm:text-6xl">Pricing questions</h2>
        <FaqList items={faq} />
      </section>

      <CtaSection />
    </>
  );
}
