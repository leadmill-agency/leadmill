import Image from "next/image";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { TINT_CHECKOUT_URL } from "@/lib/links";

// Shared layout for the proposal and onboarding pages of tinting companies introduced by Danial of
// DK Tint Solutions (Rameel 12/8). One page per company: app/proposal/cwtint, app/proposal/garage33.
// Rameel walks down it on a Zoom call; the goal of the call is the trial card and Meta access, so the
// "Get started" steps are the centre of the page.
// The deal: Meta lead generation, $500 a month after 30 days free, ad spend on the client's own card.
// The split with Danial is not shown. DK Tint figures are the verified ones in lib/cases.ts.
// No lead counts, return or revenue promised. No exclusivity promised.
// Meta access follows the route chosen 11/9 (SignsAndLighting onboarding): the client invites
// rameel@leadmill.co into THEIR business portfolio as a person with full control, so everything stays
// theirs. Not the partner-by-Business-ID route.

const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"] });

const NAVY = "bg-[#171B26] text-[#FAF8F3]";
const PAPER = "bg-[#FAF8F3] text-[#171B26]";
const wrap = "mx-auto max-w-6xl px-5 sm:px-10";
const h2 = `${cond.className} text-5xl font-extrabold leading-[0.96] sm:text-7xl`;
const label = "text-lg font-semibold sm:text-xl";
const soft = "text-[#2E3442]";

export type TintProposalConfig = {
  /** Amber line on the cover, e.g. "For CW Tint · Dayton, Texas · December 8, 2026". */
  cover: string;
  h1: string;
  sub: string;
  /** "Your shop today": what their own website says. */
  today: [string, string][];
  /** How the ads are aimed, in their terms (drive-to jobs or a shop customers come to). */
  areaRow: [string, string];
  leadRow: [string, string];
  /** The choice to make on the call: which work the first ads sell. */
  firstTitle: string;
  firstOptions: [string, string][];
  firstNote: string;
  fee: string;
  feeLabel: string;
  adsPrice: string;
  adsLabel: string;
  adsNote: string;
  /** Name to use for the business portfolio in step 2. */
  portfolioName: string;
  photosAsk: string;
  smsHref: string;
};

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

