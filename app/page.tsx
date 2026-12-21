import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { CtaSection } from "@/components/cta-section";
import { OwnerCards } from "@/components/owner-cards";
import { PlanTable } from "@/components/plan-table";
import { ServicePlans } from "@/components/service-plans";
import { WorkFeed } from "@/components/work-feed";
import { cases } from "@/lib/cases";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/links";
import {
  CAPACITY_LINE,
  FROM_PRICE,
  GUARANTEE_DAYS,
  QUALIFIED_DEFINITION,
  SUBHEAD,
  faqItems,
  parts,
  yourPart,
} from "@/lib/b2b";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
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

      {/* Hero: the promise on the left, an example week of the feed on the right. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:py-14">
          <div>
            <p className="rise font-medium text-accent-text">For B2B service firms</p>
            <h1 className="display rise mt-3 text-6xl sm:text-7xl lg:text-[5rem]">
              The website that <span className="text-accent">follows up.</span>
            </h1>
            <p className="rise-2 mt-5 max-w-xl text-lg text-muted sm:text-xl">
              {SUBHEAD}
            </p>
            <div className="rise-3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/apply" className="btn-primary text-lg">
                Book a call
              </Link>
              <a href={PHONE_HREF} className="font-medium text-accent-text">
                Or call {PHONE_DISPLAY}
              </a>
            </div>
            <p className="rise-3 mt-6 max-w-xl border-t border-line pt-4 text-muted">
              From {FROM_PRICE} a month, with no contract. Your first qualified conversation within{" "}
              {GUARANTEE_DAYS} days of launch, or we work free until you get it.
            </p>
          </div>
          <div className="rise-2">
            <WorkFeed />
          </div>
        </div>
      </section>

      {/* How it works: three steps, each one verb. */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <p className="font-medium text-accent-text">How it works</p>
              <h2 className="display mt-3 text-5xl sm:text-6xl">Three steps. Run for you.</h2>
            </div>
            <Link href="/how-it-works" className="font-medium underline underline-offset-4">
              See it step by step
            </Link>
          </div>
          <ol className="mt-12 grid gap-5 lg:grid-cols-3">
            {parts.map((w, i) => (
              <li key={w.verb} className="flex flex-col rounded-2xl border border-line bg-panel p-7">
                <p className="display text-xl text-muted">0{i + 1}</p>
                <h3 className="display mt-2 text-4xl sm:text-5xl">{w.verb}</h3>
                <p className="mt-4 text-lg font-semibold leading-snug">{w.t}</p>
                <p className="mt-2 text-muted">{w.d}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {w.behind.map((b) => (
                    <li key={b} className="rounded-md bg-ink px-2.5 py-1 text-sm font-medium text-white">
                      {b}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-lg text-muted">
            It works beside your referrals, as a second source of clients.
          </p>
        </div>
      </section>

      {/* Your part: what the firm does each week. */}
      <section className="border-b border-line bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-5xl sm:text-6xl">
            You approve everything. Nothing goes out in your name unseen.
          </h2>
          <dl className="mt-12 grid gap-x-12 lg:grid-cols-3">
            {yourPart.map((y) => (
              <div key={y.t} className="border-t border-white/20 py-6">
                <dt className="display text-3xl">{y.t}</dt>
                <dd className="mt-2 text-lg text-white/75">{y.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="display max-w-4xl text-5xl sm:text-7xl">Three plans. Flat prices.</h2>
          <p className="mt-6 max-w-2xl text-xl text-muted">
            No setup fee, no hourly billing and no contract. Each plan includes everything in the
            one before it.
          </p>
          <ServicePlans />
          <h3 className="display mt-20 text-4xl sm:text-5xl">Every line, in every plan.</h3>
          <div className="mt-8">
            <PlanTable />
          </div>
        </div>
      </section>

      {/* The guarantee */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-medium text-accent-text">The guarantee, on Growth and Scale</p>
            <h2 className="display mt-3 text-5xl sm:text-6xl">
              Your first qualified conversation in {GUARANTEE_DAYS} days, or we work free until you
              get it.
            </h2>
          </div>
          <div className="space-y-4 self-end text-lg text-muted">
            <p>{QUALIFIED_DEFINITION} We agree that in writing before we start.</p>
            <p>
              The {GUARANTEE_DAYS} days start at launch: the day your website is live and you have
              approved your first list and emails.
            </p>
            <p>It is month to month. To cancel, send an email.</p>
          </div>
        </div>
      </section>

      {/* Case studies we have written. Each one is also an example of the first part of the plan. */}
      <section id="results" className="scroll-mt-16 border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className="display max-w-3xl text-4xl sm:text-5xl">
              Case studies we have written for clients
            </h2>
          </div>
          <OwnerCards />
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={`/results/${c.slug}`} className="font-medium underline underline-offset-4">
                  Read the {c.name} case study
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who we are */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <p className="font-medium text-muted">Who we are</p>
          <h2 className="display mt-3 max-w-5xl text-5xl sm:text-7xl">
            If you&apos;ve been burned by an agency, you should be skeptical of this page.
          </h2>
          <div className="mt-10 grid gap-x-16 gap-y-8 text-lg text-muted lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5">
              <p>
                Most firms that sell this send you a list of names and a report on how busy they
                were. You are left to work out whether any of it won you a client.
              </p>
              <p>
                Leadmill works the other way round. You see which firms visited, which ones we
                wrote to and which ones booked. You see every email before it is sent, and you own
                the website and every account from the first day.
              </p>
              <p>
                If this doesn&apos;t make sense for your firm, I&apos;ll tell you on the call.
              </p>
              <p className="text-foreground">{CAPACITY_LINE}</p>
            </div>
            <div className="flex items-center gap-5 self-start">
              <Image
                src="/founder.png"
                alt="Rameel Sheikh, founder of Leadmill"
                width={1125}
                height={1451}
                className="h-28 w-28 shrink-0 rounded-full object-cover object-top"
              />
              <p className="text-foreground">
                Rameel Sheikh
                <span className="block text-muted">Founder, Leadmill</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="display text-5xl sm:text-7xl">Straight answers.</h2>
          <Faq items={faqItems} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
