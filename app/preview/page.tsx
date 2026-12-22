// MOCKUP ONLY, not linked and not indexed (Rameel, 2026-12-22: "lets just test this out").
// A trial of a new homepage order, modelled on toplinepro.com: hero, credibility, problems, what
// we do (with the three ways we bring them in), logos, founder's note, reviews, guarantee, pricing, FAQ.
// The people, logos and reviews are PLACEHOLDERS. Pro-Tech is the only real client shown.
// Nothing here may be copied to the live homepage until each placeholder is replaced by a real one.
import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { CtaSection } from "@/components/cta-section";
import { ServicePlans } from "@/components/service-plans";
import { EnvelopeDemo } from "@/components/envelope-demo";
import { MockResults } from "@/components/mock-results";
import { trafficLevels, GUARANTEE_DAYS, QUALIFIED_DEFINITION, SUBHEAD, pickFaq } from "@/lib/b2b";

export const metadata: Metadata = {
  title: "Homepage mockup",
  robots: { index: false, follow: false },
};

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
    d: "A new website built to rank on Google and be named by ChatGPT.",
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

const logos = [
  "Northgate IT",
  "Hale & Finch CPAs",
  "Brightline HR",
  "Whitfield Search",
  "Becker CFO",
  "Summit Compliance",
  "Arbor Payroll",
  "Kestrel Security",
  "Ridgeway Staffing",
  "Calder Advisory",
];

const reviews = [
  {
    name: "Dana Whitfield",
    when: "2 weeks ago",
    text: "We always knew people looked at our site. Now we know which companies, and two of them are clients.",
  },
  {
    name: "Marcus Hale",
    when: "a month ago",
    text: "I approve the emails on Monday and that is all I do. Three calls booked in the first five weeks.",
  },
  {
    name: "Priya Raman",
    when: "a month ago",
    text: "First agency that showed me names and meetings in place of a traffic chart.",
  },
  {
    name: "Tom Becker",
    when: "2 months ago",
    text: "The new site went live in two weeks. The first conversation came nine days later.",
  },
  {
    name: "Elena Ortiz",
    when: "2 months ago",
    text: "Clear price, no contract, and Rameel answers his own email. Easy to recommend.",
  },
  {
    name: "Sam Okafor",
    when: "3 months ago",
    text: "ChatGPT now names us when people ask for a payroll firm in our city. That did not happen before.",
  },
];

function GoogleG() {
  // A stand-in for the Google mark: a plain letter, so the mockup carries no real logo file.
  return (
    <span
      aria-hidden
      className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-white text-base font-bold"
      style={{ color: "#4285F4", fontFamily: "Arial, sans-serif" }}
    >
      G
    </span>
  );
}

