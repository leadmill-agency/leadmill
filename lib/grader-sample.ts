// A made-up report for working on the grader's screens without calling Google.
// Used only on a developer's machine (see app/api/grader/report/route.ts). No shop here is real.
import type { Check, Report, Rival, ShopCard, Stage } from "@/lib/grader";

const shop: ShopCard = {
  name: "Main Street Signs",
  address: "1200 Main St, Springfield, OH 45503, USA",
  website: "https://www.mainstreetsigns.example",
  lat: 39.9242,
  lng: -83.8088,
  rating: 4.3,
  reviews: 14,
  phone: "(937) 555-0142",
  photos: 6,
  hasHours: true,
};

const names = [
  "Buckeye Sign Co", "Champion City Signs", "Clark County Graphics", "Northside Sign and Print", "Lagonda Signworks",
  "Mad River Wraps", "Main Street Signs", "Heritage Banner Co", "Route 40 Signs", "Tecumseh Graphics",
  "Limestone Sign Studio", "Snyder Park Printing",
];
const spots: [number, number][] = [
  [0.021, -0.034], [-0.018, 0.027], [0.046, 0.012], [-0.041, -0.022], [0.009, 0.058], [-0.062, 0.041],
  [0, 0], [0.071, -0.049], [-0.027, -0.081], [0.055, 0.079], [-0.083, -0.012], [0.032, -0.097],
];
const stars = [4.9, 4.8, 4.7, 4.6, 4.9, 4.4, 4.3, 4.8, 4.2, 4.5, 5.0, 4.1];
const counts = [212, 98, 77, 64, 41, 133, 14, 22, 9, 31, 6, 18];
const rivals: Rival[] = names.map((name, i) => ({
  name,
  lat: shop.lat + spots[i][0],
  lng: shop.lng + spots[i][1],
  rating: stars[i],
  reviews: counts[i],
  position: i + 1,
  you: i === 6,
}));

const ranks = [
  { search: "sign company", position: 7 },
  { search: "sign shop near me", position: 5 },
  { search: "custom signs", position: 9 },
  { search: "business signs", position: 12 },
  { search: "channel letters", position: null },
  { search: "storefront signs", position: 3 },
  { search: "vehicle wraps", position: null },
  { search: "banner printing", position: 2 },
];

const c = (label: string, pass: boolean | null, detail: string, why: string, fix: string, weight: number, group?: string): Check => ({ label, pass, detail, why, fix, weight, group });
const found = "Can Google tell what you do?";
const reach = "Can a buyer reach you?";
const phone = "Does it work on a phone?";

const listing: Check[] = [
  c("A rating of 4.5 stars or higher", false, "Your rating is 4.3 stars.", "Buyers pick the shop with more stars. Google also looks at your stars when it decides who to show first.", "Ask every happy customer for a review on the day you finish their sign.", 60),
  c("50 or more reviews", false, "You have 14 reviews.", "A shop with many reviews looks busy and trusted. A shop with few looks new.", "Text each customer a link to your review page when the job is done.", 65),
  c("As many reviews as the shops above you", false, "The shops above you have 212, 98 and 77 reviews. You have 14.", "Google says the number of reviews helps decide which shop shows up first.", "Close the gap a few reviews at a time. Ask after every job.", 88),
  c("10 or more photos", false, "You have 6 photos.", "Photos of finished signs show a buyer what you can make before they ever call.", "Add photos of your best signs. Add a new one after each install.", 52),
  c("Your opening hours", true, "Your hours are listed.", "Buyers check that you are open before they call or drive over.", "Add your hours in your Google Business Profile.", 40),
  c("Your phone number", true, "Your phone number is listed.", "Google puts a Call button on your listing. With no number, there is no button.", "Add your phone number in your Google Business Profile.", 74),
  c("A link to your website", true, "Your website is linked.", "Buyers tap through to see your work. With no link, they cannot.", "Add your website address in your Google Business Profile.", 76),
];

