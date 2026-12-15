import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { CORE_499_CHECKOUT_URL, GROWTH_800_CHECKOUT_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Proposal — High Desert Signs",
  robots: { index: false, follow: false },
};

// Unlisted proposal page for Nick, High Desert Signs (highdesertsigns.com; St. George, UT).
// Call 2026-12-07 (Rameel). Five months old, all word of mouth; wants monument signs and channel
// letters (electric signs, $3,000 and up); asked for SEO and Google Ads; keeps his own Lovable site.
// Quoted on the call: $800 for SEO plus Google Ads, $500 for SEO only (shown here as the $499 Core
// price). His second call moved to the week of 12/14, so this page is what he reviews first.
// Same deck style as /proposal/p3is. Figures in "Where you stand" come from his saved grader report
// (/grader/r/hr-cSyYcx6rk, run 12/7); if the report is re-run, update them here.
// Kept OUT of writing: his revenue and average order (the link is open to anyone who has it), the
// shop he used to work at, any ranking, traffic, lead-count or ROI promise. No Google Ads proof is on
// the verified list, so the proof slide is the SEO result only (Pro-Tech's GA4, unnamed).
// Checkout (added 12/15): the $800 plan opens Stripe (14 days free, then $800 a month). The $499 plan
// gets its button when lib/links.ts has a $499 link that shows the 14 free days.

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"] });

const REPORT_HREF = "/grader/r/hr-cSyYcx6rk";
const SMS_HREF = "sms:+19362618323?body=Rameel%20%E2%80%94%20Nick%20from%20High%20Desert%20Signs%20here.";
// The closing button starts the plan he asked about on the call.
const START_HREF = GROWTH_800_CHECKOUT_URL;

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

// Google Maps position for each search, from the saved report. null = not in the first 20.
const SEARCHES: [string, number | null][] = [
  ["custom signs", 1],
  ["storefront signs", 3],
  ["business signs", 4],
  ["sign company", 6],
  ["sign shop near me", 7],
  ["banner printing", 11],
  ["channel letters", null],
  ["vehicle wraps", null],
];

const REVIEWS: [string, number, boolean][] = [
  ["Star Sign", 106, false],
  ["Rainbow Sign & Banner", 69, false],
  ["Simple Sign Service", 25, false],
  ["High Desert Signs", 8, true],
];

const PLANS: { name: string; price: string; text: string; pick: boolean; href: string }[] = [
  { name: "SEO and Google Ads", price: "$800", text: "Everything on the list above. What you asked about on the call. Ad spend goes on your own card, straight to Google.", pick: true, href: GROWTH_800_CHECKOUT_URL },
  { name: "SEO only", price: "$499", text: "The same list without Google Ads: pages, Google Business Profile, SEO, AI search and the monthly check.", pick: false, href: CORE_499_CHECKOUT_URL },
];

