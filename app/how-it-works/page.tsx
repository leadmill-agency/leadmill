import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";
import { GUARANTEE_DAYS } from "@/lib/b2b";

export const metadata: Metadata = {
  title: "How Leadmill Works for B2B Service Firms",
  description:
    "What happens after you book a call: a website in 14 days that names the firms visiting it, search and ads, follow-up until they book, and a case study a month.",
  alternates: { canonical: "/how-it-works" },
};

const steps = [
  {
    n: "01",
    t: "Book a call",
    d: "We look at your firm together: who your best clients are, how they found you, and whether this would add to that. If it would not, we tell you.",
  },
  {
    n: "02",
    t: "Week 1: we learn your firm",
    d: "You tell us about three or four finished client jobs and the kind of client you want more of. You give us access to your domain. That is all the setup on your side.",
  },
  {
    n: "03",
    t: "Weeks 1 and 2: your website",
    d: "We build a new website with a page for each service and industry you serve. You review it before it goes live. It is yours from the first day.",
  },
  {
    n: "04",
    t: "Your site shows who visits, and we follow up",
    d: "Your site shows us which companies come to look. When a firm on your list visits, you get an alert the same day and we follow up. Interested replies are passed to you the same day.",
  },
  {
    n: "05",
    t: "On Growth and Scale: more firms that need you now",
    d: "We build a list of firms that look like your past clients and show a sign they need you now, such as a new office, a new role or new rules in their industry. Each firm gets the case study closest to its situation, in an email from you. You approve the list and the wording first.",
  },
  {
    n: "06",
    t: "Each month: a case study",
    d: "We interview you for about an hour about one finished job and write it up: the client's problem, what you did, and what changed. You approve it. If the client cannot be named, we write it without the name.",
  },
  {
    n: "07",
    t: "Every week: the feed",
    d: "A plain list of what was done and what came in: pages published, firms contacted, firms that visited, replies and meetings. You always know what you are paying for.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h1 className="display max-w-3xl text-5xl sm:text-6xl">
            What happens after you book a call.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            No black box. Here is what we do, in order, and what we need from you at each step.
          </p>
        </div>
        <div className="hazard" />
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-6 rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <span className="display shrink-0 text-4xl text-accent sm:text-5xl">{s.n}</span>
              <div>
                <h2 className="text-2xl font-semibold">{s.t}</h2>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 rounded-2xl bg-panel p-6 text-muted">
          <p className="font-semibold text-foreground">The commitment, plainly:</p>
          <p className="mt-2">
            $1,200, $1,500 or $3,000 a month, with no setup fee and no contract. On Growth and
            Scale: your first qualified conversation within {GUARANTEE_DAYS} days of launch, or we
            work free until you get it. We do not phone your prospects, and nothing goes out in
            your name until you approve it.
          </p>
        </div>
      </section>

      <CtaSection headline="Ready to start?" />
    </>
  );
}
