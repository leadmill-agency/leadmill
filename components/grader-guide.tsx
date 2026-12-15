import { FaqList } from "@/components/faq-list";
import { RANK_SEARCHES } from "@/lib/grader";

// What the grader checks and how it scores, in plain words, under the grader on /grader.
// Every figure here comes from lib/grader.ts. Change the scoring there and change this page too.

const parts = [
  {
    n: "40",
    title: "Where you rank",
    d: "Eight searches a sign buyer types into Google. For each one we look for your shop in the local results, the list next to the map.",
  },
  {
    n: "30",
    title: "Your Google listing",
    d: "Your stars, your reviews against the shops above you, your photos, and whether your hours, phone number and website are on the listing.",
  },
  {
    n: "30",
    title: "Your website",
    d: "Whether Google can tell what you make and where, and whether a buyer on a phone can call you or ask for a quote.",
  },
];

const credit = [
  { place: "First, second or third", gets: "Full credit", why: "Buyers call the top three." },
  { place: "Fourth to tenth", gets: "About a third", why: "A buyer has to scroll to find you." },
  { place: "Lower than tenth", gets: "A tenth", why: "Almost nobody looks this far down." },
  { place: "Not found", gets: "None", why: "Google is not showing you for that search." },
];

const listing = [
  "A rating of 4.5 stars or higher",
  "50 or more reviews",
  "As many reviews as the shops above you",
  "10 or more photos",
  "Your opening hours",
  "Your phone number",
  "A link to your website",
];

const website = [
  {
    title: "Can Google tell what you make and where?",
    items: [
      "The page title says you make signs and names your city",
      "A short description for Google to show",
      "Your kinds of signs are named on the homepage",
      "A page for each kind of sign",
      "Photos labelled so Google can read them",
      "Business details that Google and ChatGPT can read",
    ],
  },
  {
    title: "Can a buyer reach you?",
    items: [
      "A buyer on a phone can call you in one tap",
      "A quote request form on the homepage",
      "A headline that says what you do",
      "Customer reviews on the homepage",
    ],
  },
  {
    title: "Does the site work on a phone?",
    items: ["It opens, and answers quickly", "It fits a phone screen", "A padlock next to your web address"],
  },
];

export const graderFaq = [
  {
    q: "Is the sign shop grader free?",
    a: "Yes. The report is free and there is nothing to buy. We ask for your name, mobile number and email before we show the score, and we may call or email you about your report.",
  },
  {
    q: "How long does it take?",
    a: "About a minute. You type your shop's name and city, pick your shop from the list, and the grader runs the searches and reads your listing and website while you wait.",
  },
  {
    q: "What does the grader check?",
    a: "Three things. Where your shop ranks on Google for eight searches a sign buyer types, how your Google listing compares with the shops above you, and whether your website tells Google what you make and lets a buyer on a phone reach you. It also asks ChatGPT three questions about sign shops in your city and shows you who it named.",
  },
  {
    q: "How is the score worked out?",
    a: "The score is out of 100. Ranking is worth 40 points, your Google listing 30 and your website 30. A search only earns full credit when you are in the top three, because those are the shops buyers call. Heavier checks count for more: a missing quote form costs more than a missing photo label.",
  },
  {
    q: "Why is my score lower than I expected?",
    a: "Most often because of where we search from. Google favors the shop closest to the person searching, so a search from your own door flatters you. The grader searches from two spots about five miles from your shop, one on each side, and counts the lower result. That is closer to what a buyer across town sees.",
  },
  {
    q: "What is a good score?",
    a: "When we ran it on nine independent sign shops in December 2026, the scores ran from 32 to 88 and the middle score was 53. A shop in the top three for most of the eight searches, with a full listing and a quote form on its website, scores in the 80s.",
  },
  {
    q: "Does it check ChatGPT?",
    a: "Yes. The grader asks ChatGPT three questions a buyer in your city might ask, such as which sign company is best there. The report shows the answers and whether your shop was named. This part is not in the score.",
  },
  {
    q: "Does it work for wrap shops and print shops?",
    a: "Yes, if your shop has a Google listing. Two of the eight searches are vehicle wraps and banner printing. The website checks look for the kinds of signs you name, so a shop that only prints will score lower on those.",
  },
  {
    q: "How many reports can I run?",
    a: "Up to four a day from one internet connection. If you want more shops checked, book a call and we will run them with you.",
  },
];