export function TintProposal({ c }: { c: TintProposalConfig }) {
  const steps: { t: string; d: React.ReactNode }[] = [
    {
      t: "Start your free 30 days",
      d: (
        <>
          <a
            href={TINT_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cond.className} mt-1 inline-block bg-[#FFB020] px-7 py-3 text-3xl font-extrabold leading-none text-[#171B26] hover:bg-[#FFC14D]`}
          >
            Enter your card
          </a>
          <span className="mt-3 block">
            $0 today. {c.fee} a month from day 30, unless you email us to cancel before then.
          </span>
        </>
      ),
    },
    {
      t: "Open your business portfolio",
      d: (
        <>
          Go to <span className="font-semibold text-[#FAF8F3]">business.facebook.com</span> and log in with your
          own Facebook. If you do not have a business portfolio yet, click{" "}
          <span className="font-semibold text-[#FAF8F3]">Create a business portfolio</span> and name it{" "}
          {c.portfolioName}.
        </>
      ),
    },
    {
      t: "Put your Page inside it",
      d: (
        <>
          <span className="font-semibold text-[#FAF8F3]">Settings → Accounts → Pages → Add</span>. Add your
          Facebook Page. Do the same under Instagram accounts if you have one.
        </>
      ),
    },
    {
      t: "Invite LeadMill",
      d: (
        <>
          <span className="font-semibold text-[#FAF8F3]">Settings → Users → People → Invite people</span>. Type{" "}
          <span className="select-all font-semibold text-[#FFB020]">rameel@leadmill.co</span> and give full
          control. Everything stays yours: to remove us, you remove one person.
        </>
      ),
    },
    {
      t: "Add the card for the ads",
      d: (
        <>
          <span className="font-semibold text-[#FAF8F3]">Settings → Billing and payments → Add payment method</span>.
          Facebook charges this card for the ads. No ad account yet? We create one inside your portfolio once
          we are in.
        </>
      ),
    },
  ];

  return (
    <div className={body.className}>
      {/* Cover */}
      <section className={NAVY}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>{c.cover}</p>
          <h1 className={`${cond.className} mt-5 max-w-5xl text-6xl font-extrabold leading-[0.92] sm:text-8xl lg:text-[128px]`}>
            {c.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-[#D5D8E0] sm:text-2xl">{c.sub}</p>
          <p className={`${cond.className} mt-14 text-6xl font-extrabold leading-none text-[#FFB020] sm:text-8xl`}>
            Free for 30 days
          </p>
          <p className="mt-2 text-lg text-[#D5D8E0] sm:text-xl">
            then {c.fee} a month. No contract.{" "}
            <a href="#start" className="text-[#FAF8F3] underline underline-offset-4">
              Go to the five steps
            </a>
          </p>
        </div>
      </section>

      {/* Your shop today */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>Your shop today</h2>
          <Rows rows={c.today} />
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>How it works</h2>
          <Rows
            rows={[
              ["We make the ads", "Short videos built from your jobs and your photos. You approve every script before anything runs."],
              c.areaRow,
              ["People ask for a quote", "A short form on Facebook and Instagram with a few questions, so you know what they want before you call."],
              c.leadRow,
              ["You call", "Fast. The lead you call in five minutes books. The one you call tomorrow has moved on."],
              ["We watch the numbers", "We swap out the ads that are not working and send you an update as we go."],
            ]}
          />
        </div>
      </section>

      {/* Proof */}
      <section className="grid bg-[#FAF8F3] text-[#171B26] lg:grid-cols-2">
        <div className="mx-auto w-full max-w-xl px-5 py-16 sm:px-10 sm:py-20 lg:ml-auto lg:mr-0 lg:pr-16">
          <p className={label}>DK Tint Solutions · Commercial tint · Greater Houston</p>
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
          <p className={`mt-3 text-lg ${soft}`}>Danial, owner, who introduced us</p>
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

      {/* What we advertise first */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>{c.firstTitle}</h2>
          <Rows rows={c.firstOptions} />
          <p className={`mt-6 max-w-3xl text-lg sm:text-xl ${soft}`}>{c.firstNote}</p>
        </div>
      </section>

      {/* What it costs */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>What it costs</h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-16">
            <div className="border-t-[6px] border-[#FFB020] pt-5">
              <p className={`${cond.className} text-4xl font-bold`}>Our fee</p>
              <p className={`${cond.className} mt-2 text-8xl font-extrabold leading-[0.86] sm:text-[144px]`}>$500</p>
              <p className={`${label} mt-3`}>{c.feeLabel}</p>
              <p className={`mt-3 text-lg sm:text-xl ${soft}`}>
                The ads, the lead form, sending the leads to you and the changes along the way.
              </p>
            </div>
            <div className="border-t-[6px] border-[#171B26] pt-5">
              <p className={`${cond.className} text-4xl font-bold`}>The ads</p>
              <p className={`${cond.className} mt-2 text-8xl font-extrabold leading-[0.86] sm:text-[144px]`}>{c.adsPrice}</p>
              <p className={`${label} mt-3`}>{c.adsLabel}</p>
              <p className={`mt-3 text-lg sm:text-xl ${soft}`}>{c.adsNote}</p>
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

      {/* Get started */}
      <section id="start" className={`${NAVY} scroll-mt-16`}>
        <div className={`${wrap} py-16 sm:py-24`}>
          <p className={`${label} text-[#FFB020]`}>About 15 minutes. We do it together on this call.</p>
          <h2 className={`${h2} mt-3`}>Get started: five steps</h2>
          <ol className="mt-10 border-b border-[#3A4152]">
            {steps.map((s, i) => (
              <li key={s.t} className="grid gap-2 border-t border-[#3A4152] py-6 sm:grid-cols-[5rem_2fr_3fr] sm:gap-8">
                <span className={`${cond.className} text-6xl font-extrabold leading-none text-[#FFB020]`}>{i + 1}</span>
                <span className={`${cond.className} text-4xl font-bold leading-tight`}>{s.t}</span>
                <span className="text-lg text-[#D5D8E0] sm:text-xl">{s.d}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-lg text-[#D5D8E0]">
            If a screen looks different from these steps, share your screen and we will find it together.
          </p>
        </div>
      </section>

      {/* After the call */}
      <section className={PAPER}>
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>Then, this week</h2>
          <Rows
            rows={[
              ["Photos and videos", c.photosAsk],
              ["Where leads go", "The mobile number and the email that should get every lead, and who will call them."],
              ["A privacy policy link", "Facebook will not publish a lead form without one. If your site has no privacy page, tell us and we will write one for you to post."],
            ]}
          />
        </div>
      </section>

      {/* 30 days */}
      <section className="border-t border-[#E4E1D8] bg-[#FAF8F3] text-[#171B26]">
        <div className={`${wrap} py-16 sm:py-20`}>
          <h2 className={h2}>Your first 30 days</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {[
              ["Days 1–3", "Set up", "Access confirmed. Lead form built. A test lead sent to your phone. Three ad scripts sent for your OK."],
              ["Days 4–7", "Ads live", "Three ads running in your area. Leads start coming to you by text and email."],
              ["Days 10–21", "Tune", "We read the numbers, swap the weakest ad and send you short updates. You tell us which leads were good."],
              ["Day 25", "We talk", "A call to look at leads, quotes and jobs, and decide together whether to keep going."],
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
          <p className="mt-4 text-lg text-[#D5D8E0]">
            Call, or{" "}
            <a href={c.smsHref} className="text-[#FAF8F3] underline underline-offset-4">
              text me
            </a>
            . — Rameel Sheikh, LeadMill
          </p>
        </div>
      </section>
    </div>
  );
}
