import type { Metadata } from "next";
import Image from "next/image";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { TINT_CHECKOUT_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Getting started — window tint",
  robots: { index: false, follow: false },
};

// Unlisted screen-share page for onboarding calls (on Zoom) with window tinting companies introduced
// by Danial of DK Tint Solutions. Built 2026-12-08 for the first two calls; it names no company, so
// it works for every call. Call plan: ../19_TINT_ONBOARDING_CALL.md.
// The deal (Rameel 12/8): Meta lead generation, $500 a month after a 30-day trial, ad spend on the
// client's own card. The split with Danial is not shown and is not the client's business.
// DK Tint figures are the verified ones in lib/cases.ts. No lead counts, return or revenue promised.
// No exclusivity promised. The button goes to the Stripe link for $500 a month with 30 days free
// (lib/links.ts, TINT_CHECKOUT_URL; Rameel 12/8).

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"] });

const NAVY = "bg-[#171B26] text-[#FAF8F3]";
const PAPER = "bg-[#FAF8F3] text-[#171B26]";
const wrap = "mx-auto max-w-6xl px-5 sm:px-10";
const h2 = `${cond.className} text-5xl font-extrabold leading-[0.96] sm:text-7xl`;
const label = "text-lg font-semibold sm:text-xl";
const soft = "text-[#2E3442]";

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-8 border-b-[3px] border-[#171B26]">
      {rows.map(([head, text]) => (
        <div
          key={head}
          className="grid gap-1 border-t-[3px] border-[#171B26] py-4 sm:grid-cols-[2fr_3fr] sm:items-baseline sm:gap-10"
        >
          <p className={`${cond.className} text-3xl font-bold leading-tight`}>{head}</p>
          <p className={`text-lg sm:text-xl ${soft}`}>{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function TintOnboardingPage() {
  return (
    <div className={body.className}>
      {/* Cover */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>Getting started · Window tint</p>
          <h1 className={`${cond.className} mt-5 max-w-5xl text-6xl font-extrabold leading-[0.92] sm:text-8xl lg:text-[128px]`}>
            Tint leads, sent only to you.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-[#D5D8E0] sm:text-2xl">
            We make the ads and run them on Facebook and Instagram. People near you ask for a quote. You
            call them.
          </p>
          <p className={`${cond.className} mt-14 text-6xl font-extrabold leading-none text-[#FFB020] sm:text-8xl`}>
            Free for 30 days
          </p>
          <p className="mt-2 text-lg text-[#D5D8E0] sm:text-xl">then $500 a month. No contract.</p>
        </div>
      </section>

      {/* How it works */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>How it works</h2>
          <Rows
            rows={[
              ["We make the ads", "Short videos built from your jobs and your photos. You approve every script before anything runs."],
              ["They run in your area", "On Facebook and Instagram, in the towns you will drive to, for the kind of tint work you want more of."],
              ["People ask for a quote", "A short form with a few questions, so you know the property, the number of windows and the timeline."],
              ["The lead comes to you", "By text and email, the moment it comes in. Only you get it."],
              ["You call", "Fast. The lead you call in five minutes books. The one you call tomorrow has moved on."],
              ["We watch the numbers", "We swap out the ads that are not working and send you an update as we go."],
            ]}
          />
        </div>
      </section>

      {/* Proof */}
      <section className="grid bg-[#FAF8F3] text-[#171B26] lg:grid-cols-2">
        <div className="mx-auto w-full max-w-xl px-5 py-16 sm:px-10 sm:py-20 lg:ml-auto lg:mr-0 lg:pr-16">
          <p className={label}>DK Tint Solutions · Greater Houston</p>
          <p className={`${cond.className} mt-3 text-8xl font-extrabold leading-[0.86] sm:text-[144px]`}>40 leads</p>
          <p className={`${cond.className} mt-4 text-3xl font-bold leading-tight sm:text-4xl`}>
            in his first three weeks, from about $465 in ads
          </p>
          <div className="mt-10 border-b-[3px] border-[#171B26]">
            {[
              ["$3,271", "from four jobs done inside the trial"],
              ["$8.07", "a lead on the ad for commercial work"],
            ].map(([n, l]) => (
              <div key={n} className="flex items-baseline justify-between gap-6 border-t-[3px] border-[#171B26] py-3">
                <p className={`${cond.className} text-4xl font-extrabold leading-none`}>{n}</p>
                <p className={`text-right text-lg sm:text-xl ${soft}`}>{l}</p>
              </div>
            ))}
          </div>
          <p className={`${cond.className} mt-10 text-4xl font-bold leading-tight`}>
            &ldquo;The amount of leads has been crazy bro I love it.&rdquo;
          </p>
          <p className={`mt-3 text-lg ${soft}`}>Danial, owner</p>
        </div>
        <div className="relative min-h-[420px] bg-[#171B26] lg:min-h-0">
          <Image
            src="/cases/dk-install.jpg"
            alt="DK Tint Solutions installers applying window film inside a restaurant"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* The deal */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>What it costs</h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-16">
            <div className="border-t-[6px] border-[#FFB020] pt-5">
              <p className={`${cond.className} text-4xl font-bold`}>Our fee</p>
              <p className={`${cond.className} mt-2 text-8xl font-extrabold leading-[0.86] sm:text-[144px]`}>$500</p>
              <p className={`${label} mt-3`}>a month, after 30 days free</p>
              <p className={`mt-3 text-lg sm:text-xl ${soft}`}>
                The ads, the lead form, sending the leads to you and the changes along the way.
              </p>
            </div>
            <div className="border-t-[6px] border-[#171B26] pt-5">
              <p className={`${cond.className} text-4xl font-bold`}>The ads</p>
              <p className={`${cond.className} mt-2 text-8xl font-extrabold leading-[0.86] sm:text-[144px]`}>$25</p>
              <p className={`${label} mt-3`}>a day or more, paid by you to Facebook</p>
              <p className={`mt-3 text-lg sm:text-xl ${soft}`}>
                About $750 a month, on your own card, in your own ad account. It never passes through us.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 border-t-[3px] border-[#171B26] pt-6 sm:grid-cols-3 sm:gap-10">
            {[
              ["Free for 30 days", "The real work, not a sample. No setup fee. The 30 days start the day your card goes in."],
              ["Then month to month", "Your card is charged on day 30 unless you email us to cancel before then. No contract. Leave any month."],
              ["Yours", "Your Facebook page and ad account stay in your name. The ads we make become yours with your first payment."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className={`${cond.className} text-3xl font-bold`}>{t}</p>
                <p className={`mt-2 text-lg ${soft}`}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we need */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 className={h2}>What we need from you this week</h2>
          <ol className="mt-8 space-y-3 text-xl sm:text-2xl">
            {[
              "Your card for the trial. Nothing is charged for 30 days.",
              "Access to your Facebook page, Instagram and ad account. We do it together on this call.",
              "A card on the ad account, for the ad spend.",
              "Ten photos and three short phone videos of finished jobs.",
              "The phone number and email your leads should go to.",
            ].map((t, i) => (
              <li key={t} className="flex gap-4">
                <span className="font-semibold text-[#FFB020]">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <a
            href={TINT_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cond.className} mt-12 inline-block bg-[#FFB020] px-8 py-4 text-3xl font-extrabold leading-none text-[#171B26] hover:bg-[#FFC14D] sm:text-4xl`}
          >
            Start your 30 days free
          </a>
          <p className="mt-4 text-lg text-[#D5D8E0]">
            $0 today. $500 a month from day 30, unless you email us to cancel before then.
          </p>
        </div>
      </section>

      {/* 30 days */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>Your first 30 days</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {[
              ["Days 1–3", "Set up", "Access confirmed. Lead form built. A test lead sent to your phone. Three ad scripts sent for your OK."],
              ["Days 4–7", "Ads live", "Three ads running in your area. Leads start coming to you by text and email."],
              ["Days 10–21", "Tune", "We read the numbers, swap the weakest ad and send you short updates. You tell us which leads were good."],
              ["Day 25", "We talk", "A call to look at leads, estimates and jobs, and decide together whether to keep going."],
            ].map(([when, t, d]) => (
              <div key={when} className="border-t-[3px] border-[#171B26] pt-4">
                <p className={`${cond.className} text-2xl font-bold text-[#8A5600]`}>{when}</p>
                <p className={`${cond.className} mt-2 text-4xl font-bold leading-none`}>{t}</p>
                <p className={`mt-3 text-lg ${soft}`}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 className={h2}>Questions, any time</h2>
          <a
            href="tel:+19362618323"
            className={`${cond.className} mt-10 inline-block text-6xl font-extrabold leading-none text-[#FFB020] hover:underline sm:text-8xl`}
          >
            (936) 261-8323
          </a>
          <p className="mt-4 text-lg text-[#D5D8E0]">Call or text. — Rameel Sheikh, LeadMill</p>
        </div>
      </section>
    </div>
  );
}