const website: Check[] = [
  c("Your page title says you make signs", false, 'Your title is "Home | Main Street".', "The title is the blue line people click in Google. It is the first thing Google reads to learn what your shop does.", 'Put what you make and where in the title. For example: "Custom Signs in Springfield | Your Shop Name".', 80, found),
  c("Your page title names Springfield", false, "Your title does not name Springfield.", "Buyers search for a sign shop in their own city. Google looks for the city name to match you to them.", 'Add "Springfield" to your page title.', 62, found),
  c("A short description for Google to show", false, "Google has to guess what to write under your name.", "This is the grey text under the blue line in Google. A clear one gives buyers a reason to click you.", "Write two sentences that say what you make, where you work, and how to get a quote.", 45, found),
  c("A big headline that says what you do", true, 'Your headline is "Signs that get your business seen".', "A buyer decides in a few seconds if they are in the right place. The headline should tell them.", 'Make the biggest words on your homepage say what you make. For example: "Custom business signs, made and installed".', 55, found),
  c("Your kinds of signs are named on the homepage", false, "We found 3 of 12 common kinds: vehicle wraps, banners, vinyl.", 'Google can only show you for "channel letters" if your website says you make channel letters.', "List every kind of sign you make on your homepage, in plain words.", 58, found),
  c("A page for each kind of sign", false, "We found links to 1 page about a kind of sign or service.", "Google ranks pages, not shops. A page only about vehicle wraps can show up when someone searches for vehicle wraps.", "Make one page for each kind of sign you sell, with photos and a way to ask for a quote.", 72, found),
  c("Your homepage names Springfield", true, "Your homepage names Springfield.", "Naming the places you work helps Google show you to buyers in those places.", "Say on your homepage which cities and towns you serve.", 50, found),
  c("Photos labelled so Google can read them", false, "11 of the 14 pictures on your homepage have no label.", "Google cannot see a photo. It reads a short label on each one to learn what the photo shows.", 'Give each photo a short label that says what it shows. For example: "Lit channel letters on a dental office".', 30, found),
  c("Business details Google and ChatGPT can read", false, "Your site does not label your name, address and services for search engines and AI assistants.", "Google and ChatGPT read a hidden label on your site to learn your name, address, hours and what you sell.", "Ask your web person to add local business details to your homepage. It takes about an hour.", 48, found),
  c("A buyer on a phone can call you in one tap", true, "Your phone number can be tapped to call.", "Most buyers find you on a phone. If calling you takes work, some will call another shop.", "Make your phone number a button that starts a call when it is tapped.", 85, reach),
  c("A quote request form on the homepage", false, "We found no quote form on your homepage.", "Many buyers look at night, when you are closed. A form lets them ask for a quote right then.", "Add a short form to your homepage: the kind of sign, the size, where it goes, and a photo.", 90, reach),
  c("Customer reviews on the homepage", false, "We found no customer reviews on your homepage.", "Buyers trust what other customers say more than what a shop says about itself.", "Put three of your best Google reviews on your homepage.", 42, reach),
  c("Your website is fast on a phone", false, "Your homepage takes about 6.2 seconds to show on a phone. Google scores its speed 38 out of 100.", "Buyers do not wait for a slow page. They go back to Google and tap the next shop.", "Ask your web person to make the photos smaller and remove anything the page does not need.", 75, phone),
  c("Your website fits a phone screen", true, "Your site changes its shape to fit a phone.", "A site made only for a computer is hard to read on a phone, and most buyers are on a phone.", "Ask your web person to make the site fit phones, or rebuild it so it does.", 78, phone),
  c("A padlock next to your web address", true, "Your site is secure. Browsers show a padlock.", 'A "Not secure" warning scares buyers away before they see your work.', "Ask the company that hosts your website to turn on a security certificate. Most do it for free.", 66, phone),
];

const report: Report = {
  shop,
  score: 44,
  parts: { ranking: 19, listing: 13, website: 12 },
  issues: 22,
  ranks,
  above: ["Buckeye Sign Co", "Champion City Signs", "Clark County Graphics"],
  rivals,
  listing,
  website,
  site: {
    url: "https://www.mainstreetsigns.example/",
    title: "Home | Main Street",
    description: "",
    screenshot: null,
    loadSeconds: 6.2,
  },
  ai: {
    engine: "ChatGPT",
    askedOn: "2026-12-01",
    answers: [
      {
        question: "What is the best sign company in Springfield, OH?",
        named: false,
        youAt: null,
        shops: ["Buckeye Sign Co", "Champion City Signs", "Clark County Graphics", "Northside Sign and Print"],
        sources: [
          { url: "https://www.yelp.com/", site: "yelp.com" },
          { url: "https://www.bbb.org/", site: "bbb.org" },
        ],
      },
      {
        question: "Who makes custom business signs in Springfield, OH?",
        named: true,
        youAt: 1,
        shops: ["Buckeye Sign Co", "Main Street Signs", "Lagonda Signworks"],
        sources: [{ url: "https://www.google.com/maps", site: "google.com" }],
      },
      {
        question: "I am opening a store in Springfield, OH. Which local sign shop should I call for a storefront sign?",
        named: false,
        youAt: null,
        shops: ["Champion City Signs", "Buckeye Sign Co", "Mad River Wraps"],
        sources: [
          { url: "https://www.yelp.com/", site: "yelp.com" },
          { url: "https://www.thumbtack.com/", site: "thumbtack.com" },
        ],
      },
    ],
  },
};

/** [milliseconds to wait before sending, the stage]. Roughly the pace of a real run. */
export const sampleStages: [number, Stage][] = [
  [900, { type: "shop", shop, aiQuestions: report.ai!.answers.map((a) => a.question) }],
  [1400, { type: "field", rivals, ranks }],
  [9000, { type: "report", report }],
];
