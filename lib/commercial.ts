// The commercial services offer (Rameel's PRD of 2026-12-26, then his notes the same day): we bring
// commercial service companies more revenue through buying signals, paid ads, SEO and AI search.
// The website is included, not the headline: he does not want to be compared with website builders.
// Any commercial service company, no single trade. No "pilot" wording. Say "sales rep", not "estimator".
//
// Never promise search rankings, AI recommendations, exclusive leads, revenue or closed jobs.
// The 45-day guarantee is not carried into new sales. Existing clients keep their own terms.
// /preview still shows the 2026-12-20 offer from lib/b2b.ts.

export const SUBHEAD =
  "We find businesses that need your service now, get you found on Google and ChatGPT, and run your ads. Then we follow up and pass the replies to your sales rep.";
export const PRICING_INTRO =
  "Every plan includes your website. Each step up adds another way to bring in work.";
export const PREVIEW_HREF = "/free-preview";

export type Tier = {
  name: string;
  price: string;
  blurb: string;
  lead: string | null;
  items: { t: string; d: string }[];
  tag: string | null;
  featured: boolean;
  cta: { href: string; label: string };
};

const preview = { href: PREVIEW_HREF, label: "Get my free preview" };
const call = { href: "/apply", label: "Book a call" };

export const tiers: Tier[] = [
  {
    name: "Launch",
    price: "$79",
    blurb: "The base: your website and search setup.",
    lead: null,
    items: [
      { t: "Look established", d: "a five-page website, built for you" },
      { t: "Be easy to find", d: "basic search setup for Google and AI assistants" },
      { t: "Never touch it", d: "hosting, maintenance and one round of edits a month" },
      { t: "Catch every inquiry", d: "quote requests sent to your sales rep" },
    ],
    tag: null,
    featured: false,
    cta: preview,
  },
  {
    name: "Grow",
    price: "$199",
    blurb: "SEO, AI search and buying signals.",
    lead: "Everything in Launch, plus:",
    items: [
      { t: "Show up locally", d: "your Google Business Profile, optimized" },
      { t: "Earn more reviews", d: "review requests to customers you approve" },
      { t: "Answer buyers' questions", d: "2 original articles a month" },
      { t: "Know who needs you", d: "a weekly list of local buying signals" },
    ],
    tag: null,
    featured: false,
    cta: preview,
  },
  {
    name: "Pro",
    price: "$499",
    blurb: "We go after the work for you.",
    lead: "Everything in Grow, plus:",
    items: [
      { t: "Reach the buyer", d: "research and approved emails to up to 100 firms a month" },
      { t: "See who is looking", d: "names of companies that visit your site, where available" },
      { t: "Publish more", d: "4 articles a month instead of 2" },
    ],
    tag: "Recommended",
    featured: true,
    cta: call,
  },
  {
    name: "Scale",
    price: "$999",
    blurb: "Add paid ads and a monthly call.",
    lead: "Everything in Pro, plus:",
    items: [
      { t: "Bring in more buyers", d: "one ad platform, managed in your own account" },
      { t: "Plan the next month", d: "a 30-minute strategy call each month" },
    ],
    tag: null,
    featured: false,
    cta: call,
  },
];

// Every line in every plan, grouped by what the customer gets out of it. "" means not included.
export type TierRow = { f: string; v: [string, string, string, string] };
const all: TierRow["v"] = ["Yes", "Yes", "Yes", "Yes"];
export const tierTable: { group: string; rows: TierRow[] }[] = [
  {
    group: "Get found",
    rows: [
      { f: "Five-page website: home, services, portfolio, about and contact", v: all },
      { f: "Hosting and maintenance", v: all },
      { f: "Edit requests", v: ["1 round a month", "1 round a month", "1 round a month", "1 round a month"] },
      { f: "Basic search setup: page titles, business details, sitemap and service descriptions", v: all },
      { f: "Google Business Profile optimization", v: ["", "Yes", "Yes", "Yes"] },
      { f: "Review requests to customers you approve", v: ["", "Yes", "Yes", "Yes"] },
      { f: "Original articles", v: ["", "2 a month", "4 a month", "4 a month"] },
    ],
  },
  {
    group: "Find buyers",
    rows: [
      { f: "List of local buying signals", v: ["", "Weekly", "Weekly", "Weekly"] },
      { f: "Names of companies that visit your site, where available", v: ["", "", "Yes", "Yes"] },
    ],
  },
  {
    group: "Reach buyers",
    rows: [
      { f: "Quote requests sent to your sales rep", v: all },
      { f: "Research and approved email outreach", v: ["", "", "Up to 100 firms a month", "Up to 100 firms a month"] },
      { f: "Paid ads managed for you (ad spend is separate)", v: ["", "", "", "One platform"] },
    ],
  },
  {
    group: "Support",
    rows: [{ f: "Strategy call", v: ["", "", "", "30 minutes a month"] }],
  },
];

export const terms = [
  "The website preview is free and needs no card. There is no setup fee.",
  "Billing starts after you approve the website and confirm checkout.",
  "Prices are per business and one main service area.",
  "Month to month. Moving down a plan or canceling takes effect at your next renewal.",
  "You keep your domain, photos, content, lead history and ad accounts.",
  "The website design is licensed to you while you subscribe. After 12 paid months you can ask for a copy to host elsewhere.",
  "Ad spend is paid by you, directly to the ad platform.",
  "Nothing is sent in your name until you approve the list and the wording.",
];

