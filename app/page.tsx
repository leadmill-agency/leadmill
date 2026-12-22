import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { CtaSection } from "@/components/cta-section";
import Image from "next/image";
import { CaseAccordion } from "@/components/case-accordion";
import { ServicePlans } from "@/components/service-plans";
import { EnvelopeDemo } from "@/components/envelope-demo";
import {
  GUARANTEE_DAYS,
  QUALIFIED_DEFINITION,
  SUBHEAD,
  CAPACITY_LINE,
  pickFaq,
} from "@/lib/b2b";

// Homepage order since 2026-12-22 (Rameel, after toplinepro.com): hero, client results, problems,
// what we do, founder's note,
// pricing with the guarantee under the plans, FAQ. Real clients and real quotes only; the placeholder trial is at /preview.
const problems = [
  {
    t: "Referrals come when they come.",
    d: "Good months and quiet months, and no way to turn it up when you have room for more work.",
  },
  {
    t: "Firms visit your site and you never find out.",
    d: "Most visitors read a page or two and leave. You see a number in a report, not a name.",
  },
  {
    t: "Nobody follows up.",
    d: "You are busy with client work. The firm that looked on Tuesday has hired someone else by Friday.",
  },
];

const pillars = [
  {
    verb: "Get found",
    d: "We drive traffic to your website: ranked on Google, named by ChatGPT, paid ads and social media posts.",
    items: ["New website in 14 days", "Service and industry pages", "SEO and AI search", "Articles and case studies"],
  },
  {
    verb: "See who came",
    d: "Your site names the companies that visit, the same day.",
    items: ["Company names", "Same-day alerts", "The pages they read", "A weekly list"],
  },
  {
    verb: "Get the call",
    d: "We email the right person in your name until they book.",
    items: ["Emails in your name", "A relevant case study", "Your booking link", "Replies passed to you"],
  },
];

// A small example screen under each step. Made-up firms, labelled "Example" where shown.
function StepScreen({ n }: { n: number }) {
  const card = "rounded-xl border border-line bg-background text-[0.95rem] shadow-sm";
  if (n === 0)
    return (
      <div className={`${card} p-4`}>
        <p className="rounded-full bg-panel px-3 py-1.5 text-muted">
          fractional CFO for freight companies
        </p>
        <ol className="mt-3 space-y-2">
          <li className="flex items-center gap-3 rounded-lg bg-accent/10 px-3 py-2 font-semibold">
            <span className="text-accent-text">1</span> Your firm
          </li>
          <li className="flex items-center gap-3 px-3 text-muted">
            <span>2</span> Another firm
          </li>
          <li className="flex items-center gap-3 px-3 text-muted">
            <span>3</span> Another firm
          </li>
        </ol>
      </div>
    );
  if (n === 1)
    return (
      <ul className={`${card} divide-y divide-line`}>
        {[
          ["Westline Freight", "Fractional CFO services", "Today"],
          ["Harbor Dental Group", "Pricing", "Today"],
          ["Calloway Builders", "Case studies", "Yesterday"],
        ].map(([firm, page, when], k) => (
          <li key={firm} className="flex items-center gap-3 px-4 py-2.5">
            <span className={`h-2 w-2 rounded-full ${k === 0 ? "bg-accent" : "bg-line"}`} aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{firm}</span>
              <span className="block truncate text-muted">{page}</span>
            </span>
            <span className="text-sm text-muted">{when}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <div className={`${card} p-4`}>
      <p className="text-sm text-muted">To: CFO, Westline Freight</p>
      <p className="mt-1 font-semibold">How a freight firm closed its books in 5 days</p>
      <p className="mt-1 text-muted">Thought this might be useful as you open the Katy site…</p>
      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-good/10 px-3 py-1.5 font-semibold text-good">
        <span aria-hidden>✓</span> Call booked · Thu 2:00pm
      </p>
    </div>
  );
}

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const homeFaq = pickFaq([
    "What does Leadmill do?",
    "Who is it for?",
    "How much does it cost?",
    "How does the guarantee work?",
    "What do I have to do?",
    "Does anything go out without my approval?",
    "Do you call my prospects?",
    "How do you know which firms visit my site?",
    "Who owns the website?",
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

      {/* Hero: the promise on the left, one example visit followed to a meeting on the right. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:py-14">
          <div>
            <p className="rise font-medium text-accent-text">For B2B professional services</p>
            <h1 className="display rise mt-3 text-6xl sm:text-7xl lg:text-[5rem]">
              The website that{" "}
              <span className="serif-accent text-[1.08em] text-accent">finds you clients.</span>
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
            Good firms lose work they{" "}
            <span className="serif-accent text-accent-bright">never saw.</span>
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

      {/* What we do. Prices appear only in the pricing section (Rameel, 2026-12-22). */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="display text-5xl sm:text-6xl">
              Your own business development team, built into your website.
            </h2>
            <p className="mt-5 text-xl text-muted">
              The only system you need to get found, see which firms came to look and follow up
              until they book a call. Run for you.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div
                key={p.verb}
                className="flex flex-col overflow-hidden rounded-3xl border border-line bg-background"
              >
                <div className="p-7 pb-6">
                  <p className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-semibold text-background">
                    {i + 1}
                  </p>
                  <h3 className="display mt-4 text-4xl sm:text-5xl">{p.verb}</h3>
                  <p className="mt-3 text-lg text-muted">{p.d}</p>
                </div>
                <div className="mt-auto border-t border-line bg-panel px-5 pb-5 pt-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                    Example
                  </p>
                  <StepScreen n={i} />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-lg">
            <Link href="/how-it-works" className="font-medium underline underline-offset-4">
              See it step by step
            </Link>
          </p>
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
              “Leadmill is a promise that someone follows up, even when you are busy with client
              work.”
            </h2>
            <div className="mt-6 space-y-5 text-lg text-muted">
              <p>
                For the firms that are good at the work and too busy doing it to chase the next
                client. For the partner who answers enquiries after dinner and means to send that
                follow-up email and never does.
              </p>
              <p>
                I ran operations at Firstbase and worked at Uber Freight. Since then I have built
                the websites and the marketing behind the results on this page.
              </p>
              <p>
                So we built the follow-up into the website. It brings the right firms in, tells you
                who came, and writes to them in your name until they book a call. You approve what
                goes out. We do the rest.
              </p>
              <p>{CAPACITY_LINE}</p>
            </div>
          </div>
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

          {/* The guarantee, as a card under the plans it applies to. */}
          <div className="mt-8 grid gap-x-12 gap-y-6 rounded-3xl bg-ink p-8 text-background sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div>
              <p className="font-medium text-accent-bright">The guarantee, on Growth and Scale</p>
              <h3 className="display mt-3 text-4xl sm:text-5xl">
                Your first qualified conversation in{" "}
                <span className="serif-accent text-accent-bright">{GUARANTEE_DAYS} days,</span> or we
                work free until you get it.
              </h3>
            </div>
            <div className="space-y-4 text-lg text-background/70 lg:border-l lg:border-background/20 lg:pl-10">
              <p>{QUALIFIED_DEFINITION}</p>
              <p>
                The {GUARANTEE_DAYS} days start at launch: the day your website is live and you have
                approved your first list and emails.
              </p>
            </div>
          </div>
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
