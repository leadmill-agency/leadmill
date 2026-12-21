import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";
import { WorkFeed } from "@/components/work-feed";
import { GUARANTEE_DAYS } from "@/lib/b2b";

export const metadata: Metadata = {
  title: "How Leadmill Works for B2B Service Firms",
  description:
    "What happens after you book a call: a website in 14 days that names the firms visiting it, search and ads, follow-up until they book, and a case study a month.",
  alternates: { canonical: "/how-it-works" },
};

// The promises, shown under the headline.
const commitment = [
  { t: "No contract", d: "$1,200, $1,500 or $3,000 a month. No setup fee. Cancel by email." },
  { t: "You approve everything", d: "Nothing goes out in your name until you say yes. We do not phone your prospects." },
  {
    t: `${GUARANTEE_DAYS} days`,
    d: "On Growth and Scale: your first qualified conversation within that time of launch, or we work free until you get it.",
  },
];

const firstWeeks = [
  {
    when: "Week 1",
    t: "We learn your firm",
    d: "You tell us about three or four finished client jobs and the kind of client you want more of. You give us access to your domain. That is all the setup on your side.",
    note: "",
  },
  {
    when: "Weeks 1 and 2",
    t: "Your website goes live",
    d: "We build a new website with a page for each service and industry you serve. You review it before it goes live. It is yours from the first day.",
    note: "",
  },
  {
    when: "From week 2",
    t: "Your site shows who visits, and we follow up",
    d: "Your site shows us which companies come to look. When a firm on your list visits, you get an alert the same day and we follow up. Interested replies are passed to you the same day.",
    note: "Growth and Scale",
  },
];

const thenOn = [
  {
    when: "Every week",
    t: "More firms that need you now",
    d: "We build a list of firms that look like your past clients and show a sign they need you now, such as a new office, a new role or new rules in their industry. Each firm gets the case study closest to its situation, in an email from you. You approve the list and the wording first.",
    note: "Growth and Scale",
  },
  {
    when: "Every week",
    t: "The feed",
    d: "A plain list of what was done and what came in: pages published, firms contacted, firms that visited, replies and meetings. You always know what you are paying for.",
    note: "",
  },
  {
    when: "Every month",
    t: "A case study",
    d: "We interview you for about an hour about one finished job and write it up: the client's problem, what you did, and what changed. You approve it. If the client cannot be named, we write it without the name.",
    note: "",
  },
];

function Timeline({ title, rows }: { title: string; rows: typeof firstWeeks }) {
  return (
    <div>
      <h2 className="display text-4xl sm:text-5xl">{title}</h2>
      <ol className="mt-6 border-b border-ink">
        {rows.map((s) => (
          <li key={s.t} className="grid gap-x-10 gap-y-2 border-t border-ink py-7 lg:grid-cols-[11rem_1fr]">
            <p className="display text-2xl text-accent-text">{s.when}</p>
            <div>
              <h3 className="text-2xl font-semibold leading-snug">{s.t}</h3>
              <p className="mt-2 max-w-3xl text-lg text-muted">{s.d}</p>
              {s.note && <p className="mt-3 text-sm text-muted">On {s.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h1 className="display max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            What happens after you book a call.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            No black box. On the call we look at who your best clients are and how they found you.
            If this would not add to that, we tell you. If it would, this is what happens next.
          </p>
          <dl className="mt-12 grid gap-x-12 lg:grid-cols-3">
            {commitment.map((c) => (
              <div key={c.t} className="border-t border-ink py-5">
                <dt className="display text-4xl">{c.t}</dt>
                <dd className="mt-2 text-lg text-muted">{c.d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hazard" />
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6">
        <Timeline title="The first two weeks" rows={firstWeeks} />
        <Timeline title="Then, every week and every month" rows={thenOn} />
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 className="display text-4xl sm:text-5xl">What the feed looks like</h2>
            <p className="mt-4 max-w-md text-lg text-muted">
              One list, every week. This one is an example, to show the kind of line you will see.
            </p>
          </div>
          <WorkFeed />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
