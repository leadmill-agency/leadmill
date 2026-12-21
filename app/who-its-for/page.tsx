import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";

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
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">A good fit</h2>
            <div className="mt-6 space-y-4">
              {goodFit.map(([t, d]) => (
                <div key={t} className="rounded-xl border border-line bg-panel p-5">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <span aria-hidden>✓</span> {t}
                  </h3>
                  <p className="mt-1.5 text-muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-muted">Probably not a fit</h2>
            <div className="mt-6 space-y-4">
              {poorFit.map(([t, d]) => (
                <div key={t} className="rounded-xl border border-line bg-panel p-5">
                  <h3 className="flex items-center gap-2 font-semibold">
                    <span aria-hidden className="text-danger">✕</span> {t}
                  </h3>
                  <p className="mt-1.5 text-muted">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection headline="Think you&apos;re a fit?" sub="Book a call and we&apos;ll look at your firm together. If it isn&apos;t right, we&apos;ll say so." />
    </>
  );
}
