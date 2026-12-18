// Copy for the comparison pages (/compare/<slug>), added 2026-12-10.
// Rules: say who wrote the page; state only what another company publishes about itself, and link
// to where it says so; say when the other choice is the better one. Leadmill's own figures come
// from lib/offer.ts and lib/cases.ts (sources: 16_CASE_STUDIES.md). No new claims.

import { faqItems } from "@/lib/offer";

export type CompareConfig = {
  slug: string;
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  answer: string[];
  disclosure: string;
  takeaways: string[];
  tableHeading: string;
  tableIntro: string;
  columns: string[];
  rows: { name: string; ours?: boolean; cells: string[] }[];
  tableNote?: string;
  optionsHeading: string;
  options: { name: string; p: string[]; fit: string; source?: { label: string; url: string } }[];
  chooseHeading: string;
  choose: { t: string; d: string }[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

const shared = (questions: string[]) =>
  questions.map((q) => {
    const item = faqItems.find((f) => f.q === q);
    if (!item) throw new Error(`FAQ question not found in lib/offer.ts: ${q}`);
    return item;
  });

const DISCLOSURE =
  "Leadmill wrote this page, and Leadmill is one of the choices on it. What we say about other companies comes from their own websites, checked on December 10, 2026, with a link to each. We have not worked with them. Check their sites for current terms.";

const LEADMILL_FIT = "You have a crew, room for more work and someone who answers leads the same day.";

// Hire a company, hire a person, or do it yourself.
const agencyOrEmployee: CompareConfig = {
  slug: "marketing-company-vs-employee-vs-diy",
  path: "/compare/marketing-company-vs-employee-vs-diy",
  title: "Sign shop marketing: hire a company, hire a person or do it yourself?",
  description:
    "Three ways a sign shop gets its marketing done, compared on cost, what you get and who each one suits: a marketing company, a marketing employee, or the owner doing it.",
  eyebrow: "Comparison",
  h1: "Marketing company, employee or do it yourself?",
  answer: [
    "For most sign shops with a crew, a marketing company is the cheapest way to get a website, SEO and ads done well. A full-time marketing employee costs several times more and still needs tools and direction. Doing it yourself costs nothing but hours, and it works when the owner has those hours every week.",
    "The right answer depends on your size. A shop with one or two people and a full schedule should keep doing it itself. A shop with a crew and room for more work usually gets more from a company. A shop with several locations can justify a person.",
  ],
  disclosure:
    "Leadmill wrote this page, and Leadmill is a marketing company for sign shops, so we have a side. The salary figure comes from the US Bureau of Labor Statistics and is linked below.",
  takeaways: [
    "A marketing company for sign shops: Leadmill is $499 or $950 a month, flat.",
    "A marketing employee: the US median pay is $78,760 a year, before taxes and benefits.",
    "Doing it yourself: free, but it takes hours every week.",
    "Whichever you choose, someone still has to answer leads the same day.",
  ],
  tableHeading: "How do the three options compare?",
  tableIntro:
    "Cost, what you get for it, and who has to manage it. Ad spend is extra in every case and is paid to Facebook and Google.",
  columns: ["Option", "What it costs", "What you get", "Who manages it", "A better fit when"],
  rows: [
    {
      name: "Do it yourself",
      cells: [
        "Your own hours, plus any tools you buy",
        "As much marketing as you have time for",
        "You",
        "You are a one or two person shop, or you enjoy it and can give it hours every week.",
      ],
    },
    {
      name: "A marketing employee",
      cells: [
        "US median pay of $78,760 a year, before payroll taxes and benefits",
        "One person's skills, full time, inside your shop",
        "You manage the person",
        "You have several locations or a steady stream of work for one person.",
      ],
    },
    {
      name: "A general marketing agency",
      cells: [
        "A monthly retainer. Prices are often not published.",
        "Usually one service, such as SEO or ads, for many kinds of business",
        "You manage the agency",
        "You already have someone who can brief and check an agency.",
      ],
    },
    {
      name: "Leadmill",
      ours: true,
      cells: [
        "$499 a month (Core) or $950 a month (Growth), after 14 free days",
        "Website, SEO, AI search, and a CRM and project tracker. Ads on Growth.",
        "We do the work. You answer the leads.",
        LEADMILL_FIT,
      ],
    },
  ],
  tableNote:
    "The salary is the May 2025 median for market research analysts and marketing specialists, from the US Bureau of Labor Statistics. It is a national figure for all industries, not a figure for sign shops.",
  optionsHeading: "What is each option like in practice?",
  options: [
    {
      name: "Doing it yourself",
      p: [
        "You keep every dollar and you know your work better than anyone. Posting finished signs, asking customers for Google reviews and keeping your Google Business Profile current are all things an owner can do well.",
        "The cost is time. A website, a page for every sign type and town, and ads that are checked every week add up to hours that most owners with a crew do not have.",
      ],
      fit: "You are a one or two person shop, or you have the hours and like the work.",
    },
    {
      name: "Hiring a marketing employee",
      p: [
        "An employee is in your shop every day, sees every job and can shoot photos and video as work goes out. That is hard for any outside company to match.",
        "The US median pay for a marketing specialist was $78,760 a year in May 2025, which is about $6,560 a month before payroll taxes and benefits. One person rarely covers web design, SEO, ads and video equally well, so shops often still pay for outside help.",
      ],
      fit: "You have several locations, or enough marketing work to fill one person's week.",
      source: {
        label: "US Bureau of Labor Statistics: market research analysts and marketing specialists",
        url: "https://www.bls.gov/ooh/business-and-financial/market-research-analysts.htm",
      },
    },
    {
      name: "Hiring a general marketing agency",
      p: [
        "A general agency works for many kinds of business. It will usually sell one service, such as SEO or Google Ads, on a monthly retainer.",
        "Ask three things before you sign: who owns the website and the ad accounts if you leave, how long the contract runs, and whether they have worked with a sign shop before.",
      ],
      fit: "You have someone on staff who can brief an agency and check its work.",
    },
    {
      name: "Hiring Leadmill",
      p: [
        "Leadmill works only with sign and vehicle wrap shops, and it started inside a working sign shop in Houston. Core is the website, SEO, ChatGPT and AI search, and a CRM and project tracker. Growth adds Facebook, Instagram and Google ads.",
        "It is $499 or $950 a month, with a 30-day money-back guarantee, no setup fee and no contract. The ads run in your own accounts, and the website becomes yours once your first 30 days have passed.",
      ],
      fit: LEADMILL_FIT,
    },
  ],
  chooseHeading: "How should a sign shop choose?",
  choose: [
    {
      t: "Start with who answers the leads",
      d: "No option works if a lead waits until next week. Settle who calls back, and how fast, before you spend anything.",
    },
    {
      t: "Count your hours honestly",
      d: "If you cannot give marketing a few hours every week, doing it yourself will stall. That is the usual reason shops stop.",
    },
    {
      t: "Compare the monthly cost with one job",
      d: "If one extra sign job a month covers the cost, the question is whether the option can bring that job.",
    },
    {
      t: "Ask who owns what",
      d: "Your domain, website, ad accounts and leads should be yours with any option. Get that in writing.",
    },
  ],
  faqHeading: "Questions about hiring marketing help",
  faq: [
    {
      q: "Is it cheaper for a sign shop to hire a marketing company or an employee?",
      a: "A company is usually cheaper. Leadmill is $499 or $950 a month. The US median pay for a marketing specialist was $78,760 a year in May 2025, before payroll taxes and benefits, according to the Bureau of Labor Statistics.",
    },
    {
      q: "Can a sign shop do its own marketing?",
      a: "Yes, and a one or two person shop usually should. Keep your Google Business Profile current, ask every customer for a review and post finished signs. It stops working when the owner no longer has hours for it every week.",
    },
    {
      q: "When does a sign shop need a marketing employee?",
      a: "When there is enough work to fill one person's week, which usually means several locations. Below that size, a company costs less.",
    },
    ...shared(["Who owns the website?", "Is there a contract?", "What do I have to do?"]),
  ],
  related: [
    { href: "/compare/sign-shop-marketing-companies", label: "Marketing companies for sign shops, compared" },
    { href: "/pricing", label: "Leadmill pricing" },
    { href: "/sign-shop-marketing", label: "Marketing for sign shops: what we do" },
    { href: "/who-its-for", label: "Who Leadmill is for" },
  ],
};

// Every company we found that markets to sign shops. Facts about the others come from their own
// sites, read 2026-12-10 (copies of the pages were checked against each quote). The Sign Agency
// and SEO Design Chicago are left out: their pages could not be read or no longer exist.
const companies: CompareConfig = {
  slug: "sign-shop-marketing-companies",
  path: "/compare/sign-shop-marketing-companies",
  title: "Marketing companies for sign shops, compared",
  description:
    "Eight companies that do marketing for sign shops, compared on who they serve, what they sell, published prices, contracts and trials. Written by Leadmill, with a link to each company's own site.",
  eyebrow: "Comparison",
  h1: "Marketing companies for sign shops, compared",
  answer: [
    "Eight companies market themselves to sign shops in the US. Three work only with sign companies: Leadmill, Sign Shop Marketing Pros and Marketing For Signs. Sign Company Websites builds websites for sign and print shops. Mark My Words Media, SmartSites, Clicks Geek and Logical Position serve many industries and have a page for sign shops.",
    "Two of the eight publish their prices. Leadmill is $499 or $950 a month after 14 free days. Sign Company Websites builds a site from $1,295, plus $34.95 a month for hosting. The other six ask you to call or request a proposal.",
  ],
  disclosure: DISCLOSURE,
  takeaways: [
    "Sign shops only: Leadmill, Sign Shop Marketing Pros, Marketing For Signs.",
    "Published prices: Leadmill and Sign Company Websites.",
    "Money back in the first 30 days: Leadmill. Marketing For Signs offers free sample leads.",
    "Ask every company who owns the website and the ad accounts if you leave.",
  ],
  tableHeading: "Which companies do marketing for sign shops?",
  tableIntro:
    "What each company says about itself on its own website. \"Not published\" means we read the company's sign shop pages and did not find it.",
  columns: ["Company", "Who it serves", "What it sells", "Published price", "Contract and trial"],
  rows: [
    {
      name: "Leadmill",
      ours: true,
      cells: [
        "Sign and vehicle wrap shops only",
        "Website, SEO, AI search, and a CRM and project tracker. Facebook, Instagram and Google ads on Growth.",
        "$499 a month (Core) or $950 a month (Growth)",
        "No contract. 30-day money-back guarantee.",
      ],
    },
    {
      name: "Sign Shop Marketing Pros",
      cells: [
        "Sign and graphics companies only",
        "SEO, Google Business Profile, Google Ads, Facebook ads, review management, social media and website design",
        "Not published",
        "Not published",
      ],
    },
    {
      name: "Marketing For Signs",
      cells: [
        "Sign companies only",
        "Sign leads sent to your phone, email or CRM. Also SEO, Google Ads and social media.",
        "Not published",
        "No long-term contract. Free sample leads.",
      ],
    },
    {
      name: "Sign Company Websites",
      cells: [
        "Sign and print companies",
        "Template and custom websites with managed hosting. SEO and ads are also offered.",
        "Websites from $1,295, plus $34.95 a month for hosting",
        "No contract. Month to month.",
      ],
    },
    {
      name: "Mark My Words Media",
      cells: [
        "Many industries, sign companies among them",
        "Website, local SEO, Google Business Profile, AI search and lead tracking. Paid ad management as an add-on.",
        "Not published. A flat monthly rate.",
        "A deposit and a term. A 2X ROI guarantee with conditions.",
      ],
    },
    {
      name: "SmartSites",
      cells: [
        "Many industries, with a page for print and sign shops",
        "SEO, Google Ads, social media, web design, email and SMS",
        "Not published",
        "Not published",
      ],
    },
    {
      name: "Clicks Geek",
      cells: [
        "Local service businesses, with a page for sign companies",
        "Google Ads, Local Service Ads, Facebook ads, local SEO and landing pages",
        "Not published",
        "\"No long contracts\". The exact term is not published.",
      ],
    },
    {
      name: "Logical Position",
      cells: [
        "Many industries, with a partner page for Signworld owners",
        "Paid search, SEO and other services",
        "Not published",
        "Not published",
      ],
    },
  ],
  tableNote:
    "Read on December 10, 2026. Companies change their offers, so check each site before you decide. If we have something wrong about your company, email hello@leadmill.co and we will fix it.",
  optionsHeading: "What does each company offer?",
  options: [
    {
      name: "Leadmill",
      p: [
        "Leadmill works only with sign and vehicle wrap shops, and it started inside a working sign shop in Houston. Core is a rebuilt website, SEO, ChatGPT and AI search, and a CRM and project tracker. Growth adds Facebook, Instagram and Google ads.",
        "It is $499 or $950 a month, with a 30-day money-back guarantee, no setup fee and no contract. Two sign companies run this system, and their numbers are on this site.",
      ],
      fit: LEADMILL_FIT,
      source: { label: "Leadmill pricing", url: "/pricing" },
    },
    {
      name: "Sign Shop Marketing Pros",
      p: [
        "Sign Shop Marketing Pros says it deals \"exclusively with sign & graphic companies\". It lists SEO, Google Business Profile, Google Ads, review management, retargeting, social media and website design.",
        "It also says it will not sign one of your competitors in the same city. Prices and contract terms are not on its website.",
      ],
      fit: "You want a sign-only agency with a long list of services, and you are happy to get the price on a call.",
      source: { label: "signshopmarketingpros.com", url: "https://www.signshopmarketingpros.com/" },
    },
    {
      name: "Marketing For Signs",
      p: [
        "Marketing For Signs says it works \"exclusively with sign companies\" and sells sign leads that are \"never shared, never resold\". It also lists SEO, Google Ads and social media marketing.",
        "It says there are no long-term contracts and offers free sample leads. Its prices are not published.",
      ],
      fit: "You want to buy leads without a website or SEO project.",
      source: { label: "marketingforsigns.com", url: "https://marketingforsigns.com/" },
    },
    {
      name: "Sign Company Websites",
      p: [
        "Sign Company Websites builds websites for sign and print companies and says it was built by a former sign company owner. A site starts at $1,295, $1,695 or $1,995 depending on the package, plus $34.95 a month for managed hosting and support.",
        "Billing is month to month with no contract. It also offers SEO and ads, and those prices are not published.",
      ],
      fit: "You are a new or small shop that wants a low-cost website you can edit yourself, without a monthly marketing fee.",
      source: { label: "signcompanywebsites.com", url: "https://signcompanywebsites.com/website-design/" },
    },
    {
      name: "Mark My Words Media",
      p: [
        "Mark My Words Media serves many industries and has a plan for sign companies. It covers a website, local SEO, Google Business Profile and AI search \"for a fixed, flat fee\", with paid ad management as an add-on.",
        "It asks for a deposit, works on a term, and says it takes one provider per trade in each area. It offers a 2X ROI guarantee with conditions on the client. The monthly price is not published.",
      ],
      fit: "You want a guarantee and a protected area, and you are comfortable with a deposit and a term.",
      source: { label: "markmywordsmedia.com", url: "https://markmywordsmedia.com/sign-company-marketing/" },
    },
    {
      name: "SmartSites",
      p: [
        "SmartSites is a large agency with a page for print and sign shops. It lists SEO, Google Ads, social media, web design, and email and SMS, and says \"you own everything we make\".",
        "It says it has served more than 30 print shops. Prices are set by proposal.",
      ],
      fit: "You are a larger print or sign shop and want one big agency for many services.",
      source: { label: "smartsites.com", url: "https://www.smartsites.com/experts/b2b/print-shop-marketing/" },
    },
    {
      name: "Clicks Geek",
      p: [
        "Clicks Geek is a Pennsylvania agency for local service businesses, with a page for sign companies. It lists Google Ads, Local Service Ads, Facebook ads, local SEO and landing pages.",
        "It says \"no long contracts, no hostage accounts\" and that your ad accounts and data stay yours. Its own fee is not published.",
      ],
      fit: "You mainly want Google Ads managed in your own account.",
      source: { label: "clicksgeek.com", url: "https://clicksgeek.com/industries/sign-companies/" },
    },
    {
      name: "Logical Position",
      p: [
        "Logical Position is a large agency in Oregon. Its sign page is a partner page for Signworld owners, who are invited to a free review of their marketing.",
        "The page names paid search and SEO. Prices and terms are not published.",
      ],
      fit: "You own a Signworld location and already spend on Google Ads.",
      source: { label: "lp.agency", url: "https://lp.agency/vendor-partners/signworld" },
    },
  ],
  chooseHeading: "How should a sign shop choose a marketing company?",
  choose: [
    {
      t: "Ask for the price in writing",
      d: "Get the monthly fee, any setup fee or deposit, and the ad spend as three separate numbers before the first call ends.",
    },
    {
      t: "Ask who owns what",
      d: "Your domain, website, ad accounts and leads should stay with you if you leave. Ask each company to say so in writing.",
    },
    {
      t: "Ask how long you are tied in",
      d: "A month-to-month plan lets you leave when it is not working. A term can be fair when it comes with a guarantee, so read the conditions.",
    },
    {
      t: "Ask for a sign shop's numbers",
      d: "Ask for results from a shop like yours: leads, cost per lead and jobs sold. A result from another trade tells you little.",
    },
    {
      t: "Decide who answers the leads",
      d: "Every company on this list sends you leads or visitors. None of them picks up your phone. Settle who calls back, and how fast.",
    },
  ],
  faqHeading: "Questions about choosing a marketing company",
  faq: [
    {
      q: "Who does marketing for sign shops?",
      a: "Leadmill, Sign Shop Marketing Pros and Marketing For Signs work only with sign companies. Sign Company Websites builds websites for sign and print shops. Mark My Words Media, SmartSites, Clicks Geek and Logical Position serve many industries and have a page for sign shops.",
    },
    {
      q: "Which sign shop marketing companies publish their prices?",
      a: "Two of the eight we read on December 10, 2026. Leadmill is $499 a month for Core or $950 a month for Growth, after 14 free days. Sign Company Websites builds a website from $1,295, plus $34.95 a month for hosting. The others give prices on a call or in a proposal.",
    },
    {
      q: "What is the best marketing company for a sign shop?",
      a: "It depends on what you need. For a low-cost website only, look at Sign Company Websites. For Google Ads only, look at an ads agency such as Clicks Geek. For a website, SEO, AI search and ads in one flat plan with no contract, look at Leadmill.",
    },
    {
      q: "Do any of them offer a free trial?",
      a: "None offers a full free trial. Leadmill refunds its fee if you are not happy in the first 30 days. Marketing For Signs offers free sample leads. Mark My Words Media offers a guarantee with conditions.",
    },
    ...shared(["Who owns the website?", "Is there a contract?"]),
  ],
  related: [
    { href: "/compare/leadmill-vs-mark-my-words-media", label: "Leadmill vs Mark My Words Media" },
    { href: "/compare/marketing-company-vs-employee-vs-diy", label: "Marketing company, employee or do it yourself?" },
    { href: "/pricing", label: "Leadmill pricing" },
    { href: "/sign-shop-marketing", label: "Marketing for sign shops: what we do" },
  ],
};

// One named comparison. Every fact about Mark My Words Media is from its own site, read 2026-12-10.
const vsMarkMyWords: CompareConfig = {
  slug: "leadmill-vs-mark-my-words-media",
  path: "/compare/leadmill-vs-mark-my-words-media",
  title: "Leadmill vs Mark My Words Media for sign shops",
  description:
    "How Leadmill and Mark My Words Media compare for a sign shop: who each serves, what you get, price, deposit, contract, guarantee and ads. Written by Leadmill from each company's own published terms.",
  eyebrow: "Comparison",
  h1: "Leadmill vs Mark My Words Media",
  answer: [
    "Both companies build a sign shop a website and work on its Google and AI search results for a flat monthly fee. Leadmill works only with sign and wrap shops, publishes its prices ($499 or $950 a month), has a 30-day money-back guarantee and no contract. Mark My Words Media serves many industries, asks for a deposit, works on a term and offers a 2X ROI guarantee with conditions.",
    "Choose Mark My Words Media if a guarantee and a protected area matter most to you. Choose Leadmill if you want a published price, no contract, and Facebook and Instagram ads in the same plan.",
  ],
  disclosure: DISCLOSURE,
  takeaways: [
    "Leadmill: sign shops only. Mark My Words Media: many industries.",
    "Leadmill publishes its price. Mark My Words Media gives it on a call.",
    "Leadmill: 14 free days, no contract. Mark My Words Media: a deposit and a term.",
    "Mark My Words Media offers a 2X ROI guarantee. Leadmill does not guarantee results.",
  ],
  tableHeading: "How do Leadmill and Mark My Words Media compare?",
  tableIntro:
    "Each company's own published terms, side by side. \"Not published\" means we read its sign company pages and did not find it.",
  columns: ["", "Leadmill", "Mark My Words Media"],
  rows: [
    {
      name: "Who it serves",
      cells: ["Sign and vehicle wrap shops only", "Many industries, including sign companies, printers, law firms and home services"],
    },
    {
      name: "What you get",
      cells: [
        "Website, SEO, AI search, and a CRM and project tracker. Ads on the Growth plan.",
        "Website, local SEO, Google Business Profile, AI search and lead tracking. Paid ad management, CRM and email as add-ons.",
      ],
    },
    { name: "Price", cells: ["$499 a month (Core) or $950 a month (Growth)", "A flat monthly rate. The amount is not published."] },
    {
      name: "To start",
      cells: ["You pay the first month. Money back if you are not happy in the first 30 days. No setup fee.", "A deposit. After it, you pay nothing more until your first lead arrives."],
    },
    { name: "Contract", cells: ["None. Month to month.", "A term, with renewal. The length is not published."] },
    {
      name: "Guarantee",
      cells: ["None. You get 14 free days to judge the work.", "A 2X ROI guarantee: it works free until your return doubles your investment, with conditions."],
    },
    {
      name: "Ads",
      cells: ["Facebook, Instagram and Google ads, in your own accounts, on Growth", "Paid ad management as an add-on"],
    },
    {
      name: "Website ownership",
      cells: ["Yours once your first 30 days have passed", "Its FAQ says the content written for you is yours to keep"],
    },
  ],
  tableNote:
    "Read on December 10, 2026. Check both sites for current terms. If we have something wrong, email hello@leadmill.co and we will fix it.",
  optionsHeading: "What is each company like?",
  options: [
    {
      name: "Mark My Words Media",
      p: [
        "Mark My Words Media says it has worked with more than 1,000 companies over 27 years, across many industries. For sign companies it offers a website, local SEO, Google Business Profile and AI search \"for a fixed, flat fee\", with a dashboard that tracks leads.",
        "You pay a deposit, and then nothing more until your first lead arrives. It says it works with one provider per trade in each area. Its 2X ROI guarantee asks the client to keep up call rates, grade leads, gather reviews and share financial statements.",
      ],
      fit: "You want a guarantee and a protected area, and you are comfortable with a deposit and a term.",
      source: { label: "Mark My Words Media: sign company marketing", url: "https://markmywordsmedia.com/sign-company-marketing/" },
    },
    {
      name: "Leadmill",
      p: [
        "Leadmill works only with sign and vehicle wrap shops, and it started inside a working sign shop in Houston. Core is a rebuilt website, SEO, ChatGPT and AI search, and a CRM and project tracker. Growth adds Facebook, Instagram and Google ads made from your own signs.",
        "It is $499 or $950 a month, with a 30-day money-back guarantee. There is no setup fee, no deposit and no contract. A four-person sign and wrap shop sold about $24,000 in jobs from $603 in ads.",
      ],
      fit: LEADMILL_FIT,
      source: { label: "Leadmill pricing", url: "/pricing" },
    },
  ],
  chooseHeading: "How should a sign shop choose between them?",
  choose: [
    {
      t: "If you want a guarantee",
      d: "Mark My Words Media offers one. Read its conditions, and ask what the term and the monthly rate are before you pay the deposit.",
    },
    {
      t: "If you want to leave when you like",
      d: "Leadmill is month to month. You can pause or cancel by email.",
    },
    {
      t: "If you want Facebook and Instagram ads",
      d: "Leadmill's Growth plan includes them. Ask Mark My Words Media which ad platforms its add-on covers.",
    },
    {
      t: "If you want to see the price first",
      d: "Leadmill's prices are on its website. Mark My Words Media gives its price on a call.",
    },
  ],
  faqHeading: "Questions about Leadmill and Mark My Words Media",
  faq: [
    {
      q: "What is the difference between Leadmill and Mark My Words Media?",
      a: "Leadmill works only with sign and wrap shops, publishes its prices, has a 30-day money-back guarantee and no contract. Mark My Words Media serves many industries, asks for a deposit, works on a term and offers a 2X ROI guarantee with conditions.",
    },
    {
      q: "How much does Mark My Words Media cost?",
      a: "Its website says it charges a flat monthly rate but does not publish the amount. Ask for the monthly rate, the deposit and the term in writing.",
    },
    {
      q: "How much does Leadmill cost?",
      a: "Core is $499 a month, or Growth is $950 a month and includes everything in Core. If you are not happy in the first 30 days, we refund our fee. On Growth you also pay Facebook and Google directly for your ads.",
    },
    ...shared(["Is there a contract?", "Do you guarantee closed jobs?", "Who owns the website?"]),
  ],
  related: [
    { href: "/compare/sign-shop-marketing-companies", label: "Marketing companies for sign shops, compared" },
    { href: "/pricing", label: "Leadmill pricing" },
    { href: "/sign-shop-marketing", label: "Marketing for sign shops: what we do" },
  ],
};

export const comparePages: CompareConfig[] = [companies, vsMarkMyWords, agencyOrEmployee];

export const compareBySlug = (slug: string) => comparePages.find((p) => p.slug === slug);
