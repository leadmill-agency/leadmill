// The B2B services offer (Rameel, 2026-12-20): positioning, the three plans, the feature table,
// the guarantee and the FAQ. Used by the homepage, /pricing, /apply, /how-it-works, /who-its-for
// and /about. The sign-shop offer stays in lib/offer.ts and feeds only the sign-shop pages.
//
// Decided by Rameel: prices ($1,200, $1,500, $3,000), "first qualified conversation" guarantee,
// a 20-client list, every feature kept plus the five marked "new" in the decision log.
// NOT yet confirmed by him: GUARANTEE_DAYS and every monthly quantity below. Change them here.
// Wording rules from the 12/20 Reddit study: say "clients" and "conversations", not "leads";
// no "done for you", no "AI business development team", no "stop relying on referrals".

export const GUARANTEE_DAYS = 45;
export const CLIENT_LIMIT = 20;
export const FROM_PRICE = "$1,200";

// Rameel, 2026-12-22: clearer on first read than "The website that follows up."
export const HEADLINE = "The website that finds you clients.";
// Rameel's wording, 2026-12-20.
export const SUBHEAD =
  "We drive traffic to your site, figure out which firms came to look, and we contact them until they book a call. More clients from the people already interested in you.";
export const ONE_LINE =
  "Leadmill is the marketing and business development department for B2B service firms, for a flat monthly fee.";
export const GUARANTEE_SHORT = `Your first qualified conversation within ${GUARANTEE_DAYS} days of launch, or we work free until you get it.`;
export const QUALIFIED_DEFINITION =
  "A qualified conversation is a reply or a meeting with a decision maker at a firm on the list you approved.";
export const CAPACITY_LINE = `I work with ${CLIENT_LIMIT} firms at a time. When one leaves, one place opens.`;

// How it works in three steps, each one verb (Rameel, 2026-12-20: emphasise how we do it).
// "behind" lists what does the work in that step. Shown on the homepage and the booking page.
export const parts = [
  {
    verb: "Bring them in",
    t: "The right firms find your site",
    d: "Firms reach your website three ways: search, our outreach and ads. Which ones you get depends on your plan.",
    behind: ["New website", "SEO and AI search", "Comparison pages", "LinkedIn posts", "Ads"],
  },
  {
    verb: "See who came",
    t: "You get the company names, the same day",
    d: "Your site names the companies that visit. When a firm you want comes to look, you get an alert that day.",
    behind: ["Visitor names", "Same-day alerts", "Weekly feed"],
  },
  {
    verb: "Follow up",
    t: "We write to them until they book a call",
    d: "We find the right person at that company and email them in your name, with a relevant case study and a link to your calendar.",
    behind: ["Emails in your name", "Booking link", "Case studies", "Replies passed to you"],
  },
];

// Three sources of traffic, one per plan. Each plan adds a source to the one before it.
export const trafficLevels = [
  {
    source: "Search",
    d: "We build your website to rank on Google and be named by ChatGPT.",
    plan: "Foundation",
    price: "$1,200",
  },
  {
    source: "Outreach",
    d: "We find firms showing a buying signal, such as a new hire, a funding round or a new office, and email them to bring them to book a call on your site.",
    plan: "Growth",
    price: "$1,500",
  },
  {
    source: "Paid ads",
    d: "We run ads on LinkedIn, Google and Meta. You pay the ad spend.",
    plan: "Scale",
    price: "$3,000",
  },
];