// The four ways Leadmill brings in work (Rameel, 2026-12-26). The core of the pitch.
export const ways = [
  {
    verb: "Buying signals",
    t: "Reach businesses when they need you",
    d: "A new office, a permit, a change of manager. We spot the signal, find the right person and email them in your name.",
    plan: "Weekly list on Grow. Outreach on Pro.",
  },
  {
    verb: "Paid ads",
    t: "Get in front of buyers who are not searching yet",
    d: "We build and run your ads, in your own account, aimed at commercial buyers in your area.",
    plan: "Scale",
  },
  {
    verb: "SEO",
    t: "Be there when they search Google",
    d: "Service pages, articles, reviews and your Google Business Profile, kept up month after month.",
    plan: "Setup on every plan. Monthly work from Grow.",
  },
  {
    verb: "AI search",
    t: "Be there when they ask ChatGPT",
    d: "We write your services, areas and past jobs in a way AI assistants can read and quote.",
    plan: "Setup on every plan. Monthly work from Grow.",
  },
];

// The ten most common commercial service trades, by number of US business locations: BLS QCEW, 2025
// annual averages, private sector. HVAC and plumbing share one code (123,866), landscaping 123,326,
// electrical 100,285, cleaning 83,041, painting 41,350, roofing 32,995, equipment repair 31,960,
// printing 26,168, concrete 24,691. Finish carpentry (32,462) is left out as mostly homes.
export const industries = [
  { t: "HVAC", signal: "A new building or an aging system", next: "A maintenance quote" },
  { t: "Plumbing", signal: "A restaurant or clinic buildout", next: "A site visit" },
  { t: "Landscaping", signal: "A property sale or a change of manager", next: "A maintenance bid" },
  { t: "Electrical", signal: "A tenant improvement permit", next: "A walkthrough" },
  { t: "Commercial cleaning", signal: "An office opening or a move", next: "A walkthrough" },
  { t: "Painting", signal: "A rebrand or a renovation", next: "An estimate" },
  { t: "Roofing", signal: "A storm or a building sale", next: "A roof inspection" },
  { t: "Equipment repair", signal: "A new plant or a second shift", next: "A service agreement" },
  { t: "Commercial printing", signal: "An opening, an event or a rebrand", next: "A print quote" },
  { t: "Concrete", signal: "A site plan or a parking lot permit", next: "A bid" },
];

export const faqItems = [
  {
    q: "What does Leadmill do?",
    a: "We bring commercial service companies more work. We find businesses showing a sign they need your service, run paid ads, and get you found on Google and in AI assistants such as ChatGPT. Then we follow up and pass the replies to your sales rep.",
  },
  {
    q: "Who is it for?",
    a: "Any company that sells a service to other businesses in a set area: HVAC, plumbing, electrical, landscaping, cleaning, painting, roofing, equipment repair, printing, concrete and more.",
  },
  {
    q: "How much does it cost?",
    a: "Launch is $79 a month, Grow is $199, Pro is $499 and Scale is $999. Each plan includes everything in the one before it. There is no setup fee. Ad spend on Scale is separate.",
  },
  {
    q: "How does the free preview work?",
    a: "Tell us your company name, website and service area. We draft a private homepage for your company and send you the link. You can ask for corrections. You need no card, and nothing is published until you approve it and pay.",
  },
  {
    q: "What is a buying signal?",
    a: "It is a sign that a business may need your service soon: a new lease, a building permit, an opening, a property sale or a change of manager. We look for the ones that fit your trade and your area.",
  },
  {
    q: "Where do the signals come from?",
    a: "Public and licensed sources such as permits, planning records, opening announcements and leasing news. Each one shows its source and date. We check that we can cover your area before you pay for it.",
  },
  {
    q: "Are the signals exclusive to me?",
    a: "No. The same public signal can be useful to more than one company, so we do not promise exclusivity. Your notes, replies and quotes are never shared with another customer.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. We do not promise search rankings, a number of leads or closed jobs. We show you what was done and what came in, and you can cancel at your next renewal.",
  },
  {
    q: "Who owns the website?",
    a: "You keep your domain, photos, content and lead history. The website design is licensed to you while you subscribe. After 12 paid months you can ask for a copy to host elsewhere. The contact form and anything else that runs on our systems stops working in that copy.",
  },
  {
    q: "Does anything go out without my approval?",
    a: "No. You approve the website before it is published. On Pro and Scale you also approve the list of firms and the emails before anything is sent.",
  },
  {
    q: "Do you call my prospects?",
    a: "No. We write to them by email and pass replies to your sales rep. Pricing and closing stay with you.",
  },
  {
    q: "Can I switch plans?",
    a: "Yes. When you move up, we show you the charge for the rest of the month and ask you to confirm it. Moving down or canceling takes effect at your next renewal.",
  },
  {
    q: "I am already a client. Does this change my plan?",
    a: "No. Your current price, ownership rights and guarantee stay as agreed.",
  },
];

export const pickFaq = (questions: string[]) =>
  questions.map((q) => {
    const item = faqItems.find((f) => f.q === q);
    if (!item) throw new Error(`FAQ question not found in lib/commercial.ts: ${q}`);
    return item;
  });
