import type { Metadata } from "next";
import Image from "next/image";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { CORE_499_CHECKOUT_URL, GROWTH_800_CHECKOUT_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Proposal — P3 Imaging Solutions",
  robots: { index: false, follow: false },
};

// Unlisted proposal page for Paul, P3 Imaging Solutions (p3is.com; San Antonio).
// Call 2026-12-04 (15 min, Rameel). Print and graphics shop, 12 years. One-page GoDaddy site with an
// upload button; about 3,500 uploads a year, wants 5,000. Quoted Core ($499) and Growth ($800).
// Styled like the proposal deck, not the rest of the site (Rameel 12/4: "i like the powerpoint look"):
// navy, paper, one amber, Barlow Condensed at poster scale, ruled rows, no cards.
// Deck: https://claude.ai/artifact/H8nVWNc8CLEXMmJJogDDHH
// Kept OUT of writing (claim watch, 12/4): "top three or four print shops in three months", e-commerce
// inside the $500, "no client in the same radius". No ranking or traffic promises.
// Checkout (added 12/15): Core is the plan we recommend here, so the buttons appear only when BOTH
// links are set in lib/links.ts. Until the $499 link shows the 14 free days, the page ends on a call.
// SEO proof is Pro-Tech's GA4, unnamed (it has not cleared its name): see 16_CASE_STUDIES.md.

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"] });

const SMS_HREF = "sms:+19362618323?body=Rameel%20%E2%80%94%20Paul%20from%20P3%20here.";
const BOTH_LINKS = Boolean(CORE_499_CHECKOUT_URL && GROWTH_800_CHECKOUT_URL);
// The closing button starts Core, the plan we talked about.
const START_HREF = BOTH_LINKS ? CORE_499_CHECKOUT_URL : "";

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

const PLANS: { name: string; price: string; text: string; pick: boolean; href: string }[] = [
  { name: "Core", price: "$499", text: "Pages, Google Business Profile, SEO, AI search and website changes. The plan we talked about.", pick: true, href: BOTH_LINKS ? CORE_499_CHECKOUT_URL : "" },
  { name: "Growth", price: "$800", text: "Everything in Core, plus Facebook and Instagram ads we make and run. Ad spend goes on your own card, straight to Facebook.", pick: false, href: BOTH_LINKS ? GROWTH_800_CHECKOUT_URL : "" },
];

