import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { JsonLd } from "@/components/json-ld";
import { OwnerCards } from "@/components/owner-cards";
import { cases } from "@/lib/cases";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/links";
import { CAPACITY_LINE, GUARANTEE_DAYS } from "@/lib/b2b";
import { AUTHOR, EMAIL, SITE_URL, UPDATED_B2B } from "@/lib/site";

const description =
  "Leadmill is run by Rameel Sheikh. It is the marketing and business development department for B2B service firms, for a flat monthly fee.";

export const metadata: Metadata = {
  title: "About Leadmill: who runs it and where it started",
  description,
  alternates: { canonical: "/about" },
};

const sections = [
  {
    h: "What does Leadmill do?",
    p: [
      "Leadmill is the marketing and business development department for B2B service firms. We build your website, get it found on Google and ChatGPT, and on Scale run your ads.",
      "Your site shows us which companies come to look, and we follow up with them until they book a call. Each month we also write up one finished client job as a case study. You approve everything before it goes out, and we do not phone your prospects.",
    ],
  },
  {
    h: "Who is it for?",
    p: [
      "Firms that sell a service to other businesses: accounting and fractional CFO firms, managed IT providers, recruiting and staffing firms, security and compliance consultants, and HR and other consultancies.",
      "It fits best when most of your clients came from referrals and you want a second source beside them.",
    ],
  },
  {
    h: "How does Leadmill work with a firm?",
    p: [
      `It is $1,200, $1,500 or $3,000 a month, with no setup fee and no contract. On Growth and Scale you get your first qualified conversation within ${GUARANTEE_DAYS} days of launch, or we work free until you do.`,
      "You own the website, your domain and every account from the first day. Your part is one approval a week, about an hour a month for the case study, and the meetings.",
    ],
  },
  {
    h: "Where did Leadmill start?",
    p: [
      "Leadmill started by running the marketing for local service companies: a sign company in Houston, a sign and wrap shop in Pennsylvania and a window tint company. Their case studies are on this site.",
      CAPACITY_LINE,
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${SITE_URL}/about`,
          name: "About Leadmill",
          description,
          dateModified: UPDATED_B2B.iso,
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: { "@id": `${SITE_URL}/about#rameel-sheikh` },
        }}
      />

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="font-medium text-accent-text">About Leadmill</p>
            <h1 className="display mt-3 text-5xl sm:text-6xl lg:text-7xl">Who runs Leadmill?</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
              Leadmill is run by Rameel Sheikh. It is the marketing and business development
              department for B2B service firms. We drive traffic to your website, figure out
              which firms came to look, and write to them until they book a call.
            </p>
            <div className="mt-7">
              <Byline updated={UPDATED_B2B} />
            </div>
          </div>
          <figure className="flex items-center gap-5 lg:justify-self-end">
            <Image
              src={AUTHOR.photo}
              alt="Rameel Sheikh, founder of Leadmill"
              width={1122}
              height={1451}
              priority
              className="h-40 w-40 shrink-0 rounded-full object-cover object-top sm:h-48 sm:w-48"
            />
            <figcaption>
              <span className="text-xl font-semibold">{AUTHOR.name}</span>
              <span className="block text-muted">{AUTHOR.role}</span>
            </figcaption>
          </figure>
        </div>
        <div className="hazard" />
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        {sections.map((s) => (
          <div key={s.h} className="border-t border-line py-8 first:border-t-0 first:pt-0">
            <h2 className="display text-3xl sm:text-4xl">{s.h}</h2>
            {s.p.map((p) => (
              <p key={p} className="mt-4 text-lg text-muted">
                {p}
              </p>
            ))}
          </div>
        ))}
      </section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="display text-4xl sm:text-5xl">Which case studies has Leadmill written?</h2>
          <OwnerCards />
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={`/results/${c.slug}`} className="font-medium underline underline-offset-4">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="display text-3xl sm:text-4xl">How do I reach Leadmill?</h2>
        <p className="mt-4 text-lg text-muted">
          Call{" "}
          <a href={PHONE_HREF} className="font-medium text-foreground underline underline-offset-4">
            {PHONE_DISPLAY}
          </a>
          , email{" "}
          <a href={`mailto:${EMAIL}`} className="font-medium text-foreground underline underline-offset-4">
            {EMAIL}
          </a>
          , or{" "}
          <Link href="/apply" className="font-medium text-foreground underline underline-offset-4">
            book a call
          </Link>
          .
        </p>
      </section>

      <CtaSection />
    </>
  );
}
