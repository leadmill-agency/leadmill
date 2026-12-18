// Copy for the trade page (/sign-shop-marketing). The window tint page stays parked.
// Figures come from lib/cases.ts and lib/offer.ts (sources: 16_CASE_STUDIES.md). No new claims.

import { faqItems } from "@/lib/offer";

export type TradeConfig = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  answer: string[];
  takeaways: string[];
  proofHeading: string;
  proofIntro: string;
  caseSlugs: string[];
  doHeading: string;
  parts: { t: string; d: string }[];
  costHeading: string;
  costNote: string;
  compareHeading: string;
  compareIntro: string;
  compare: { option: string; get: string; pay: string; owns: string; fit: string }[];
  timelineHeading: string;
  timelineNote: string;
  fitHeading: string;
  good: string[];
  poor: string[];
  mistakesHeading: string;
  mistakes: { t: string; d: string }[];
  faqHeading: string;
  faq: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

// Answers that are the same for every trade come from the one FAQ in lib/offer.ts.
const shared = (questions: string[]) =>
  questions.map((q) => {
    const item = faqItems.find((f) => f.q === q);
    if (!item) throw new Error(`FAQ question not found in lib/offer.ts: ${q}`);
    return item;
  });

export const signShops: TradeConfig = {
  path: "/sign-shop-marketing",
  title: "Sign shop marketing: who does it and what it costs",
  description:
    "Leadmill does the marketing for sign and vehicle wrap shops: a rebuilt website, SEO, ChatGPT and AI search, and a CRM, with Facebook, Instagram and Google ads on the Growth plan. From $499 a month, with a 30-day money-back guarantee.",
  eyebrow: "Sign and wrap shops",
  h1: "Marketing for sign shops, done for you",
  answer: [
    "Leadmill does the marketing for sign and vehicle wrap shops. On the Core plan you get a rebuilt website, SEO, ChatGPT and AI search, and a CRM and project tracker. The Growth plan adds Facebook, Instagram and Google ads. We do the work, and you answer the leads.",
    "Core is $499 a month and Growth is $950 a month, each with a 30-day money-back guarantee. On Growth you also pay Facebook and Google directly for your ads, at least $25 a day. There is no setup fee and no contract.",
    "We built it inside a working sign shop in Houston, where 90 days of Facebook leads turned into 11 signed jobs worth $74,799. A four-person sign and wrap shop in Pennsylvania then sold about $24,000 in jobs from $603 in ads. It fits an established shop with a crew and someone who answers leads the same day.",
  ],
  takeaways: [
    "Core, $499 a month: website, SEO, AI search, and a CRM and project tracker.",
    "Growth, $950 a month: Core plus Facebook, Instagram and Google ads.",
    "30-day money-back guarantee. No setup fee and no contract.",
    "Every lead goes to your shop and nobody else.",
  ],
  proofHeading: "What results have sign shops had?",
  proofIntro: "Two sign companies run this system. These are their own numbers.",
  caseSlugs: ["class-1-graphics", "houston-sign-crafters"],
  doHeading: "What does Leadmill do for a sign shop?",
  parts: [
    {
      t: "A website that turns visitors into quote requests",
      d: "We rebuild your site with your best work up front and a quote button on every page. The rebuilt site for the Houston sign company took 42 quote requests in its first month. If you already have a web person, we work with them.",
    },
    {
      t: "SEO for the signs you sell",
      d: "We add a page for each kind of sign you make and each town you serve, plus blog posts and links from other trusted sites. A buyer who searches for channel letters or a monument sign should land on a page about exactly that. We also keep your Google Business Profile up to date.",
    },
    {
      t: "ChatGPT and AI search",
      d: "Buyers now ask ChatGPT and Google's AI which sign company to call. We work on getting your shop named in those answers.",
    },
    {
      t: "A CRM and project tracker",
      d: "Every lead sits in one list with its status, so none gets lost between the first message and the quote. The project tracker follows each job you win until it is finished. We set both up for you.",
    },
    {
      t: "Ads built from your finished signs (Growth)",
      d: "We make Facebook and Instagram ads from photos and videos of your own signs and wraps, and run Google Ads for people searching for a sign company. Everything runs in your own ad accounts, and each lead goes straight to your phone and email. At Class 1 Graphics the vehicle wrap ad did best, at $19.51 a lead.",
    },
  ],
  costHeading: "How much does marketing for a sign shop cost?",
  costNote:
    "For scale: Class 1 Graphics spent $603 on ads in its first month and sold about $24,000 in jobs. One sign job should more than cover a month of the plan.",
  compareHeading: "How does Leadmill compare with other ways a sign shop gets work?",
  compareIntro:
    "Most sign shops grow on referrals and repeat customers. These are the usual ways to add to that, and when each one fits better.",
  compare: [
    {
      option: "Referrals and repeat customers",
      get: "Work from people who already know your shop",
      pay: "Nothing",
      owns: "You",
      fit: "You are as busy as you want to be.",
    },
    {
      option: "Lead-selling websites",
      get: "A customer's details, often sold to several shops at once",
      pay: "A fee for each lead",
      owns: "The lead site",
      fit: "You want a few small jobs quickly and can call first.",
    },
    {
      option: "A general marketing agency",
      get: "Usually one service, such as ads or SEO, for many kinds of business",
      pay: "A monthly retainer, often with a contract",
      owns: "It varies. Ask before you sign.",
      fit: "You have a marketing person to manage the agency.",
    },
    {
      option: "Doing it yourself",
      get: "As much marketing as you have time for",
      pay: "Your own hours, plus ad spend",
      owns: "You",
      fit: "You enjoy it and can give it hours every week.",
    },
    {
      option: "Leadmill",
      get: "Website, SEO, AI search, and a CRM and project tracker, done for you. Ads on Growth.",
      pay: "$499 or $950 a month after 14 free days. Ad spend on Growth.",
      owns: "You. The website becomes yours with your first payment.",
      fit: "You have a crew, room for more work and someone to answer leads.",
    },
  ],
  timelineHeading: "How long does it take to start?",
  timelineNote:
    "On your side it takes a few short steps: access to your domain and Google Business Profile, and photos and videos of finished signs. On Growth, you also give us access to your Facebook page and ad accounts and put your card on them.",
  fitHeading: "Is Leadmill a fit for my sign shop?",
  good: [
    "You have a crew, or subs, who can take on more signs and installs.",
    "Someone answers leads the same day.",
    "Someone can price a sign and follow up until it is signed.",
    "On Growth, you have room for at least $25 a day in ads.",
  ],
  poor: [
    "Your shop makes under about $10,000 a month.",
    "Nobody is free to answer leads.",
    "You want someone else to do the selling.",
    "On Growth, your Facebook ad account is restricted.",
  ],
  mistakesHeading: "What goes wrong with sign shop marketing?",
  mistakes: [
    {
      t: "Slow replies",
      d: "A lead that waits until next week has usually hired someone else. Call or text the same day.",
    },
    {
      t: "One page for every sign you make",
      d: "A buyer who searches for channel letters should land on a page about channel letters. Give each sign type and each town its own page.",
    },
    {
      t: "Ads that don't look like a sign",
      d: "Show finished, lit signs, wide enough to read the letters. A close-up of a router does not tell a business owner what you make.",
    },
    {
      t: "An ad area wider than you will drive",
      d: "Set the area by how far your crew will travel for a job, not by the county line.",
    },
    {
      t: "Judging the work by cost per lead",
      d: "A cheap lead that never answers is worth nothing. Count quotes and signed jobs.",
    },
  ],
  faqHeading: "Questions sign shop owners ask",
  faq: [
    {
      q: "Who does marketing for sign shops?",
      a: "Leadmill does. It is a marketing service built only for sign and vehicle wrap shops, and it started inside a working sign shop in Houston. Other companies also market to sign shops, and we compare them on our comparison page.",
    },
    {
      q: "Do Facebook ads work for sign shops?",
      a: "They have for the two sign companies that run this system. Class 1 Graphics got 24 leads in its first month from $603 in ads and sold about $24,000 in jobs. Houston Sign Crafters turned 90 days of Facebook leads into 11 signed jobs worth $74,799.",
    },
    {
      q: "How much should a sign shop spend on ads?",
      a: "At least $25 a day. You pay Facebook and Google directly from your own ad accounts, and our fee never includes ad spend. On the Core plan there are no ads and no ad spend.",
    },
    {
      q: "Do you sell the same lead to other sign shops?",
      a: "No. The ads run in your own ad account, and every lead goes to you and nobody else.",
    },
    ...shared(["Who owns the website?", "Is there a contract?", "What do I have to do?"]),
  ],
  related: [
    { href: "/pricing", label: "Pricing: both plans and what each includes" },
    { href: "/compare/sign-shop-marketing-companies", label: "Marketing companies for sign shops, compared" },
    { href: "/results/class-1-graphics", label: "Class 1 Graphics: $24,000 in jobs from $603 in ads" },
    { href: "/results/houston-sign-crafters", label: "Houston Sign Crafters: $74,799 from 90 days of leads" },
    { href: "/grader", label: "Free grader: how your shop ranks on Google and in ChatGPT" },
  ],
};
