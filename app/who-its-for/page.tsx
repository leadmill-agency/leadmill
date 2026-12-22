import type { Metadata } from "next";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { UPDATED_B2B } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who Leadmill Is For: B2B Service Firms That Grew on Referrals",
  description:
    "Leadmill is built for firms that sell a service to other businesses, have finished work to show, and want more clients than referrals bring.",
  alternates: { canonical: "/who-its-for" },
};

const goodFit = [
  ["You sell a service to other businesses", "Accounting and fractional CFO, managed IT, recruiting and staffing, security and compliance, HR and other consulting."],
  ["Most of your clients came from referrals", "That means your work is good. It also means new work depends on who mentions you."],
  ["You have finished work to show", "Three or four client jobs you can talk about, with or without the client's name."],
  ["One new client is worth months of the fee", "A single client should more than cover a year of the plan."],
  ["Someone can take the meeting", "We pass you the conversation. A partner or a salesperson has to pick it up."],
  ["You will look at one approval a week", "The list and the emails. It takes a few minutes."],
];

const poorFit = [
  ["A firm with no past clients yet", "The plan is built on finished work. Without it there is nothing to write up."],
  ["You sell to consumers", "The lists and the signals we use are about businesses."],
  ["You want someone to phone your prospects", "We do not make calls for clients."],
  ["You want to hand it over and not look", "Nothing goes out without your approval, so it needs a few minutes of you each week."],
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
            Built for B2B service firms that grew on referrals and want more.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            We only take firms we think this will work for. Read this before you book a call.
          </p>
          <div className="mt-8">
            <Byline updated={UPDATED_B2B} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <FitList title="A good fit" rows={goodFit} good />
        <FitList title="Probably not a fit" rows={poorFit} good={false} />
      </section>

      <CtaSection headline="Think you&apos;re a fit?" sub="Book a call and we&apos;ll look at your firm together. If it isn&apos;t right, we&apos;ll say so." />
    </>
  );
}
