import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "How Leadmill works for commercial service companies",
  description:
    "How Leadmill finds buyers for commercial service companies: buying signals, approved email outreach, paid ads, SEO and AI search.",
  alternates: { canonical: "/how-it-works" },
};

const rows = [
  {
    t: "We learn what a good job looks like",
    d: "Your services, your area, your smallest job, the buyers you want and who takes the inquiry.",
    plan: "Every plan",
  },
  {
    t: "We get you ready to be found",
    d: "We build your website and set it up for Google and AI search. You approve it before it goes live. Quote requests go straight to your sales rep.",
    plan: "Every plan",
  },
  {
    t: "We look for buying signals",
    d: "Each week you get a short list of local businesses that may need you, with the source, the date and what we do not know yet. If nothing fits that week, we say so.",
    plan: "Grow and up",
  },
  {
    t: "We reach the buyer",
    d: "You approve the list, the sender and the emails. We send them and stop when someone replies. Interested buyers go to your sales rep, who sets the price and closes the job.",
    plan: "Pro and up",
  },
  {
    t: "We run your ads",
    d: "One platform, in your own account, with a budget you set. You pay the platform directly.",
    plan: "Scale",
  },
  {
    t: "You see what it brought in",
    d: "Your sales rep records each quote, win or loss. You see open quotes and won work separately, and where each job came from.",
    plan: "Pro and up",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h1 className="display max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            How we bring in work.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            We find the buyers, get you in front of them and follow up. Your team closes the job.
          </p>
        </div>
        <div className="hazard" />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ol className="border-b border-ink">
          {rows.map((s, i) => (
            <li key={s.t} className="grid gap-x-10 gap-y-2 border-t border-ink py-8 lg:grid-cols-[4rem_1fr_11rem]">
              <p className="display text-4xl text-accent-text">{i + 1}</p>
              <div>
                <h2 className="text-2xl font-semibold leading-snug">{s.t}</h2>
                <p className="mt-2 max-w-2xl text-lg text-muted">{s.d}</p>
              </div>
              <p className="font-medium">
                {s.plan}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <CtaSection />
    </>
  );
}
