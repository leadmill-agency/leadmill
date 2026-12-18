// The offer, its proof figures and the FAQ, shared by the homepage and the booking page (/apply).
// Change a figure here and both pages change. Sources for every figure: 16_CASE_STUDIES.md.

export const faqItems = [
  {
    q: "What does Leadmill do?",
    a: "Marketing for sign shops, done for you. Core is a website that turns visitors into quote requests, SEO, ChatGPT and AI search, and a CRM and project tracker. Growth adds Facebook, Instagram and Google ads. You don't log in to anything or manage a campaign.",
  },
  {
    q: "How much does it cost?",
    a: "Core is $499 a month, or Growth is $950 a month and includes everything in Core. You pay the first month when you start. If you are not happy in the first 30 days, email us and we refund that fee. On Growth you also pay Facebook and Google directly for your ads. There are no setup fees and no hourly billing.",
  },
  {
    q: "Is there a contract?",
    a: "No. It is month to month. Pause or cancel any time.",
  },
  {
    q: "How fast does it start?",
    a: "The website is built in weeks 1 and 2, and you review it before it goes live. SEO and AI search start in week 3. On Growth, ads go live in week 1.",
  },
  {
    q: "Who is it built for?",
    a: "Sign shops: channel letters, monuments, vehicle wraps, banners and print. Your customers can be businesses, homeowners or both. Leadmill started inside a working sign shop.",
  },
  {
    q: "What do I have to do?",
    a: "Answer the leads, quote and sell the job, and send us photos and videos of finished signs. On Growth, you pay Facebook and Google directly for the ads.",
  },
  {
    q: "Who owns the leads and the accounts?",
    a: "You do. The ads run in your own ad account, and every lead goes to you and nobody else. Your domain name, Facebook page, ad account and leads are always yours.",
  },
  {
    q: "Who owns the website?",
    a: "It becomes yours once your first 30 days have passed. Until then Leadmill owns the website code and the ads. We host the site as part of the plan, and if you cancel after that we hand it over. If you take the refund, the website stays with us. We can also work alongside the person who already runs your site.",
  },
  {
    q: "What does the CRM and project tracker do?",
    a: "The CRM puts every lead in one list with its status, so none gets lost between the ad and the quote. The project tracker follows each job you win until it is finished. We set both up for you.",
  },
  {
    q: "What results do clients see?",
    a: "A four-person sign and wrap shop sold about $24,000 in jobs from $603 in ads. A window tint company got 40 leads in its first three weeks from about $465 in ads. A Houston sign company sold $74,799 in signs from 90 days of Facebook leads.",
  },
  {
    q: "Do you guarantee closed jobs?",
    a: "No. Anyone who guarantees closed jobs is lying to you. What we guarantee is your money back: if you are not happy in the first 30 days, email us and we refund our fee.",
  },
  {
    q: "How does the money-back guarantee work?",
    a: "You pay the first month and we start the full work. If you are not happy for any reason in the first 30 days, email us and we refund the fee you paid us. Ad spend is paid to Facebook and Google, not to us, so we cannot refund that.",
  },
  {
    q: "How many shops do you work with?",
    a: "Twelve at a time. Leadmill is run by one person who knows the sign business, and your account is not handed to outside contractors. When one shop leaves, one place opens.",
  },
  {
    q: "Do you build signs too?",
    a: "Yes. Any sign shop can order wholesale fabrication: channel letters, halo-lit letters, cabinet signs and monument faces. Each job is quoted on its own, with a 50% deposit and about 4 weeks from the approved proof. You sell the sign under your own name, set the price and install it.",
  },
  {
    q: "Do you take a percentage of my sale?",
    a: "No. The customer, the price and every dollar of the job are yours.",
  },
  {
    q: "I own a franchise location. Can I still work with you?",
    a: "Yes. Franchise sign shop owners use us for local ads, alongside what corporate already provides.",
  },
];

// Sources in 16_CASE_STUDIES.md ("Homepage totals"). $12M is Rameel's figure (11/15). Ad return:
// 7.6x, about 40x and 7x across the three case studies. Leads a year: the three clients run at
// about 130, 46 and 24 a month, a mean of 67 a month (about 800 a year); the middle one is about 550.
export const heroStats = [
  { n: "$12M", l: "in client pipeline" },
  { n: "7x", l: "return on ad spend" },
  { n: "750+", l: "leads sent to our clients" },
];

// The four parts of the plan, each with a label. Shown as the "What you get" panel.
export const whatWeDo = [
  {
    t: "Found on Google and named by ChatGPT",
    d: "A page for every sign you make and every town you serve, so buyers find you when they search.",
    chip: "First page on Google within 3 months",
  },
  {
    t: "A website that turns visitors into sign quotes",
    d: "Your best signs up front, and a quote request in one step: sign type, size, location and photos.",
    chip: "Pages for every sign type and town",
  },
  {
    t: "A CRM and project tracker so no quote gets lost",
    d: "Every lead in one list with its status, and every job tracked from proof to install.",
    chip: "$74,799 in won jobs tracked for one shop",
  },
  {
    t: "Ads that bring sign leads every week (Growth)",
    d: "Facebook, Instagram and Google ads made from your own signs, in your own ad accounts.",
    chip: "Average 42 leads in month one",
  },
];

