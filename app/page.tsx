import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { CtaSection } from "@/components/cta-section";
import Image from "next/image";
import { CaseAccordion } from "@/components/case-accordion";
import { TierCards } from "@/components/tier-cards";
import { EnvelopeDemo } from "@/components/envelope-demo";
import { OpportunityCard } from "@/components/opportunity-card";
import { PRICING_INTRO, SUBHEAD, pickFaq, ways } from "@/lib/commercial";

// Rewritten 2026-12-26 for the commercial services PRD: hero, client results, problems, three steps,
// an example project, founder's note, pricing, FAQ. Real clients only; examples are labelled.
const problems = [
  {
    t: "You hear about jobs too late.",
    d: "By the time you find out, another company already has the contract.",
  },
  {
    t: "Buyers find someone else first.",
    d: "They search Google or ask ChatGPT, and call the companies that come up.",
  },
  {
    t: "Nobody has time to follow up.",
    d: "You are running jobs and crews. The buyer from last week is still waiting.",
  },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const homeFaq = pickFaq([
    "What does Leadmill do?",
    "Who is it for?",
    "How much does it cost?",
    "What is a buying signal?",
    "Where do the signals come from?",
    "Do you guarantee results?",
    "Who owns the website?",
    "Does anything go out without my approval?",
  ]);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero: the promise on the left, one example project followed to a site visit on the right. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:py-14">
          <div>
            <p className="rise font-medium text-accent-text">For commercial service companies</p>
            <h1 className="display rise mt-3 text-6xl sm:text-7xl lg:text-[5rem]">
              More commercial jobs.{" "}
              <span className="serif-accent block text-[1.08em] text-accent">More revenue.</span>
            </h1>
            <p className="rise-2 mt-5 max-w-xl text-lg text-muted sm:text-xl">
              {SUBHEAD}
            </p>
            <div className="rise-3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/apply" className="btn-primary text-lg">
                Book a call
              </Link>
            </div>
          </div>
          <div className="rise-2">
            <EnvelopeDemo />
          </div>
        </div>
      </section>

      {/* Credibility: real clients, as panels that open (Rameel prefers the accordion). */}
      <section id="results" className="scroll-mt-16 border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="display text-4xl sm:text-5xl">What other service companies got with us</h2>
          <CaseAccordion />
        </div>
      </section>

      {/* The problems, on ink for contrast with the cream sections around it. */}
      <section className="bg-ink text-background">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-3xl text-5xl sm:text-6xl">
            Good companies lose jobs they{" "}
            <span className="serif-accent text-accent-bright">never heard about.</span>
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {problems.map((p, i) => (
              <div key={p.t} className="border-t border-background/25 pt-5">
                <p className="display text-2xl text-accent-bright">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold">{p.t}</h3>
                <p className="mt-3 text-lg text-background/70">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The four ways we bring in work: the core of the pitch. The website supports them. */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-5xl sm:text-6xl">Four ways we bring in work.</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2">
            {ways.map((w, i) => (
              <li key={w.verb} className="rounded-3xl border border-line bg-background p-7 sm:p-8">
                <div className="flex items-baseline gap-4">
                  <span className="display text-3xl text-accent-text">{i + 1}</span>
                  <h3 className="display text-4xl sm:text-5xl">{w.verb}</h3>
                </div>
                <p className="mt-4 text-xl font-semibold">{w.t}</p>
                <p className="mt-2 text-lg text-muted">{w.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-xl">
            They all lead to a website we build for you, so a buyer can see your work and ask for a
            quote.{" "}
            <Link href="/how-it-works" className="font-medium underline underline-offset-4">
              See how it works
            </Link>
          </p>
        </div>
      </section>

      {/* What a buying signal looks like. The heading presents it as a sample layout. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <h2 className="display text-5xl sm:text-6xl">What a buying signal looks like</h2>
            <p className="mt-5 max-w-md text-lg text-muted">
              You see what happened, when, and why it fits you. You also see what we do not know yet,
              so your sales rep walks in with the right question.
            </p>
          </div>
          <OpportunityCard />
        </div>
      </section>

      {/* Founder's note. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-4 py-20 sm:px-6 md:grid-cols-[15rem_1fr]">
          <div>
            <Image
              src="/founder.png"
              alt="Rameel Sheikh"
              width={384}
              height={480}
              className="h-48 w-48 rounded-[2rem] object-cover"
              style={{ objectPosition: "center 20%" }}
            />
            <p
              className="mt-5 text-5xl leading-none text-ink"
              style={{ fontFamily: '"Snell Roundhand", "Brush Script MT", cursive' }}
              aria-hidden
            >
              Rameel Sheikh
            </p>
            <p className="mt-4 text-xl font-semibold">Rameel Sheikh</p>
            <p className="text-xl text-muted">Founder</p>
          </div>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              “Leadmill is a promise that someone is out finding you work, even when you are busy
              doing it.”
            </h2>
            <div className="mt-6 space-y-5 text-lg text-muted">
              <p>
                For the companies that are good at the work and too busy doing it to chase the next
                job. For the owner who answers quote requests after dinner.
              </p>
              <p>
                I ran a commercial service company and grew it to seven figures in our first year. I
                know what it takes to keep the schedule full, because I had to do it.
              </p>
              <p>
                Leadmill does that job for you. We find the buyers, get you in front of them and
                follow up. You approve what goes out, and your team closes the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="display max-w-4xl text-5xl sm:text-7xl">Four plans. Flat prices.</h2>
          <p className="mt-6 max-w-2xl text-xl text-muted">{PRICING_INTRO}</p>
          <TierCards />
          <p className="mt-10 text-lg">
            <Link href="/pricing" className="font-medium underline underline-offset-4">
              See every line in every plan
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="display text-5xl sm:text-7xl">Straight answers.</h2>
          <Faq items={homeFaq} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