// The three plans as cards. The full line-by-line split is planTable below.
export const plans = [
  {
    name: "Foundation",
    price: "$1,200",
    blurb: "Traffic from search.",
    lead: null as string | null,
    note: "Billed monthly",
    items: [
      "A new website, live in 14 days",
      "Up to 8 service and industry pages, each written to rank for one search",
      "Technical SEO: page speed, structured data, sitemap and Google Business Profile",
      "2 articles a month, written to rank on Google and be quoted by ChatGPT",
      "A monthly check of who ChatGPT names for your service",
      "Names of the companies that visit your site, with a same-day alert",
      "Follow-up emails in your name, with a link to book a call",
      "A separate sending domain and mailboxes, set up and kept healthy",
      "An enquiry form with an instant reply, and a booking link on your calendar",
      "Review requests to your past clients",
      "1 case study at launch, from your past work",
      "A feed of the work done, and a monthly summary",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "$1,500",
    blurb: "Plus outreach to firms showing intent.",
    lead: "Everything in Foundation, plus:",
    note: "Billed monthly",
    items: [
      "Your outbound email, set up and run for you",
      "A list of up to 200 firms a month showing a buying signal, with the right person at each",
      "Emails written in your name, each with a matching case study and 2 follow-ups",
      "Replies sorted, and interested ones passed to you the same day",
      "A landing page for each campaign",
      "1 comparison or “best for” page a month",
      "1 case study a month from your past work",
      "8 company LinkedIn posts a month",
      "A pipeline tracker, or a connection to your CRM",
      "A weekly summary",
    ],
    featured: true,
  },
  {
    name: "Scale",
    price: "$3,000",
    blurb: "Plus paid ads.",
    lead: "Everything in Growth, plus:",
    note: "Ad spend is separate",
    items: [
      "Ads on LinkedIn, Google and Meta, built and managed",
      "Emails to up to 500 firms a month, several people at each, with 3 follow-ups",
      "A private page for each of your top 10 target firms a month",
      "A one-page brief on the firm before each meeting",
      "Up to 15 service and industry pages at launch",
      "4 articles, 2 comparison pages and 2 case studies a month",
      "12 company LinkedIn posts and 8 for your own LinkedIn a month",
      "A monthly newsletter to past clients and referral partners",
      "A 30-minute review call each month",
    ],
    featured: false,
  },
];

// Every feature in every plan. "" means not included; "Yes" means included with no count.
export type PlanRow = { f: string; a: string; b: string; c: string };
export const planTable: { group: string; rows: PlanRow[] }[] = [
  {
    group: "Build proof",
    rows: [
      { f: "Case studies written from your past client work", a: "1 at launch", b: "1 a month", c: "2 a month" },
      { f: "Review requests to past clients", a: "Yes", b: "Yes", c: "Yes" },
    ],
  },
  {
    group: "Get found",
    rows: [
      { f: "New website, live in 14 days", a: "Yes", b: "Yes", c: "Yes" },
      { f: "Technical SEO: page speed, structured data and sitemap", a: "Yes", b: "Yes", c: "Yes" },
      { f: "Service and industry pages at launch", a: "Up to 8", b: "Up to 8", c: "Up to 15" },
      { f: "Articles for search and AI search", a: "2 a month", b: "2 a month", c: "4 a month" },
      { f: "Comparison and “best for” pages", a: "", b: "1 a month", c: "2 a month" },
      { f: "AI search check: who ChatGPT names for your service", a: "Monthly", b: "Monthly", c: "Monthly" },
      { f: "Google Business Profile kept up to date", a: "Yes", b: "Yes", c: "Yes" },
      { f: "Company LinkedIn posts", a: "", b: "8 a month", c: "12 a month" },
      { f: "Posts for your own LinkedIn", a: "", b: "", c: "8 a month" },
    ],
  },
  {
    group: "Reach the right firms",
    rows: [
      { f: "A list of firms showing a buying signal", a: "", b: "Up to 200 a month", c: "Up to 500 a month" },
      { f: "Emails in your name, each with a matching case study", a: "", b: "With 2 follow-ups", c: "With 3 follow-ups" },
      { f: "Emails to several people at one firm", a: "", b: "", c: "Yes" },
      { f: "A separate sending domain and mailboxes, set up and kept healthy", a: "Yes", b: "Yes", c: "Yes" },
      { f: "A landing page for each campaign", a: "", b: "1 a month", c: "1 per industry" },
      { f: "A private page for one named firm", a: "", b: "", c: "Top 10 firms a month" },
      { f: "Newsletter to past clients and referral partners", a: "", b: "", c: "Monthly" },
      { f: "Ads on LinkedIn, Google and Meta (ad spend separate)", a: "", b: "", c: "Yes" },
    ],
  },
  {
    group: "See who visits",
    rows: [
      { f: "Names of the companies that visit your site", a: "Yes", b: "Yes", c: "Yes" },
      { f: "A same-day alert when a target firm visits", a: "Yes", b: "Yes", c: "Yes" },
      { f: "Follow-up emails to visiting firms, with a link to book a call", a: "Yes", b: "Yes", c: "Yes" },
    ],
  },
  {
    group: "Turn interest into meetings",
    rows: [
      { f: "Enquiry form with an instant email reply", a: "Yes", b: "Yes", c: "Yes" },
      { f: "A booking link on your calendar", a: "Yes", b: "Yes", c: "Yes" },
      { f: "Replies sorted, and interested ones passed to you the same day", a: "Yes", b: "Yes", c: "Yes" },
      { f: "A one-page brief on the firm before each meeting", a: "", b: "", c: "Yes" },
      { f: "A pipeline tracker, or a connection to your CRM", a: "", b: "Yes", c: "Yes" },
    ],
  },
  {
    group: "Report",
    rows: [
      { f: "A feed of the work done", a: "Yes", b: "Yes", c: "Yes" },
      { f: "Summary email", a: "Monthly", b: "Weekly", c: "Weekly" },
      { f: "Review with Leadmill", a: "By email", b: "By email", c: "30-minute call a month" },
    ],
  },
  {
    group: "Terms",
    rows: [
      { f: `First qualified conversation within ${GUARANTEE_DAYS} days of launch, or we work free until you get it`, a: "", b: "Yes", c: "Yes" },
      { f: "Month to month, cancel by email", a: "Yes", b: "Yes", c: "Yes" },
      { f: "You own the website", a: "Yes", b: "Yes", c: "Yes" },
    ],
  },
];

// What each part typically costs when a firm buys it from a separate agency. Each figure is the
// LOW end of a published range, read 2026-12-22 (sources in strategy/DECISION_LOG.md, that date).
// The ranges come from agencies' own published price guides and surveys, not audited data.
// "once" is a one-time fee. A row with no price is a part most agencies do not sell.
export const agencyStack = [
  { part: "A new website", what: "Designed, written and built", monthly: 0, once: 5000, plan: "Foundation" },
  { part: "SEO", what: "Technical SEO, pages and articles that rank on Google", monthly: 2500, once: 0, plan: "Foundation" },
  { part: "AI search", what: "Getting named by ChatGPT and Google's AI answers", monthly: 2000, once: 0, plan: "Foundation" },
  { part: "Visitor names and follow-up", what: "Which firms came to your site, and an email to each", monthly: 0, once: 0, plan: "Foundation" },
  { part: "Outbound email", what: "Sending domain and mailboxes, a list built on buying signals, the emails and the replies", monthly: 2500, once: 1500, plan: "Growth" },
  { part: "Paid ad management", what: "LinkedIn, Google and Meta. Ad spend is separate", monthly: 1500, once: 0, plan: "Scale" },
];
const usd = (n: number) => "$" + n.toLocaleString("en-US");
const upTo = (planNames: string[]) => {
  const rows = agencyStack.filter((r) => planNames.includes(r.plan));
  return {
    monthly: usd(rows.reduce((t, r) => t + r.monthly, 0)),
    once: usd(rows.reduce((t, r) => t + r.once, 0)),
  };
};
export const stackTotals = [
  { plan: "Foundation", price: "$1,200", ...upTo(["Foundation"]) },
  { plan: "Growth", price: "$1,500", ...upTo(["Foundation", "Growth"]) },
  { plan: "Scale", price: "$3,000", ...upTo(["Foundation", "Growth", "Scale"]) },
];
export const stackPrice = (r: { monthly: number; once: number }) =>
  r.monthly ? usd(r.monthly) + " a month" : r.once ? usd(r.once) + " once" : "";
export const stackExtra = (r: { monthly: number; once: number }) =>
  r.monthly && r.once ? "plus " + usd(r.once) + " setup" : "";

// The terms that apply to every plan, in one place.
export const planTerms = [
  "A flat monthly fee. No setup fee, no hourly billing and no share of the work you win.",
  "Month to month, with no contract. To cancel, send an email.",
  "You own the website, your domain and every account we set up for you.",
  "Nothing goes out in your name until you have approved it.",
  `On Growth and Scale: your first qualified conversation within ${GUARANTEE_DAYS} days of launch, or we work free until you get it.`,
  "On Scale you pay LinkedIn, Google and Meta directly for your ads. You set the budget.",
];

// What you approve each week: the whole of the client's part.
export const yourPart = [
  { t: "One approval a week", d: "The list of firms and the emails for the week. Nothing is sent before you say yes." },
  { t: "One hour a month", d: "A short interview about a finished client job, so we can write the case study." },
  { t: "The meetings", d: "We pass you the conversation. Winning the client stays with you." },
];

// An example week of the feed, shown beside the hero. Labelled as an example wherever it appears.
export const exampleFeed = [
  { day: "Mon", t: "6 companies visited your site", d: "Two are on your target list. You were alerted the same day." },
  { day: "Tue", t: "Follow-up sent to both", d: "In your name, with the case study closest to each firm." },
  { day: "Wed", t: "Call booked", d: "A finance director picked Thursday at 2pm on your calendar." },
  { day: "Thu", t: "Search page published", d: "“Best fractional CFO for logistics companies”." },
  { day: "Fri", t: "38 firms added to your list", d: "Each one opened a new office or posted a finance role this month." },
];

export const faqItems = [
  {
    q: "What does Leadmill do?",
    a: "Leadmill is the marketing and business development department for B2B service firms. We drive traffic to your website, figure out which firms came to look, and write to them until they book a call. You approve everything before it goes out.",
  },
  {
    q: "Who is it for?",
    a: "Firms that sell a service to other businesses: accounting and fractional CFO firms, managed IT providers, recruiting and staffing firms, security and compliance consultants, HR consultants and other consultancies. It fits best when you have grown on referrals and want more clients than referrals bring.",
  },
  {
    q: "How much does it cost?",
    a: "Foundation is $1,200 a month, Growth is $1,500 a month and Scale is $3,000 a month. Each plan includes everything in the one before it. There is no setup fee and no contract. On Scale you also pay LinkedIn, Google and Meta directly for your ads.",
  },
  {
    q: "Does this replace my referrals?",
    a: "No. Referrals stay your best source of clients. This adds a second source beside them, so new work does not depend on who happens to mention you this month.",
  },
  {
    q: "How does the guarantee work?",
    a: `On Growth and Scale, you get your first qualified conversation within ${GUARANTEE_DAYS} days of launch, or we keep working at no fee until you do. Launch is the day your website is live and you have approved your first list and emails. Foundation follows up only with firms that visit your site, so the guarantee does not apply to it.`,
  },
  {
    q: "What counts as a qualified conversation?",
    a: "A reply or a meeting with a decision maker at a firm on the list you approved. We agree that definition in writing before we start, so there is no argument later about what counts.",
  },
  {
    q: "Is there a contract?",
    a: "No. It is month to month. To cancel, send an email.",
  },
  {
    q: "Who owns the website?",
    a: "You do, from the first day. We host it as part of the plan and hand it over if you cancel. Your domain, your LinkedIn page, your ad accounts and your contact lists are yours too.",
  },
  {
    q: "What do I have to do?",
    a: "Three things. Approve the week's list and emails, which takes a few minutes. Give us about an hour a month to talk through a finished client job, so we can write the case study. And take the meetings.",
  },
  {
    q: "Does anything go out without my approval?",
    a: "No. Every case study, page, post and email is yours to approve first. The emails go out in your name, so you see each one before it is sent.",
  },
  {
    q: "Do you call my prospects?",
    a: "No. We do not make phone calls for clients. We write to firms by email, publish on your website and LinkedIn, and pass interested replies to you the same day.",
  },
  {
    q: "How do you know which firms to contact?",
    a: "We look for firms that fit your past clients and show a sign that they need you now: a new office, a new role posted, a funding round, a change of leadership or new rules in their industry. Each firm gets the case study closest to its own situation.",
  },
  {
    q: "How do you know which firms visit my site?",
    a: "A tool on your website matches visits to company names. It names the company, not the person. We add a line to your privacy policy that says so. When a firm on your list visits, you hear the same day.",
  },
  {
    q: "Do you use AI?",
    a: "Yes, for research and first drafts. A person checks every piece, and you approve it before it goes out. Nobody receives a message from a bot.",
  },
  {
    q: "How fast does it start?",
    a: "Your website is live within 14 days. Follow-up to visiting firms starts as soon as you approve the wording. On Growth and Scale, the first case study is written in the first month and the first emails to new firms go out once you approve the list.",
  },
  {
    q: "How many firms do you work with?",
    a: `${CLIENT_LIMIT} at a time. Leadmill is run by one person, and your account is not handed to outside contractors. When one firm leaves, one place opens.`,
  },
  {
    q: "Can I switch plans?",
    a: "Yes, any time. Move up when you want more reach, or down to Foundation to keep the website, the visitor names and the follow-up running.",
  },
];

export const pickFaq = (questions: string[]) =>
  questions.map((q) => {
    const item = faqItems.find((f) => f.q === q);
    if (!item) throw new Error(`FAQ question not found in lib/b2b.ts: ${q}`);
    return item;
  });