export default function PreviewHome() {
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

  return (
    <>
      <style>{`
        @keyframes lm-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .lm-marquee { animation: lm-marquee 38s linear infinite; }
        .lm-marquee:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .lm-marquee { animation: none; } }
      `}</style>

      <p className="bg-ink px-4 py-2 text-center text-sm text-white">
        Design mockup. The people, logos and reviews on this page are placeholders, except Pro-Tech.
      </p>

      {/* 1. Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12 lg:py-14">
          <div>
            <p className="rise font-medium text-accent-text">For B2B professional services</p>
            <h1 className="display rise mt-3 text-6xl sm:text-7xl lg:text-[5rem]">
              The website that{" "}
              <span className="serif-accent text-[1.08em] text-accent">finds you clients.</span>
            </h1>
            <p className="rise-2 mt-5 max-w-xl text-lg text-muted sm:text-xl">{SUBHEAD}</p>
            <div className="rise-3 mt-7">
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

      {/* 2. Credibility: people with results */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="display mb-8 text-center text-4xl sm:text-5xl">Firms like yours, with results</h2>
          <MockResults />
        </div>
      </section>

      {/* 3. Problems */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-3xl text-5xl sm:text-6xl">
            Good firms lose work they <span className="serif-accent text-accent">never saw.</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {problems.map((p, i) => (
              <div key={p.t} className="border-t border-ink pt-5">
                <p className="display text-2xl text-accent-text">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold">{p.t}</h3>
                <p className="mt-3 text-lg text-muted">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What we do */}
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
            {pillars.map((p) => (
              <div key={p.verb} className="rounded-3xl border border-line bg-background p-7">
                <h3 className="display text-4xl sm:text-5xl">{p.verb}</h3>
                <p className="mt-3 text-lg text-muted">{p.d}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 text-lg">
                      <span className="text-accent" aria-hidden>
                        ✓
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="display mt-16 text-4xl sm:text-5xl">Three ways we bring them in</h3>
          <ol className="mt-6 grid border-b border-ink md:grid-cols-3 md:gap-x-10">
            {trafficLevels.map((l, i) => (
              <li key={l.source} className="border-t border-ink py-6">
                <p className="display text-2xl text-accent-text">0{i + 1}</p>
                <p className="display mt-1 text-3xl sm:text-4xl">{l.source}</p>
                <p className="mt-3 text-lg text-muted">{l.d}</p>
                <p className="mt-4">
                  <span className="font-semibold">{i === 0 ? l.plan : `${l.plan} adds this`}</span>
                  <span className="text-muted"> · {l.price} a month</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Logos */}
      <section className="overflow-hidden border-b border-line py-10">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-muted">
          Trusted by B2B service firms
        </p>
        <div className="mt-6 flex w-max lm-marquee">
          {[...logos, ...logos].map((l, i) => (
            <span
              key={i}
              className="mx-8 whitespace-nowrap text-2xl font-semibold tracking-tight text-ink/45 sm:mx-12 sm:text-3xl"
              style={i % 3 === 1 ? { fontFamily: "Georgia, serif", fontStyle: "italic" } : undefined}
            >
              {l}
            </span>
          ))}
        </div>
      </section>

      {/* 7. Founder's note */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-4 py-20 sm:px-6 md:grid-cols-[15rem_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/founder.png"
              alt="Rameel Sheikh"
              className="h-48 w-48 rounded-[2rem] object-cover"
              style={{ objectPosition: "center 20%" }}
            />
            <p
              className="mt-5 text-5xl leading-none text-ink"
              style={{ fontFamily: '"Snell Roundhand", "Brush Script MT", cursive' }}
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
                I ran operations at Firstbase and worked at Uber Freight. I was the person firms
                like yours were trying to reach. Most never followed up after I looked at their
                site.
              </p>
              <p>
                So we built the follow-up into the website. It brings the right firms in, tells you
                who came, and writes to them in your name until they book a call. You approve what
                goes out. We do the rest.
              </p>
              <p>We keep the list small on purpose, and we are just getting started.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Reviews */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-5xl sm:text-6xl">What clients say</h2>
            <p className="flex items-center gap-3 text-lg">
              <GoogleG />
              <span className="font-semibold">5.0</span>
              <span className="text-[#FBBC05]" aria-hidden>
                ★★★★★
              </span>
              <span className="text-muted">on Google</span>
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-2xl border border-line bg-background p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-lg font-semibold text-white">
                    {r.name[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-sm text-muted">{r.when}</p>
                  </div>
                  <GoogleG />
                </div>
                <p className="mt-4 text-[#FBBC05]" aria-label="5 stars">
                  ★★★★★
                </p>
                <blockquote className="mt-2 text-lg">{r.text}</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Guarantee */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
          <h2 className="display text-5xl sm:text-6xl">
            Your first qualified conversation in {GUARANTEE_DAYS} days, or we work free until you
            get it.
          </h2>
          <div className="space-y-4 self-end text-lg text-muted">
            <p>{QUALIFIED_DEFINITION}</p>
            <p>
              The {GUARANTEE_DAYS} days start at launch: the day your website is live and you have
              approved your first list and emails.
            </p>
            <p>The guarantee is on Growth and Scale.</p>
          </div>
        </div>
      </section>

      {/* 10. Pricing */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h2 className="display max-w-4xl text-5xl sm:text-7xl">Three plans. Flat prices.</h2>
          <p className="mt-6 max-w-2xl text-xl text-muted">
            No setup fee, no hourly billing and no contract. Each plan includes everything in the
            one before it.
          </p>
          <ServicePlans />
        </div>
      </section>

      {/* 11. FAQ */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="display text-5xl sm:text-7xl">Straight answers.</h2>
          <Faq items={homeFaq} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
