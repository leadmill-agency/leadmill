import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Proposal — P3 Imaging Solutions",
  robots: { index: false, follow: false },
};

// Unlisted proposal page for Paul, P3 Imaging Solutions (p3is.com; San Antonio).
// Call 2026-12-04 (15 min, Rameel). Print and graphics shop, 12 years. One-page GoDaddy site with an
// upload button; about 3,500 uploads a year, wants 5,000. Quoted Core ($499) and Growth ($800).
// Kept OUT of writing (claim watch, 12/4): "top three or four print shops in three months", e-commerce
// inside the $500, "no client in the same radius". No ranking or traffic promises. No Stripe link
// exists for $499 or $800 yet, so the page ends on a call or text, not a checkout.
// SEO proof is Pro-Tech's GA4, unnamed (it has not cleared its name): see 16_CASE_STUDIES.md.

const SMS_HREF = "sms:+19362618323?body=Rameel%20%E2%80%94%20Paul%20from%20P3%20here.";

export default function P3isProposalPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <p className="text-sm text-muted">Prepared for</p>
      <h1 className="display mt-1 text-4xl sm:text-5xl">Paul — P3 Imaging Solutions</h1>
      <p className="mt-3 max-w-2xl text-muted">
        San Antonio · Prepared by Rameel Sheikh, Leadmill · December 4, 2026
      </p>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">What I heard on our call</h2>
        <ul className="mt-5 space-y-3 text-muted">
          {[
            "Twelve years in business: vehicle graphics, trade show displays and plan printing for architects. Design, print and install.",
            "About 3,500 uploads a year, steady for three years. Your goal is 5,000.",
            "About 90% of customers are in San Antonio. The rest are in towns nearby.",
            "You don't run ads. The uploads come from your daily customers.",
            "You like your homepage simple: one button, upload your files. You want to keep it that way.",
            "You're interested in an online store.",
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <span className="text-accent">→</span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Your homepage stays. We build underneath it.</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line">
          <Image
            src="/proposals/p3is-home.jpg"
            alt="The p3is.com homepage today: P3 Imaging Solutions, Design, Print, Install, and an Upload Files button"
            width={1440}
            height={900}
            className="w-full"
          />
          <div className="grid gap-6 p-7 sm:grid-cols-2">
            <div>
              <p className="font-semibold">What Google and ChatGPT see today</p>
              <p className="mt-2 text-sm text-muted">
                One page with fewer than 50 words of text: your name, &ldquo;Design, Print,
                Install&rdquo;, your phone number, your hours and your address. The gallery is
                pictures, which they can&apos;t read as words. Nothing says you wrap
                vehicles, build trade show displays or print plans for architects. So when someone
                asks for those, Google and ChatGPT have no reason to send them to you.
              </p>
            </div>
            <div>
              <p className="font-semibold">What we add</p>
              <p className="mt-2 text-sm text-muted">
                The upload button stays at the top, exactly as it is. Below it and on new pages, we
                tell Google and ChatGPT what you make, who you make it for and where. Your
                customers still land, upload and go.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">What you get for $499 a month</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            ["A page for each thing you print",
              "Vehicle graphics, trade show displays, architectural plans, construction signs, banners and the rest. Each page has photos of your own work and an upload button."],
            ["San Antonio and nearby towns",
              "Pages for the areas you serve, so you show up when someone nearby searches for a print shop."],
            ["Google Business Profile",
              "Your listing updated from A to Z: services, photos, hours and posts. Plus a simple way to ask happy customers for a review."],
            ["SEO",
              "Blog posts every month and links from other trusted sites, so Google trusts p3is.com more over time."],
            ["ChatGPT and AI search",
              "Work on getting P3 named when someone asks ChatGPT and similar tools for a print shop in San Antonio."],
            ["Website changes when you want them",
              "Need a page added or a photo swapped? Email us and we make the change."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-panel p-6">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-muted">
          Every month we check where P3 shows up on Google and ChatGPT for the searches that
          matter to you, and send you the results. You tell us how uploads are moving, so we both
          judge the work by the number you care about.
        </p>
        <p className="mt-3 text-muted">
          An online store is a bigger change to the homepage. If you want one, we plan it with you,
          and you see it before it replaces anything.
        </p>
      </section>

      <section className="mt-6 rounded-2xl bg-ink p-8 text-white">
        <p className="text-sm font-semibold text-accent-bright">What this work has done for a client</p>
        <h2 className="display mt-2 text-3xl sm:text-4xl">
          From 457 Google visits a month to 2,058.
        </h2>
        <p className="mt-4 max-w-2xl text-white/75">
          One of our SEO and AI search clients, a Texas service business. Monthly visits from
          Google, January to March 2026 against August to October 2026, from its Google
          Analytics. About 130 visits a month now come from AI assistants such as ChatGPT. Before
          June 2026 there were none.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Two plans</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-accent-bright p-7">
            <p className="font-semibold">Core</p>
            <p className="display mt-2 text-4xl">$499<span className="text-base font-normal text-muted"> a month</span></p>
            <p className="mt-3 text-sm text-muted">
              Everything above: website pages, Google Business Profile, SEO, AI search and website
              changes. The plan we talked about.
            </p>
          </div>
          <div className="rounded-2xl border border-line p-7">
            <p className="font-semibold">Growth</p>
            <p className="display mt-2 text-4xl">$800<span className="text-base font-normal text-muted"> a month</span></p>
            <p className="mt-3 text-sm text-muted">
              Everything in Core, plus Facebook and Instagram ads that we make and run. The ad
              spend goes on your own card, straight to Facebook.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <div className="overflow-hidden rounded-2xl border border-line">
          <div className="bg-ink px-8 py-6 text-white">
            <h2 className="text-2xl font-semibold">The deal: free for 14 days, no contract</h2>
          </div>
          <div className="grid gap-6 p-8 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-semibold">Days 1–14 · free</p>
              <p className="mt-1 text-sm text-muted">
                The real work, not a sample. No setup fee. Nothing changes on p3is.com until you
                approve it.
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold">Day 14 · your call</p>
              <p className="mt-1 text-sm text-muted">
                Your card is charged on day 14 unless you email us to cancel before then. After
                that it&apos;s month to month. Leave any month.
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold">Yours</p>
              <p className="mt-1 text-sm text-muted">
                Your domain stays in your GoDaddy account. The new pages become yours with your
                first payment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Your first 14 days</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            ["Days 1–2", "Where you stand", "We check where P3 shows up today on Google, Google Maps and ChatGPT, and send you the results."],
            ["Days 2–5", "Google listing", "Your Google Business Profile updated: services, photos and hours."],
            ["Days 3–10", "New pages", "Service and area pages built under your homepage. You review every page before it goes live."],
            ["Days 10–14", "Live and checked", "Pages go live with your OK. First blog post written. On day 12, I call to ask if you want to keep going."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl bg-panel p-5">
              <span className="text-sm font-semibold text-accent">{n}</span>
              <h3 className="mt-1 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">What we need from you</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-6 text-muted">
          <li>Access to your GoDaddy website (we send the invite; you click accept).</li>
          <li>Manager access to your Google Business Profile for rameel@leadmill.co.</li>
          <li>A list of what you print most, and what you want more of.</li>
          <li>Photos of your work. Phone photos are fine.</li>
        </ol>
      </section>

      <section className="mt-14 rounded-2xl bg-panel p-8 text-center">
        <h2 className="display text-3xl">Let&apos;s go after 5,000.</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Say yes and I&apos;ll send the sign-up link. Free for 14 days, no contract.
        </p>
        <a
          href="tel:+19362618323"
          className="mt-6 inline-block rounded-full bg-ink px-8 py-3.5 font-semibold text-white transition-opacity hover:opacity-85"
        >
          Call (936) 261-8323
        </a>
        <p className="mt-3 text-sm text-muted">
          Or{" "}
          <a href={SMS_HREF} className="underline underline-offset-4 hover:text-foreground">
            text me
          </a>
          .
        </p>
        <p className="mt-6 text-sm text-muted">— Rameel Sheikh, Leadmill</p>
      </section>
    </div>
  );
}