// One card per case study, Owner.com style: photo, one big number, who it is.
export const ownerCards = [
  {
    photo: "/cases/class1-sign.jpg",
    alt: "Monument sign made by Class 1 Graphics",
    n: "$24,000",
    l: "in jobs from $603 in ads",
    who: "Brendan Moyer",
    role: "Owner of Class 1 Graphics",
  },
  {
    photo: "/cases/dk-install.jpg",
    alt: "DK Tint Solutions installers applying window film",
    n: "40 leads",
    l: "in his first three weeks",
    who: "Danial",
    role: "Owner of DK Tint Solutions, window tint",
  },
  {
    photo: "/work/elite.jpg",
    alt: "Exterior sign made by Houston Sign Crafters",
    n: "$74,799",
    l: "in jobs from 90 days of leads",
    who: "Kashir",
    role: "Houston Sign Crafters",
  },
];

// The two plans. Shown on the homepage, /pricing and the trade pages.
export const plans = [
  {
    name: "Core",
    price: "$499",
    blurb: "Get found and turn more visitors into sign quotes.",
    spend: null as string | null,
    lead: null as string | null,
    items: [
      "A rebuilt website that turns visitors into quote requests",
      "Hosting and small edits every month",
      "SEO: a page for every sign type and town you serve",
      "ChatGPT and AI search",
      "Google Business Profile kept up to date",
      "A CRM and project tracker, set up for you",
      "An instant reply to every new lead by text and email, with a link to book a call",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "$950",
    blurb: "Core, plus ads that bring sign leads every week.",
    spend: "Plus your ad spend, at least $25 a day, paid to Facebook and Google",
    lead: "Everything in Core, plus:",
    items: [
      "Facebook and Instagram ads, built from your own signs",
      "Google Ads for people searching for a sign company",
      "New ad videos as your work changes",
      "Every lead sent to you and nobody else",
    ],
    featured: true,
  },
];

export const planFacts = [
  { t: "Month to month", d: "No contract. Pause ads or cancel any time." },
  { t: "Switch any time", d: "Busy season? Drop to Core and keep the website and SEO running." },
];

// The terms that apply to both plans, in one place (rules of 2026-11-25 and 2026-11-27; money-back
// guarantee in place of the free trial, Rameel 2026-12-17).
export const planTerms = [
  "You pay the first month when you start, and the full work starts that day.",
  "30-day money-back guarantee: if you are not happy in the first 30 days, email us and we refund our fee.",
  "There is no setup fee, no hourly billing and no percentage of your jobs.",
  "It is month to month, with no contract. Pause or cancel any time.",
  "The website becomes yours once your first 30 days have passed.",
  "On Growth you pay Facebook and Google directly for your ads, at least $25 a day.",
];

// The offer's name, guarantee and limit (Rameel, 2026-12-17).
export const OFFER_NAME = "The 30-Day Sign Lead Kickstart";
export const GUARANTEE = "30-day money-back guarantee";
export const CAPACITY_LINE = "I work with 12 shops at a time. When one leaves, one place opens.";

// The offer stack: each part and what it typically costs bought on its own. Prices are the low or
// middle of published ranges, read 2026-12-17. Sources: strategy/DECISION_LOG.md, 2026-12-17 row.
// Website: Sell More Signage's published price. SEO: GoodFirms 2026 survey (US local SEO about
// $1,557 a month). Google listing: typical $100 to $500. CRM: GoHighLevel $97 plus usage.
// Ads: flat fees of $650 to $975 at two named agencies. Videos: $150 to $500 each for creator-made ads.
export const offerStack = [
  { part: "A website that turns visitors into sign quotes", solves: "Visitors leave without asking for a quote", alone: "$199 a month", once: "$1,999 setup", plan: "Core" },
  { part: "SEO and AI search", solves: "Buyers search and find another shop", alone: "$1,500 a month", once: "", plan: "Core" },
  { part: "Google Business Profile, kept up to date", solves: "Your listing sits below three other shops", alone: "$300 a month", once: "", plan: "Core" },
  { part: "CRM, project tracker and instant lead reply", solves: "Leads go cold before anyone calls them", alone: "$150 a month", once: "", plan: "Core" },
  { part: "Facebook, Instagram and Google ads, run for you", solves: "Referrals come some months and not others", alone: "$750 a month", once: "", plan: "Growth" },
  { part: "Three ad videos to start, made from your own signs", solves: "Ads need new videos to keep working", alone: "", once: "$900", plan: "Growth" },
];
export const stackTotals = {
  core: { alone: "$2,149 a month", once: "$1,999 to set up", price: "$499 a month", setup: "No setup fee" },
  growth: { alone: "$2,899 a month", once: "$2,899 to set up", price: "$950 a month", setup: "No setup fee" },
};
