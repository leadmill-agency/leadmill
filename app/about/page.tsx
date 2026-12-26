import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Byline } from "@/components/byline";
import { CtaSection } from "@/components/cta-section";
import { JsonLd } from "@/components/json-ld";
import { OwnerCards } from "@/components/owner-cards";
import { cases } from "@/lib/cases";
import { AUTHOR, EMAIL, SITE_URL, UPDATED_COMMERCIAL } from "@/lib/site";

const description =
  "Leadmill is run by Rameel Sheikh. It brings commercial service companies more work through buying signals, paid ads, SEO and AI search.";

export const metadata: Metadata = {
  title: "About Leadmill: who runs it and where it started",
  description,
  alternates: { canonical: "/about" },
};

const sections = [
  {
    h: "What does Leadmill do?",
    p: [
      "We bring commercial service companies more work, four ways: buying signals, paid ads, SEO and AI search. Then we follow up and pass the replies to your sales rep.",
      "Every plan includes a website we build and manage, so the buyers we bring have somewhere to see your work and ask for a quote.",
    ],
  },
  {
    h: "Who is it for?",
    p: [
      "Any company that sells a service to other businesses in a set area, such as HVAC, plumbing, electrical, landscaping, cleaning, painting, roofing, equipment repair, printing and concrete.",
    ],
  },
  {
    h: "Where did Leadmill start?",
    p: [
      "I ran a commercial service company and grew it to seven figures in our first year. Leadmill started by doing the same work for other service companies. Some of their case studies are on this site.",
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
          dateModified: UPDATED_COMMERCIAL.iso,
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
              Leadmill is run by Rameel Sheikh. It brings commercial service companies more work
              through buying signals, paid ads, SEO and AI search.
            </p>
            <div className="mt-7">
              <Byline updated={UPDATED_COMMERCIAL} />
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
          Email{" "}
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
