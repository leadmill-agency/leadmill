import type { Metadata } from "next";
import { Grader } from "@/components/grader";
import { GraderGuide, graderFaq } from "@/components/grader-guide";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd, SITE_NAME, SITE_URL } from "@/lib/site";

const description =
  "Free for sign and print shops: see where your shop ranks on Google, who is above you, and what your website is missing. Takes about a minute.";

export const metadata: Metadata = {
  title: "Free Sign Shop Grader: See Where You Rank on Google",
  description,
  alternates: { canonical: "/grader" },
};

// Tells search engines and AI assistants that this page is a free tool, not an article.
const toolJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Leadmill Sign Shop Grader",
  url: `${SITE_URL}/grader`,
  description,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

export default function GraderPage() {
  return (
    <>
      <JsonLd data={toolJsonLd} />
      <JsonLd data={faqJsonLd(graderFaq)} />
      <Grader>
        <GraderGuide />
      </Grader>
    </>
  );
}