export default function P3isProposalPage() {
  return (
    <div className={body.className}>
      {/* Cover */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>For Paul, P3 Imaging Solutions · December 4, 2026</p>
          <h1 className={`${cond.className} mt-5 max-w-5xl text-6xl font-extrabold leading-[0.92] sm:text-8xl lg:text-[128px]`}>
            More uploads. The same simple homepage.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-[#D5D8E0] sm:text-2xl">
            A plan to bring more of San Antonio to your upload button, from Google and ChatGPT.
          </p>
          <p className={`${cond.className} mt-14 text-6xl font-extrabold leading-none text-[#FFB020] sm:text-8xl`}>
            3,500 → 5,000
          </p>
          <p className="mt-2 text-lg text-[#D5D8E0] sm:text-xl">uploads a year: the goal you set</p>
        </div>
      </section>

      {/* What you told us */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>What you told us</h2>
          <Rows
            rows={[
              ["Twelve years", "Vehicle graphics, trade shows and plan printing for architects. Design, print, install."],
              ["3,500 uploads a year", "Steady for three years. Your goal is 5,000."],
              ["90% San Antonio", "The rest from towns nearby."],
              ["No ads", "The uploads come from your daily customers."],
              ["Keep it simple", "One button: upload your files. It stays that way."],
              ["An online store", "Something you want to look at."],
            ]}
          />
        </div>
      </section>

      {/* p3is.com today */}
      <section className="grid bg-[#FAF8F3] text-[#171B26] lg:grid-cols-2">
        <div className="mx-auto w-full max-w-xl px-5 py-16 sm:px-10 sm:py-20 lg:ml-auto lg:mr-0 lg:pr-16">
          <p className={label}>p3is.com today</p>
          <h2 className={`${h2} mt-3`}>What Google and ChatGPT see</h2>
          <p className={`mt-8 text-lg sm:text-xl ${soft}`}>
            Fewer than 50 words: your name, &ldquo;Design, Print, Install&rdquo;, your phone number,
            hours and address.
          </p>
          <p className={`mt-4 text-lg sm:text-xl ${soft}`}>
            Nothing says you wrap vehicles, build trade show displays or print plans for architects. So
            when someone asks for those, Google and ChatGPT have no reason to send them to you.
          </p>
          <p className={`${cond.className} mt-10 border-t-[3px] border-[#171B26] pt-5 text-4xl font-bold leading-tight`}>
            The upload button stays. We build underneath it.
          </p>
        </div>
        <div className="flex items-center bg-[#171B26] px-5 py-12 sm:px-10">
          <figure className="w-full">
            <Image
              src="/proposals/p3is-home.jpg"
              alt="The p3is.com homepage today: P3 Imaging Solutions, Design, Print, Install, and an Upload Files button"
              width={1440}
              height={900}
              className="w-full"
            />
            <figcaption className="mt-3 text-sm text-[#D5D8E0]">Screenshot of p3is.com, December 4</figcaption>
          </figure>
        </div>
      </section>

      {/* What you get */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>What you get for $499 a month</h2>
          <Rows
            rows={[
              ["A page for each thing you print", "Vehicle graphics, trade show displays, plans, construction signs, banners. Your photos and the upload button on every one."],
              ["San Antonio and nearby towns", "Pages for the areas you serve, so you show up when someone nearby searches."],
              ["Google Business Profile", "Services, photos, hours and posts, plus a simple way to ask happy customers for a review."],
              ["SEO", "Blog posts every month and links from other trusted sites."],
              ["ChatGPT and AI search", "Work on getting P3 named when someone asks ChatGPT for a print shop in San Antonio."],
              ["Website changes", "Need a page added or a photo swapped? Email us and we make the change."],
              ["A check every month", "Where you show up on Google and ChatGPT, set against your uploads."],
            ]}
          />
          <p className={`mt-6 max-w-3xl text-lg sm:text-xl ${soft}`}>
            An online store is a bigger change to the homepage. If you want one, we plan it with you, and
            you see it before it replaces anything.
          </p>
        </div>
      </section>

      {/* Proof */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>What this work did for a client</p>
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
          <h2 className={h2}>Two plans</h2>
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
              ["Free for 14 days", "The real work, not a sample. No setup fee. Nothing changes on p3is.com until you approve it."],
              ["Then month to month", "Your card is charged on day 14 unless you email us to cancel before then. No contract. Leave any month."],
              ["Yours", "Your domain stays in your GoDaddy account. The new pages become yours with your first payment."],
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
              ["Days 1–2", "Where you stand", "We check where P3 shows up today on Google, Google Maps and ChatGPT, and send you the results."],
              ["Days 2–5", "Google listing", "Your Google Business Profile brought up to date: services, photos and hours."],
              ["Days 3–10", "New pages", "Service and area pages built under your homepage. You review every page before it goes live."],
              ["Days 10–14", "Live, with your OK", "Pages go live with your OK. First blog post written. On day 12, I call to ask if you want to keep going."],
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
              "Access to your GoDaddy website. We send the invite; you click accept.",
              "Manager access to your Google Business Profile for rameel@leadmill.co.",
              "What you print most, and what you want more of.",
              "Photos of your work. Phone photos are fine.",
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
                Core. 14 days free, then $499 a month. Email to cancel any time before day 14.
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
            . Free for 14 days, no contract. — Rameel Sheikh, LeadMill
          </p>
        </div>
      </section>
    </div>
  );
}
