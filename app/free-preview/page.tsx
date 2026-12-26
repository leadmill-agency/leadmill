import type { Metadata } from "next";
import Link from "next/link";
import { PreviewForm } from "@/components/preview-form";

export const metadata: Metadata = {
  title: "See your new website before you pay",
  description:
    "Tell us about your commercial service company and we will draft a private homepage for you. Free, with no card and no setup fee. From $79 a month if you publish it.",
  alternates: { canonical: "/free-preview" },
};

const next = [
  { t: "We draft your homepage", d: "From your public business information and the photos you say we can use." },
  { t: "You look at it", d: "We send you a private link. Ask for corrections, or tell us it is not for you." },
  { t: "You decide", d: "If you like it, approve it and pick a plan. We finish the other pages and connect your domain." },
];

export default function FreePreviewPage() {
  return (
    <section>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-16">
        <div>
          <h1 className="display text-5xl sm:text-6xl">See your new website before you pay.</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Tell us about your company and we will draft a private homepage for it. If you publish it,
            plans start at $79 a month.
          </p>
          <ol className="mt-8 max-w-xl border-b border-ink">
            {next.map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.5rem_1fr] border-t border-ink py-5">
                <span className="display text-2xl text-accent-text">{i + 1}</span>
                <div>
                  <h2 className="text-xl font-semibold">{s.t}</h2>
                  <p className="mt-1 text-lg text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-muted">
            Would you rather talk first?{" "}
            <Link href="/apply" className="font-medium text-foreground underline underline-offset-4">
              Book a call
            </Link>
          </p>
        </div>
        <PreviewForm />
      </div>
    </section>
  );
}