export default function HighDesertSignsProposalPage() {
  return (
    <div className={body.className}>
      {/* Cover */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>For Nick, High Desert Signs · December 8, 2026</p>
          <h1 className={`${cond.className} mt-5 max-w-5xl text-6xl font-extrabold leading-[0.92] sm:text-8xl lg:text-[128px]`}>
            Word of mouth got you here. Google is next.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-[#D5D8E0] sm:text-2xl">
            A plan to put High Desert Signs in front of people in St. George who search for a monument
            sign or channel letters.
          </p>
          <p className={`${cond.className} mt-14 text-6xl font-extrabold leading-none text-[#FFB020] sm:text-8xl`}>
            60 out of 100
          </p>
          <p className="mt-2 text-lg text-[#D5D8E0] sm:text-xl">
            your Google score today.{" "}
            <a href={REPORT_HREF} className="text-[#FAF8F3] underline underline-offset-4">
              See the full report
            </a>
          </p>
        </div>
      </section>

      {/* What you told us */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>What you told us</h2>
          <Rows
            rows={[
              ["Five months in", "Twenty years in the sign trade, five months with your own name on the door."],
              ["All word of mouth", "Every job so far has come from people who know you. No ads, no SEO."],
              ["Monument signs and channel letters", "The work you want more of: electric signs, $3,000 and up."],
              ["SEO and Google Ads", "The two things you asked about."],
              ["Your website stays yours", "You built it on Lovable and you want to keep control of it. You do."],
            ]}
          />
        </div>
      </section>

      {/* Where you stand */}
      <section className="grid bg-[#FAF8F3] text-[#171B26] lg:grid-cols-2">
        <div className="mx-auto w-full max-w-xl px-5 py-16 sm:px-10 sm:py-20 lg:ml-auto lg:mr-0 lg:pr-16">
          <p className={label}>From your report, December 7</p>
          <h2 className={`${h2} mt-3`}>Where you stand on Google</h2>
          <p className={`mt-8 text-lg sm:text-xl ${soft}`}>
            Your website is in good shape: 28 out of 30. For the general searches you already show up
            near the top.
          </p>
          <p className={`mt-4 text-lg sm:text-xl ${soft}`}>
            The gap is the work you want most. Search &ldquo;channel letters&rdquo; in St. George and
            you are not in the first 20. Your site has one page about a kind of sign, and none for
            monument signs or channel letters.
          </p>
          <p className={`mt-4 text-lg sm:text-xl ${soft}`}>
            ChatGPT named you in two of three questions about St. George sign shops, last of five each
            time.
          </p>
          <div className="mt-10 border-b-[3px] border-[#171B26]">
            {REVIEWS.map(([name, n, you]) => (
              <div key={name} className="flex items-baseline justify-between gap-6 border-t-[3px] border-[#171B26] py-3">
                <p className={`text-lg sm:text-xl ${you ? "font-semibold" : soft}`}>{name}</p>
                <p className={`${cond.className} text-3xl font-bold leading-none`}>
                  {n} <span className="text-xl font-semibold">reviews</span>
                </p>
              </div>
            ))}
          </div>
          <p className={`mt-4 text-lg ${soft}`}>
            You have five stars. You have fewer reviews than the three shops Google shows before you,
            and three photos on your listing.
          </p>
        </div>
        <div className="flex items-center bg-[#171B26] px-5 py-14 text-[#FAF8F3] sm:px-10 lg:pl-16">
          <div className="w-full max-w-xl">
            <p className={`${label} text-[#FFB020]`}>Your place on Google Maps, by search</p>
            <div className="mt-6 border-b border-[#3A4152]">
              {SEARCHES.map(([q, rank]) => (
                <div key={q} className="flex items-baseline justify-between gap-6 border-t border-[#3A4152] py-3">
                  <p className="text-xl sm:text-2xl">{q}</p>
                  {rank === null ? (
                    <p className={`${cond.className} text-2xl font-bold leading-none text-[#FFB020] sm:text-3xl`}>Not in the first 20</p>
                  ) : (
                    <p className={`${cond.className} text-4xl font-extrabold leading-none sm:text-5xl`}>{rank}</p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-[#D5D8E0]">
              Searched from two spots about five miles from your shop. The lower of the two results is
              shown.
            </p>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>What you get for $800 a month</h2>
          <Rows
            rows={[
              ["A page for each sign you build", "Monument signs and channel letters first, then the rest. We write them and add them to your Lovable site. You approve every page before it goes live."],
              ["St. George and the towns you serve", "Pages for the areas you work in, so you show up when someone nearby searches."],
              ["Google Business Profile", "Services, photos of finished jobs and posts, plus a simple way to ask every customer for a review."],
              ["SEO", "Blog posts every month and links from other trusted sites."],
              ["ChatGPT and AI search", "Work on getting High Desert Signs named when someone asks ChatGPT for a sign shop in St. George."],
              ["Google Ads", "Search ads for people looking for the signs you want to build. We set them up and run them in your own Google Ads account. You pay Google for the clicks."],
              ["A check every month", "Where you show up on Google and ChatGPT, and what the ads brought in, set against your calls and quote requests."],
            ]}
          />
          <p className={`mt-6 max-w-3xl text-lg sm:text-xl ${soft}`}>
            Your website does not move. It stays in your Lovable account, and you keep making your own
            changes whenever you like.
          </p>
        </div>
      </section>

      {/* Proof */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>What the SEO work did for a client</p>
          <p className={`${cond.className} mt-4 text-7xl font-extrabold leading-[0.86] sm:text-[160px]`}>
            457 → 2,058
          </p>
          <p className={`${cond.className} mt-6 text-4xl font-bold`}>Google visits a month</p>
          <p className="mt-6 max-w-3xl text-lg text-[#D5D8E0] sm:text-xl">
            A Texas service business we do SEO and AI search for: January to March 2026 against August to
            October 2026, from its Google Analytics. About 130 visits a month now come from AI assistants
            like ChatGPT. Before June 2026 there were none.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>Two ways to start</h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-16">
            {PLANS.map((p) => (
              <div key={p.name} className={`border-t-[6px] pt-5 ${p.pick ? "border-[#FFB020]" : "border-[#171B26]"}`}>
                <p className={`${cond.className} text-4xl font-bold`}>{p.name}</p>
                <p className={`${cond.className} mt-2 text-8xl font-extrabold leading-[0.86] sm:text-[144px]`}>{p.price}</p>
                <p className={`${label} mt-3`}>a month</p>
                <p className={`mt-3 text-lg sm:text-xl ${soft}`}>{p.text}</p>
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener"
                    className={`${cond.className} mt-6 inline-block bg-[#171B26] px-7 py-4 text-3xl font-bold text-[#FAF8F3] transition hover:bg-[#FFB020] hover:text-[#171B26]`}
                  >
                    Start {p.price} plan, free for 14 days
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-6 border-t-[3px] border-[#171B26] pt-6 sm:grid-cols-3 sm:gap-10">
            {[
              ["Free for 14 days", "The real work, not a sample. No setup fee. Nothing changes on highdesertsigns.com until you approve it."],
              ["Then month to month", "Your card is charged on day 14 unless you email us to cancel before then. No contract. Leave any month."],
              ["Yours", "Your website, domain and Google Ads account stay in your name. The new pages become yours with your first payment."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className={`${cond.className} text-3xl font-bold`}>{t}</p>
                <p className={`mt-2 text-lg ${soft}`}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* First 14 days */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>Your first 14 days</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {[
              ["Days 1–2", "The plan", "A list of the pages we will write and the searches the ads will go after. You mark it up; we change it."],
              ["Days 2–5", "Google listing", "Your Google Business Profile brought up to date: services, photos and a review request you can send after each job."],
              ["Days 3–10", "New pages", "Monument signs and channel letters first. You review every page before it goes on your site."],
              ["Days 7–14", "Google Ads", "Your account set up, calls and quote requests counted, first ads live with your OK. On day 12, I call to ask if you want to keep going."],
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

      {/* Next */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 className={h2}>Say yes, and we start</h2>
          <ol className="mt-8 space-y-3 text-xl sm:text-2xl">
            {[
              "Access to your Lovable project, so we can add pages. Nothing goes live without your OK.",
              "Manager access to your Google Business Profile for rameel@leadmill.co.",
              "A Google Ads account in your name, with your card on it. We send the steps.",
              "Photos of finished jobs, monument signs and channel letters first. Phone photos are fine.",
            ].map((t, i) => (
              <li key={t} className="flex gap-4">
                <span className="font-semibold text-[#FFB020]">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
          {START_HREF && (
            <div className="mt-12">
              <a
                href={START_HREF}
                target="_blank"
                rel="noopener"
                className={`${cond.className} inline-block bg-[#FFB020] px-8 py-5 text-4xl font-extrabold text-[#171B26] transition hover:bg-[#FAF8F3] sm:text-5xl`}
              >
                Start the 14 days free
              </a>
              <p className="mt-3 text-lg text-[#D5D8E0]">
                SEO and Google Ads. 14 days free, then $800 a month. Email to cancel any time before day 14.
              </p>
            </div>
          )}
          <a
            href="tel:+19362618323"
            className={`${cond.className} mt-14 inline-block text-6xl font-extrabold leading-none text-[#FFB020] hover:underline sm:text-8xl`}
          >
            (936) 261-8323
          </a>
          <p className="mt-4 text-lg text-[#D5D8E0]">
            Call, or{" "}
            <a href={SMS_HREF} className="text-[#FAF8F3] underline underline-offset-4">
              text me
            </a>
            . We go through this together on our call. Free for 14 days, no contract. — Rameel
            Sheikh, LeadMill
          </p>
        </div>
      </section>
    </div>
  );
}
