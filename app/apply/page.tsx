import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/apply-form";
import { Faq } from "@/components/faq";
import { OwnerCards } from "@/components/owner-cards";
import { SUBHEAD, pickFaq, ways } from "@/lib/commercial";

export const metadata: Metadata = {
  title: "Book a Call",
  alternates: { canonical: "/apply" },
  description:
    "Book a 30-minute call about bringing more work to your commercial service company.",
};

const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL;

// Google only allows framing its appointment pages in embed mode (?gv=true) on the
// full calendar.google.com URL. Short calendar.app.google links send X-Frame-Options
// and render blank in an iframe, so those get a button instead.
const embedUrl =
  calendarUrl && calendarUrl.includes("calendar.google.com")
    ? `${calendarUrl}${calendarUrl.includes("?") ? "&" : "?"}gv=true`
    : null;

const offerFacts = [
  { t: "Four ways to win work", d: "Signals, ads, SEO and AI search." },
  { t: "No setup fee", d: "Flat monthly plans. Ad spend is separate." },
  { t: "Month to month", d: "Cancel at your next renewal." },
  { t: "You approve everything", d: "Nothing goes out in your name unseen." },
];

const onTheCall = [
  "We ask about your area, your smallest job and the buyers you want.",
  "We show you which of the four would bring it in.",
  "We tell you honestly whether it fits.",
];

// The questions people ask on calls, pulled from the shared list.
const faq = pickFaq([
  "How much does it cost?",
  "What is a buying signal?",
  "Where do the signals come from?",
  "Do you guarantee results?",
  "Who owns the website?",
]);

export default function ApplyPage() {
  return (
    <>
      {/* The offer on the left, the calendar (or the form) on the right. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:py-12">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-medium text-accent-text">Book a call</p>
            <h1 className="display mt-3 text-5xl sm:text-6xl">
              More commercial jobs. More revenue.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              {SUBHEAD}
            </p>
            {/* The wrapper hides it on a desktop: .btn-primary sets its own display. */}
            <div className="mt-6 lg:hidden">
              <a href="#book" className="btn-primary">
                Pick a time ↓
              </a>
            </div>
            <dl className="mt-7 grid max-w-xl grid-cols-2 gap-x-8">
              {offerFacts.map((f) => (
                <div key={f.t} className="border-t border-ink py-4">
                  <dt className="font-semibold leading-snug">{f.t}</dt>
                  <dd className="mt-1 text-[0.95rem] leading-snug text-muted">{f.d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 max-w-xl rounded-2xl border border-line bg-panel px-5 py-4 sm:px-6">
              <p className="font-semibold">On the call: 30 minutes, by phone</p>
              <ol className="mt-2 space-y-1.5 text-[0.95rem] text-muted">
                {onTheCall.map((line, i) => (
                  <li key={line} className="grid grid-cols-[1.5rem_1fr]">
                    <span className="font-medium text-foreground">{i + 1}.</span>
                    {line}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div id="book" className="scroll-mt-20">
            {calendarUrl ? (
              embedUrl ? (
                <>
                  <div className="overflow-hidden rounded-2xl border border-line bg-background">
                    <iframe
                      src={embedUrl}
                      title="Book a call with Leadmill"
                      className="h-[900px] w-full"
                    />
                  </div>
                  <p className="mt-4 text-sm text-muted">
                    Calendar not loading?{" "}
                    <a
                      href={calendarUrl}
                      className="font-medium text-accent-text"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open the booking page in a new tab →
                    </a>
                  </p>
                </>
              ) : (
                <div className="rounded-2xl border border-line bg-panel p-8">
                  <p className="display text-3xl">Pick a time that works for you.</p>
                  <a
                    href={calendarUrl}
                    className="btn-primary mt-6 text-lg"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pick a time →
                  </a>
                </div>
              )
            ) : (
              <>
                <ApplyForm />
                <p className="mt-6 text-xs text-muted">
                  By submitting, you agree that LeadMill may contact you by phone, SMS, or email
                  about your application. We never sell your information. See our privacy policy.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* What the plans cover */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="display text-4xl sm:text-5xl">How it works</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 ">
            {ways.map((w, i) => (
              <li
                key={w.verb}
                className="grid grid-cols-[2.25rem_1fr] gap-x-2 rounded-2xl border border-line bg-background px-5 py-5 sm:px-6"
              >
                <p className="display pt-0.5 text-xl text-muted">0{i + 1}</p>
                <div>
                  <h3 className="display text-2xl">{w.verb}</h3>
                  <p className="mt-1 text-[0.95rem] leading-snug text-muted">{w.d}</p>
                  <p className="mt-3 text-sm font-semibold">{w.plan}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Proof */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className="display text-4xl sm:text-5xl">What other companies got with us</h2>
            <Link href="/#results" className="font-medium underline underline-offset-4">
              Read them
            </Link>
          </div>
          <OwnerCards />
        </div>
      </section>

      {/* The questions that come up on calls */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="display text-4xl sm:text-5xl">Before you book</h2>
            <a href="#book" className="btn-primary mt-6">
              Pick a time ↑
            </a>
          </div>
          <Faq items={faq} />
        </div>
      </section>
    </>
  );
}