export function GraderGuide() {
  return (
    <>
      {/* The answer first */}
      <section className="border-y border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">What does the grader check?</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-muted">
            <p>
              The grader gives your sign shop a score out of 100. It looks at where you rank on Google, how your Google
              listing compares with the shops above you, and whether your website helps a buyer find and reach you.
            </p>
            <p>
              You also see the shops that show up before you, with their stars and reviews, and the fixes that would
              move your score the most.
            </p>
          </div>
          <div className="mt-12 grid gap-x-12 lg:grid-cols-3">
            {parts.map((p) => (
              <div key={p.title} className="border-t border-line py-8">
                <p className="display text-6xl sm:text-7xl">{p.n}</p>
                <p className="mt-1 text-muted">points</p>
                <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-lg text-muted">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The eight searches */}
      <section className="border-b border-line bg-panel">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-4xl sm:text-6xl">Which searches does it run?</h2>
            <div className="mt-6 space-y-4 text-lg text-muted">
              <p>
                Eight searches a business owner types when they need a sign. Each one is run from two spots about five
                miles from your shop, one on each side.
              </p>
              <p>
                Google favors the shop nearest the person searching, so a search from your own door makes every shop
                look good. The grader counts the lower of the two results.
              </p>
            </div>
          </div>
          <ol className="grid self-start overflow-hidden rounded-2xl border border-line bg-background sm:grid-cols-2">
            {RANK_SEARCHES.map((s, i) => (
              <li key={s} className="flex items-baseline gap-3 border-b border-line px-5 py-4 text-lg last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
                <span className="w-5 shrink-0 text-sm text-muted">{i + 1}</span>
                <span className="font-medium">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How a rank turns into points */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-4xl text-4xl sm:text-6xl">How does a ranking turn into points?</h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          Each of the eight searches earns credit by where your shop shows up. Buyers call the top three, so that is
          where the credit is.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <thead className="bg-panel text-sm">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Where you show up</th>
                <th scope="col" className="px-5 py-3 font-semibold">Credit for that search</th>
                <th scope="col" className="px-5 py-3 font-semibold">Why</th>
              </tr>
            </thead>
            <tbody>
              {credit.map((r) => (
                <tr key={r.place} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-4 font-semibold">{r.place}</th>
                  <td className="px-5 py-4 text-muted">{r.gets}</td>
                  <td className="px-5 py-4 text-muted">{r.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Listing and website checks */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="display max-w-4xl text-4xl sm:text-6xl">What does it check on your listing and website?</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Each check passes or fails. The report shows what we found, why it matters and how to fix it. Checks that
            cost you more buyers count for more of the score.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Your Google listing</h3>
              <ul className="mt-4 space-y-2.5 text-lg text-muted">
                {listing.map((l) => (
                  <li key={l} className="flex items-start gap-3">
                    <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-background p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Your website</h3>
              <div className="mt-4 space-y-6">
                {website.map((g) => (
                  <div key={g.title}>
                    <p className="font-medium">{g.title}</p>
                    <ul className="mt-2 space-y-2 text-lg text-muted">
                      {g.items.map((l) => (
                        <li key={l} className="flex items-start gap-3">
                          <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ChatGPT */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="display text-4xl sm:text-6xl">Will ChatGPT name your sign shop?</h2>
          <div className="space-y-4 self-center text-lg text-white/80">
            <p>
              More buyers now ask ChatGPT who to call. The grader asks it three questions a buyer in your city might
              ask, such as which sign company is best there and who to call for a storefront sign.
            </p>
            <p>
              The report shows each answer, the shops ChatGPT named, and whether yours was one of them. This part is
              not in the score.
            </p>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <h2 className="display text-4xl sm:text-6xl">Questions about the grader</h2>
        <div className="mt-10">
          <FaqList items={graderFaq} />
        </div>
        <p className="mt-10 text-center">
          <a href="#grader-q" className="btn-primary text-lg">
            Grade my sign shop
          </a>
        </p>
      </section>
    </>
  );
}
