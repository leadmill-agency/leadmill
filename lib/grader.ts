// The sign-shop grader: Google listing, local search rank and website checks for one shop.
// Server only. Every Google call is logged to the "Grader" tab of the lead sheet with an
// estimated cost, and the grader stops calling Google once the month's estimate reaches the cap.
import crypto from "node:crypto";
import nodemailer from "nodemailer";

// ---------- Costs and limits ----------

// Estimated cost in US dollars per call. Deliberately on the high side of Google's price list
// (playbooks/tools/grid-rank-tracker/README.md), so the cap is reached early, never late.
const COST = {
  search: 0.04, // text search with names and addresses
  details: 0.025, // one place with rating, hours, phone and website
  rankIds: 0.005, // text search, ids only
  rankNames: 0.04, // one text search with names, map positions, ratings and review counts
  ai: 0.05, // one question to the AI with web search: a $0.01 search fee plus what it reads
};
const MONTHLY_CAP = Number(process.env.GRADER_MONTHLY_CAP || 100);
const PER_IP_SEARCHES_A_DAY = 12;
const PER_IP_REPORTS_A_DAY = 4;
// The private grader has no sign-in, so it has a ceiling of its own, across everyone who uses it.
const OWNER_SEARCHES_A_DAY = 100;
const OWNER_REPORTS_A_DAY = 30;

// The searches a buyer types. The first one also shows who is above the shop.
export const RANK_SEARCHES = [
  "sign company",
  "sign shop near me",
  "custom signs",
  "business signs",
  "channel letters",
  "storefront signs",
  "vehicle wraps",
  "banner printing",
];

// ---------- Types ----------

export type Candidate = { id: string; name: string; address: string };
/** One thing we checked. `why` and `fix` are written for an owner, not a web person. */
export type Check = {
  label: string;
  pass: boolean | null;
  detail: string;
  why: string;
  fix: string;
  /** How much it matters, 1 to 100. The report lists the heaviest failures first. */
  weight: number;
  group?: string;
};
export type RankRow = { search: string; position: number | null };
export type ShopCard = {
  name: string;
  address: string;
  website: string | null;
  lat: number;
  lng: number;
  rating: number | null;
  reviews: number;
  phone: string | null;
  photos: number;
  hasHours: boolean;
};
/** A shop in the results for the first search ("sign company"), in Google's order. */
export type Rival = { name: string; lat: number; lng: number; rating: number | null; reviews: number | null; position: number; you: boolean };
/** What Google would show for the shop's homepage, plus a phone picture when Google's speed test gave one. */
export type SitePreview = { url: string; title: string; description: string; screenshot: string | null; loadSeconds: number | null };
/** One buyer question put to the AI, and who it named. */
export type AiAnswer = {
  question: string;
  named: boolean;
  shops: string[];
  /** Where this shop sits in `shops` (0 is first), or null when it is not in the list. */
  youAt: number | null;
  sources: { url: string; site: string }[];
};
export type AiPart = { engine: string; askedOn: string; answers: AiAnswer[] };
export type Report = {
  shop: ShopCard;
  score: number;
  parts: { ranking: number; listing: number; website: number };
  issues: number;
  ranks: RankRow[];
  above: string[];
  rivals: Rival[];
  listing: Check[];
  website: Check[];
  site: SitePreview | null;
  /** Missing when no AI key is set or the AI did not answer in time. Not part of the score. */
  ai: AiPart | null;
};
/** The report is sent in stages so the waiting screen can show real findings as they arrive. */
export type Stage =
  | { type: "shop"; shop: ShopCard; aiQuestions: string[] }
  | { type: "field"; rivals: Rival[]; ranks: RankRow[] }
  | { type: "report"; report: Report; /** The id of the saved copy, when the owner ran it. */ share?: string }
  | { type: "limit" }
  | { type: "error"; error: string };

// ---------- Google Sheets: the usage log and the lead row ----------

const TAB = "Grader";

async function googleAccessToken(): Promise<string | null> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) return null;
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const unsigned =
    b64({ alg: "RS256", typ: "JWT" }) +
    "." +
    b64({
      iss: email,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    });
  const signature = crypto.createSign("RSA-SHA256").update(unsigned).sign(key).toString("base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`Google token exchange failed: ${res.status}`);
  return ((await res.json()) as { access_token: string }).access_token;
}

export async function sheets(path: string, init?: RequestInit) {
  const sheetId = process.env.LEADS_SHEET_ID;
  const token = await googleAccessToken();
  if (!sheetId || !token) throw new Error("lead sheet is not configured");
  // ":batchUpdate" attaches to the sheet id itself; everything else is a path under it.
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}${path.startsWith(":") ? "" : "/"}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error(`Sheets ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

type LogRow = { at: string; kind: "search" | "report"; cost: number; ip: string; rest?: string[] };

async function logUsage(row: LogRow) {
  await sheets(`values/${TAB}!A1:append?valueInputOption=RAW`, {
    method: "POST",
    body: JSON.stringify({ values: [[row.at, row.kind, row.cost, row.ip, ...(row.rest ?? [])]] }),
  });
}

/** Throws a GraderLimit when the month's cap or this visitor's daily limit is reached. */
export class GraderLimit extends Error {}

async function checkLimits(kind: "search" | "report", ip: string, owner = false) {
  const { values = [] } = (await sheets(`values/${TAB}!A2:D5000`)) as { values?: string[][] };
  const now = new Date();
  const month = now.toISOString().slice(0, 7);
  const dayAgo = now.getTime() - 24 * 3600 * 1000;
  let spent = 0;
  let mine = 0;
  for (const [at, k, cost, who] of values) {
    if (at?.startsWith(month)) spent += Number(cost) || 0;
    if (who === ip && k === kind && Date.parse(at) > dayAgo) mine++;
  }
  if (spent >= MONTHLY_CAP) throw new GraderLimit("monthly cap reached");
  // "mine" for the private grader counts every owner run, since they are all logged as "owner".
  if (owner) {
    if (mine >= (kind === "search" ? OWNER_SEARCHES_A_DAY : OWNER_REPORTS_A_DAY)) throw new GraderLimit("owner daily limit reached");
    return;
  }
  if (mine >= (kind === "search" ? PER_IP_SEARCHES_A_DAY : PER_IP_REPORTS_A_DAY)) {
    throw new GraderLimit("daily limit reached");
  }
}

// Same column order as app/api/apply/route.ts and the sheet's first tab. Do not reorder.
const LEAD_COLUMNS = [
  "submittedAt", "fullName", "businessName", "email", "phone", "website", "city", "state",
  "sellsChannelLetters", "adBudget", "revenueRange", "fulfillmentInterest", "page", "utm_medium",
  "utm_content", "booked", "status", "nextTouch", "trialStart", "market", "notes",
] as const;

export type Lead = { fullName: string; phone: string; email: string; utm?: Record<string, string> };

async function saveLead(lead: Lead, report: Report) {
  // A name starting with TEST runs the grader without adding a lead or sending an alert.
  if (/^test\b/i.test(lead.fullName)) return;
  const failed = [...report.listing, ...report.website].filter((c) => c.pass === false).map((c) => c.label);
  const top = report.ranks[0];
  const notes =
    `Grader score ${report.score}/100. "${top.search}": ${top.position ? `#${top.position}` : "not in top 20"}. ` +
    `Failed: ${failed.join("; ") || "nothing"}.` +
    (report.ai ? ` ${report.ai.engine} named them in ${report.ai.answers.filter((x) => x.named).length} of ${report.ai.answers.length} answers.` : "");
  const values: Record<string, string> = {
    submittedAt: new Date().toISOString().slice(0, 10),
    fullName: lead.fullName,
    businessName: report.shop.name,
    email: lead.email,
    phone: lead.phone,
    website: report.shop.website ?? "",
    city: report.shop.address,
    page: "grader",
    utm_medium: lead.utm?.utm_campaign ?? lead.utm?.utm_medium ?? "",
    utm_content: lead.utm?.utm_content ?? "",
    status: "New",
    notes,
  };
  const row = LEAD_COLUMNS.map((c) => values[c] ?? "");
  await sheets("values/A1:append?valueInputOption=USER_ENTERED", {
    method: "POST",
    body: JSON.stringify({ values: [row] }),
  });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return;
  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  await transporter.sendMail({
    from: `LeadMill Grader <${user}>`,
    to: process.env.ALERT_TO || user,
    subject: `Grader lead: ${report.shop.name} (${report.score}/100)`,
    text: [
      `Name: ${lead.fullName}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email}`,
      `Shop: ${report.shop.name}`,
      `Address: ${report.shop.address}`,
      `Website: ${report.shop.website ?? "none on Google"}`,
      "",
      notes,
      "",
      ...report.ranks.map((r) => `${r.search}: ${r.position ? `#${r.position}` : "not in top 20"}`),
      report.above.length ? `Above them for "${top.search}": ${report.above.join(", ")}` : "",
    ].join("\n"),
  });
}

// ---------- Google Places ----------

const PLACES = "https://places.googleapis.com/v1";

async function places(path: string, mask: string, body?: object) {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) throw new Error("GOOGLE_PLACES_API_KEY is not set");
  const res = await fetch(`${PLACES}/${path}`, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": mask },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Places ${path}: ${res.status} ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

export async function searchShops(query: string, ip: string, owner = false): Promise<Candidate[]> {
  await checkLimits("search", ip, owner);
  const json = (await places("places:searchText", "places.id,places.displayName,places.formattedAddress", {
    textQuery: query,
    maxResultCount: 5,
    regionCode: "US",
  })) as { places?: { id: string; displayName?: { text: string }; formattedAddress?: string }[] };
  await logUsage({ at: new Date().toISOString(), kind: "search", cost: COST.search, ip, rest: [query.slice(0, 80)] });
  return (json.places ?? []).map((p) => ({
    id: p.id,
    name: p.displayName?.text ?? "",
    address: p.formattedAddress ?? "",
  }));
}


type Details = {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  location?: { latitude: number; longitude: number };
  rating?: number;
  userRatingCount?: number;
  websiteUri?: string;
  nationalPhoneNumber?: string;
  regularOpeningHours?: { weekdayDescriptions?: string[] };
  photos?: unknown[];
};

type RankPlace = {
  id: string;
  displayName?: { text: string };
  location?: { latitude: number; longitude: number };
  rating?: number;
  userRatingCount?: number;
};

// ---------- Website checks ----------

async function fetchText(url: string, ms: number) {
  const started = Date.now();
  const res = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(ms),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; LeadmillGrader/1.0; +https://www.leadmill.co/grader)" },
  });
  const html = (await res.text()).slice(0, 600_000);
  return { ok: res.ok, finalUrl: res.url, html, ms: Date.now() - started };
}

type Speed = { score: number; loadSeconds: number | null; screenshot: string | null };

async function phoneSpeed(url: string): Promise<Speed | null> {
  try {
    const key = process.env.GOOGLE_PLACES_API_KEY;
    const api = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
    const q = `?url=${encodeURIComponent(url)}&strategy=mobile&category=performance`;
    let res = await fetch(`${api}${q}&key=${key}`, { signal: AbortSignal.timeout(28_000) });
    // The key may not have PageSpeed switched on; the API also answers without one.
    if (res.status === 403 || res.status === 400) res = await fetch(`${api}${q}`, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      lighthouseResult?: {
        categories?: { performance?: { score?: number } };
        audits?: Record<string, { numericValue?: number; details?: { data?: string } }>;
      };
    };
    const score = json.lighthouseResult?.categories?.performance?.score;
    if (typeof score !== "number") return null;
    const audits = json.lighthouseResult?.audits ?? {};
    const paint = audits["largest-contentful-paint"]?.numericValue;
    const shot = audits["final-screenshot"]?.details?.data;
    return {
      score: Math.round(score * 100),
      loadSeconds: typeof paint === "number" ? Math.round(paint / 100) / 10 : null,
      // The phone picture Google took while testing. Left out if it is unusually large.
      screenshot: typeof shot === "string" && shot.startsWith("data:image/") && shot.length < 250_000 ? shot : null,
    };
  } catch {
    return null;
  }
}

// Words that START with one of these: "signs", "signage", "printing". Not "design" or "newsletter".
const SIGN_WORDS = /\b(sign|print|wrap|graphic|banner|letter|decal|vinyl)/i;
// Whole words only: "led" must not match "called", nor "ada" match "Canada".
const SERVICES: [string, RegExp][] = [
  ["channel letters", /\bchannel[\s-]?letters?\b/i],
  ["monument signs", /\bmonuments?\b/i],
  ["vehicle wraps", /\bwraps?\b/i],
  ["banners", /\bbanners?\b/i],
  ["vinyl", /\bvinyl\b/i],
  ["LED signs", /\bled\b/i],
  ["neon", /\bneon\b/i],
  ["pylon signs", /\bpylons?\b/i],
  ["decals", /\bdecals?\b/i],
  ["window graphics", /\bwindow[\s-]?(graphics?|lettering|decals?|film)\b/i],
  ["ADA signs", /\bada\b/i],
  ["dimensional letters", /\bdimensional\b/i],
];
const SERVICE_LINK = /\b(channel[\s-]?letters?|monuments?|wraps?|banners?|vinyl|led|neon|pylons?|decals?|window[\s-]?graphics?|ada|dimensional|lightbox(es)?|cabinets?|awnings?|wayfinding|signs?|signage|graphics?|printing)\b/i;

const decode = (t: string) =>
  t
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&ndash;|&mdash;/gi, "-")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, " ")
    .trim();
const stripTags = (t: string) => decode(t.replace(/<[^>]+>/g, " "));

/** The content of a <meta name="…"> or <meta property="…"> tag, whatever order its attributes are in. */
function meta(html: string, name: string) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if (!new RegExp(`\\b(?:name|property)=["']${name}["']`, "i").test(tag)) continue;
    const content = tag.match(/\bcontent=(?:"([^"]*)"|'([^']*)')/i);
    if (content) return decode(content[1] ?? content[2] ?? "");
  }
  return "";
}

const G = { found: "Can Google tell what you do?", reach: "Can a buyer reach you?", phone: "Does it work on a phone?" };

async function websiteChecks(site: string | null, cityWord: string): Promise<{ checks: Check[]; preview: SitePreview | null }> {
  if (!site) {
    return {
      preview: null,
      checks: [
        {
          label: "A website linked from your Google listing",
          pass: false,
          detail: "Google shows no website for your shop.",
          why: "Most buyers look at a shop's website before they call. With no website, they move on to a shop that has one.",
          fix: "Get a website with photos of your signs and a way to ask for a quote. Then add the link to your Google listing.",
          weight: 100,
          group: G.reach,
        },
      ],
    };
  }
  const [page, speed] = await Promise.all([fetchText(site, 10_000).catch(() => null), phoneSpeed(site)]);
  if (!page || !page.ok) {
    return {
      preview: null,
      checks: [
        {
          label: "Your website opens",
          pass: false,
          detail: "We could not open your website. A buyer may not be able to either.",
          why: "If your website does not open, a buyer cannot see your work or ask for a quote.",
          fix: "Open your website on your own phone. If it does not load, call the company that hosts it.",
          weight: 100,
          group: G.reach,
        },
      ],
    };
  }

  const html = page.html;
  const text = stripTags(html.replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/gi, " "));
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const description = meta(html, "description");
  const headline = stripTags(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "");
  const city = cityWord.toLowerCase();
  const named = SERVICES.filter(([, re]) => re.test(text)).map(([n]) => n);
  const secure = page.finalUrl.startsWith("https://");
  const fitsPhone = /<meta[^>]+name=["']viewport["']/i.test(html);
  const tapToCall = /href=["']tel:/i.test(html);
  const hasQuote = /<form[\s>]/i.test(html) && /quote|estimate/i.test(text);
  const labelled = /application\/ld\+json/i.test(html) && /LocalBusiness|"address"/i.test(html);
  const hasReviews = /\b(reviews?|testimonials?)\b/i.test(text) || text.includes("★");

  // Links to pages about one kind of sign, like /channel-letters.
  let host = "";
  try {
    host = new URL(page.finalUrl).host.replace(/^www\./, "");
  } catch {}
  const signPages = new Set<string>();
  for (const m of html.matchAll(/<a\b[^>]*\bhref=["']([^"'#?]+)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].trim();
    const internal = href.startsWith("/") ? !href.startsWith("//") : host !== "" && href.replace(/^https?:\/\/(www\.)?/, "").startsWith(host);
    if (!internal) continue;
    const path = href.replace(/^https?:\/\/[^/]+/, "").replace(/\/+$/, "").toLowerCase();
    if (!path) continue;
    if (SERVICE_LINK.test(path.replace(/[/_-]+/g, " ")) || SERVICE_LINK.test(stripTags(m[2]))) signPages.add(path);
  }

  const images = (html.match(/<img\b[^>]*>/gi) ?? []).filter((t) => !/\b(width|height)=["']?1["']?\b/i.test(t));
  const unlabelled = images.filter((t) => !/\balt=(?:"[^"]+"|'[^']+')/i.test(t)).length;

  const checks: Check[] = [
    {
      label: "Your page title says you make signs",
      pass: SIGN_WORDS.test(title),
      detail: title ? `Your title is "${title.slice(0, 90)}".` : "Your homepage has no title.",
      why: "The title is the blue line people click in Google. It is the first thing Google reads to learn what your shop does.",
      fix: `Put what you make and where in the title. For example: "Custom Signs in ${cityWord || "your city"} | Your Shop Name".`,
      weight: 80,
      group: G.found,
    },
    {
      label: cityWord ? `Your page title names ${cityWord}` : "Your page title names your city",
      pass: !title || !city ? (title ? null : false) : title.toLowerCase().includes(city),
      detail: !title ? "Your homepage has no title." : !city ? "We could not tell which city to look for." : title.toLowerCase().includes(city) ? `Your title names ${cityWord}.` : `Your title does not name ${cityWord}.`,
      why: "Buyers search for a sign shop in their own city. Google looks for the city name to match you to them.",
      fix: `Add "${cityWord || "your city"}" to your page title.`,
      weight: 62,
      group: G.found,
    },
    {
      label: "A short description for Google to show",
      pass: description.length >= 50,
      detail: description.length >= 50 ? "Google has a description to show under your name." : "Google has to guess what to write under your name.",
      why: "This is the grey text under the blue line in Google. A clear one gives buyers a reason to click you.",
      fix: "Write two sentences that say what you make, where you work, and how to get a quote.",
      weight: 45,
      group: G.found,
    },
    {
      label: "A big headline that says what you do",
      pass: !!headline && (SIGN_WORDS.test(headline) || SERVICES.some(([, re]) => re.test(headline))),
      detail: headline ? `Your headline is "${headline.slice(0, 90)}".` : "Your homepage has no main headline.",
      why: "A buyer decides in a few seconds if they are in the right place. The headline should tell them.",
      fix: 'Make the biggest words on your homepage say what you make. For example: "Custom business signs, made and installed".',
      weight: 55,
      group: G.found,
    },
    {
      label: "Your kinds of signs are named on the homepage",
      pass: named.length >= 4,
      detail: named.length ? `We found ${named.length} of 12 common kinds: ${named.slice(0, 6).join(", ")}${named.length > 6 ? " and more" : ""}.` : "We found none of 12 common kinds of sign named on your homepage.",
      why: 'Google can only show you for "channel letters" if your website says you make channel letters.',
      fix: "List every kind of sign you make on your homepage, in plain words.",
      weight: 58,
      group: G.found,
    },
    {
      label: "A page for each kind of sign",
      pass: signPages.size >= 3,
      detail: signPages.size ? `We found links to ${signPages.size} page${signPages.size === 1 ? "" : "s"} about a kind of sign or service.` : "We found no pages about one kind of sign.",
      why: "Google ranks pages, not shops. A page only about vehicle wraps can show up when someone searches for vehicle wraps.",
      fix: "Make one page for each kind of sign you sell, with photos and a way to ask for a quote.",
      weight: 72,
      group: G.found,
    },
    {
      label: cityWord ? `Your homepage names ${cityWord}` : "Your homepage names your city",
      pass: city ? text.toLowerCase().includes(city) : null,
      detail: !city ? "We could not tell which city to look for." : text.toLowerCase().includes(city) ? `Your homepage names ${cityWord}.` : `Your homepage never names ${cityWord}.`,
      why: "Naming the places you work helps Google show you to buyers in those places.",
      fix: "Say on your homepage which cities and towns you serve.",
      weight: 50,
      group: G.found,
    },
    {
      label: "Photos labelled so Google can read them",
      pass: images.length < 3 ? null : unlabelled / images.length <= 0.2,
      detail: images.length < 3 ? "We found too few photos on your homepage to check." : unlabelled ? `${unlabelled} of the ${images.length} pictures on your homepage have no label.` : `All ${images.length} pictures on your homepage have a label.`,
      why: "Google cannot see a photo. It reads a short label on each one to learn what the photo shows.",
      fix: 'Give each photo a short label that says what it shows. For example: "Lit channel letters on a dental office".',
      weight: 30,
      group: G.found,
    },
    {
      label: "Business details Google and ChatGPT can read",
      pass: labelled,
      detail: labelled ? "Your site labels your name, address and services for search engines." : "Your site does not label your name, address and services for search engines and AI assistants.",
      why: "Google and ChatGPT read a hidden label on your site to learn your name, address, hours and what you sell.",
      fix: "Ask your web person to add local business details to your homepage. It takes about an hour.",
      weight: 48,
      group: G.found,
    },
    {
      label: "A buyer on a phone can call you in one tap",
      pass: tapToCall,
      detail: tapToCall ? "Your phone number can be tapped to call." : "A buyer has to copy your number, then type it in.",
      why: "Most buyers find you on a phone. If calling you takes work, some will call another shop.",
      fix: "Make your phone number a button that starts a call when it is tapped.",
      weight: 85,
      group: G.reach,
    },
    {
      label: "A quote request form on the homepage",
      pass: hasQuote,
      detail: hasQuote ? "A buyer can ask for a quote from the homepage." : "We found no quote form on your homepage.",
      why: "Many buyers look at night, when you are closed. A form lets them ask for a quote right then.",
      fix: "Add a short form to your homepage: the kind of sign, the size, where it goes, and a photo.",
      weight: 90,
      group: G.reach,
    },
    {
      label: "Customer reviews on the homepage",
      pass: hasReviews,
      detail: hasReviews ? "Your homepage shows reviews or mentions them." : "We found no customer reviews on your homepage.",
      why: "Buyers trust what other customers say more than what a shop says about itself.",
      fix: "Put three of your best Google reviews on your homepage.",
      weight: 42,
      group: G.reach,
    },
    speed === null
      ? {
          // Google's phone-speed test was not available, so time the homepage ourselves.
          label: "Your website answers quickly",
          pass: page.ms < 2000,
          detail: `Your homepage took ${(page.ms / 1000).toFixed(1)} seconds to answer.`,
          why: "Buyers do not wait for a slow page. They go back to Google and tap the next shop.",
          fix: "Ask your web person to make the photos smaller and remove anything the page does not need.",
          weight: 70,
          group: G.phone,
        }
      : {
          label: "Your website is fast on a phone",
          pass: speed.score >= 60,
          detail:
            (speed.loadSeconds ? `Your homepage takes about ${speed.loadSeconds} seconds to show on a phone. ` : "") +
            `Google scores its speed ${speed.score} out of 100.`,
          why: "Buyers do not wait for a slow page. They go back to Google and tap the next shop.",
          fix: "Ask your web person to make the photos smaller and remove anything the page does not need.",
          weight: 75,
          group: G.phone,
        },
    {
      label: "Your website fits a phone screen",
      pass: fitsPhone,
      detail: fitsPhone ? "Your site changes its shape to fit a phone." : "Your site is not set up for phone screens. Buyers have to pinch and zoom.",
      why: "A site made only for a computer is hard to read on a phone, and most buyers are on a phone.",
      fix: "Ask your web person to make the site fit phones, or rebuild it so it does.",
      weight: 78,
      group: G.phone,
    },
    {
      label: "A padlock next to your web address",
      pass: secure,
      detail: secure ? "Your site is secure. Browsers show a padlock." : 'Browsers show "Not secure" next to your web address.',
      why: 'A "Not secure" warning scares buyers away before they see your work.',
      fix: "Ask the company that hosts your website to turn on a security certificate. Most do it for free.",
      weight: 66,
      group: G.phone,
    },
  ];
  return {
    checks,
    preview: {
      url: page.finalUrl,
      title,
      description,
      screenshot: speed?.screenshot ?? null,
      loadSeconds: speed?.loadSeconds ?? null,
    },
  };
}

// ---------- The report ----------

function listingChecks(d: Details, ahead: Rival[]): Check[] {
  const rating = d.rating ?? 0;
  const reviews = d.userRatingCount ?? 0;
  const photos = d.photos?.length ?? 0;
  const hours = !!d.regularOpeningHours?.weekdayDescriptions?.length;
  const theirs = ahead.map((r) => r.reviews ?? 0).sort((a, b) => b - a);
  const middle = theirs.length ? theirs[Math.floor((theirs.length - 1) / 2)] : 0;
  const list = (n: number[]) => (n.length > 1 ? `${n.slice(0, -1).join(", ")} and ${n[n.length - 1]}` : String(n[0]));
  const checks: Check[] = [
    {
      label: "A rating of 4.5 stars or higher",
      pass: rating >= 4.5,
      detail: rating ? `Your rating is ${rating} stars.` : "You have no rating yet.",
      why: "Buyers pick the shop with more stars. Google also looks at your stars when it decides who to show first.",
      fix: "Ask every happy customer for a review on the day you finish their sign.",
      weight: 60,
    },
    {
      label: "50 or more reviews",
      pass: reviews >= 50,
      detail: `You have ${reviews} review${reviews === 1 ? "" : "s"}.`,
      why: "A shop with many reviews looks busy and trusted. A shop with few looks new.",
      fix: "Text each customer a link to your review page when the job is done.",
      weight: 65,
    },
  ];
  if (theirs.length) {
    checks.push({
      label: "As many reviews as the shops above you",
      pass: reviews >= middle,
      detail: `The shop${theirs.length === 1 ? "" : "s"} above you ${theirs.length === 1 ? "has" : "have"} ${list(theirs)} reviews. You have ${reviews}.`,
      why: "Google says the number of reviews helps decide which shop shows up first.",
      fix: "Close the gap a few reviews at a time. Ask after every job.",
      weight: 88,
    });
  }
  checks.push(
    {
      label: "10 or more photos",
      pass: photos >= 10,
      detail: photos >= 10 ? "You have 10 or more photos." : `You have ${photos} photo${photos === 1 ? "" : "s"}.`,
      why: "Photos of finished signs show a buyer what you can make before they ever call.",
      fix: "Add photos of your best signs. Add a new one after each install.",
      weight: 52,
    },
    {
      label: "Your opening hours",
      pass: hours,
      detail: hours ? "Your hours are listed." : "No hours are listed.",
      why: "Buyers check that you are open before they call or drive over.",
      fix: "Add your hours in your Google Business Profile.",
      weight: 40,
    },
    {
      label: "Your phone number",
      pass: !!d.nationalPhoneNumber,
      detail: d.nationalPhoneNumber ? "Your phone number is listed." : "No phone number is listed.",
      why: "Google puts a Call button on your listing. With no number, there is no button.",
      fix: "Add your phone number in your Google Business Profile.",
      weight: 74,
    },
    {
      label: "A link to your website",
      pass: !!d.websiteUri,
      detail: d.websiteUri ? "Your website is linked." : "No website is linked.",
      why: "Buyers tap through to see your work. With no link, they cannot.",
      fix: "Add your website address in your Google Business Profile.",
      weight: 76,
    },
  );
  return checks;
}

// A heavy check counts for more than a light one: a missing quote form costs more than a missing photo label.
const share = (checks: Check[]) => {
  const judged = checks.filter((c) => c.pass !== null);
  const total = judged.reduce((sum, c) => sum + c.weight, 0);
  return total ? judged.filter((c) => c.pass).reduce((sum, c) => sum + c.weight, 0) / total : 0;
};

// ---------- Asking the AI ----------

const AI_MODEL = process.env.GRADER_AI_MODEL || "gpt-6.2-sol";
const AI_ENGINE = "ChatGPT";

/** The questions a sign buyer in this city would put to an AI assistant. */
function aiQuestions(city: string, state: string): string[] {
  const place = [city, state].filter(Boolean).join(", ");
  if (!process.env.OPENAI_API_KEY || !place) return [];
  return [
    `What is the best sign company in ${place}?`,
    `Who makes custom business signs in ${place}?`,
    `I am opening a store in ${place}. Which local sign shop should I call for a storefront sign?`,
  ];
}

const plainName = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\b(llc|inc|co|corp|company|ltd|the)\b/g, " ")
    .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/g, (w) => String(NUMBER_WORDS.indexOf(w) + 1))
    .replace(/\b([a-z]{3,})s\b/g, "$1") // "signs" and "sign" are the same word here
    .replace(/\s+/g, " ")
    .trim();
const NUMBER_WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** True when two business names are the same shop written two ways. */
export function sameShop(a: string, b: string) {
  const x = plainName(a);
  const y = plainName(b);
  if (!x || !y) return false;
  if (x === y || (x.length >= 8 && y.includes(x)) || (y.length >= 8 && x.includes(y))) return true;
  const xs = new Set(x.split(" "));
  const ys = new Set(y.split(" "));
  const shared = [...xs].filter((w) => ys.has(w)).length;
  return shared >= 2 && shared / Math.min(xs.size, ys.size) >= 0.8 && shared / Math.max(xs.size, ys.size) >= 0.6;
}

/** The shop names from a numbered answer: "1. **Acme Signs** - reason" gives "Acme Signs". */
export function namesFromAnswer(text: string): string[] {
  const names: string[] = [];
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*(?:\d+[.)]|[-*•])\s+(.+)$/);
    if (!m) continue;
    const name = m[1]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // [name](link) -> name
      .replace(/\*\*|__|`/g, "")
      .split(/\s+[-–—:]\s+|:\s+|\s+\(/)[0]
      .trim();
    if (name.length >= 3 && name.length <= 80 && !names.includes(name)) names.push(name);
  }
  return names.slice(0, 6);
}

type AiResponse = {
  output?: { type: string; content?: { type: string; text?: string; annotations?: { type: string; url?: string }[] }[] }[];
};

async function askAi(question: string, shopName: string, city: string, state: string): Promise<AiAnswer | null> {
  try {
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(32_000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: AI_MODEL,
        input: `${question} Name up to five local shops, best first. Answer as a numbered list: the shop's name, then a dash, then one short reason.`,
        tools: [
          {
            type: "web_search",
            search_context_size: "low",
            user_location: { type: "approximate", country: "US", ...(city ? { city } : {}), ...(state ? { region: state } : {}) },
          },
        ],
        tool_choice: "required",
      }),
    });
    if (!res.ok) {
      console.error("grader ai:", res.status, (await res.text()).slice(0, 300));
      return null;
    }
    const json = (await res.json()) as AiResponse;
    const parts = (json.output ?? []).filter((o) => o.type === "message").flatMap((o) => o.content ?? []).filter((c) => c.type === "output_text");
    const text = parts.map((c) => c.text ?? "").join("\n");
    if (!text.trim()) return null;
    const shops = namesFromAnswer(text);
    const sources: AiAnswer["sources"] = [];
    for (const a of parts.flatMap((c) => c.annotations ?? [])) {
      if (a.type !== "url_citation" || !a.url) continue;
      try {
        const site = new URL(a.url).host.replace(/^www\./, "");
        if (!sources.some((x) => x.site === site)) sources.push({ url: a.url, site });
      } catch {}
    }
    const youAt = shops.findIndex((n) => sameShop(n, shopName));
    return {
      question,
      named: youAt >= 0 || (plainName(shopName).length >= 8 && plainName(text).includes(plainName(shopName))),
      shops,
      youAt: youAt >= 0 ? youAt : null,
      sources: sources.slice(0, 5),
    };
  } catch (e) {
    console.error("grader ai:", e);
    return null;
  }
}

// ---------- Where the searches are made from ----------

// Google favours the shop nearest the person searching. Searching from the shop's own door would
// flatter every shop, so the searches run from two spots about 5 miles away, one on each side.
const AWAY_KM = 8;
function away(from: { latitude: number; longitude: number }, bearing: number) {
  const rad = (bearing * Math.PI) / 180;
  return {
    latitude: from.latitude + (AWAY_KM * Math.cos(rad)) / 111.32,
    longitude: from.longitude + (AWAY_KM * Math.sin(rad)) / (111.32 * Math.cos((from.latitude * Math.PI) / 180)),
  };
}

/** Builds the report. `emit` receives each stage as soon as it is known. */
export async function buildReport(
  placeId: string,
  lead: Lead,
  ip: string,
  emit: (stage: Stage) => void = () => {},
  /** The private grader: its own daily ceiling, no lead row and no alert email. */
  owner = false,
): Promise<Report> {
  if (!/^[A-Za-z0-9_-]{10,200}$/.test(placeId)) throw new Error("bad place id");
  await checkLimits("report", ip, owner);

  const d = (await places(
    `places/${placeId}`,
    "id,displayName,formattedAddress,location,rating,userRatingCount,websiteUri,nationalPhoneNumber,regularOpeningHours.weekdayDescriptions,photos.name",
  )) as Details;
  if (!d.location) throw new Error("place has no location");
  const shop: ShopCard = {
    name: d.displayName?.text ?? "Your shop",
    address: d.formattedAddress ?? "",
    website: d.websiteUri ?? null,
    lat: d.location.latitude,
    lng: d.location.longitude,
    rating: d.rating ?? null,
    reviews: d.userRatingCount ?? 0,
    phone: d.nationalPhoneNumber ?? null,
    photos: d.photos?.length ?? 0,
    hasHours: !!d.regularOpeningHours?.weekdayDescriptions?.length,
  };
  // "Houston" and "TX" from "… , Houston, TX 77001, USA"
  const addressParts = (d.formattedAddress ?? "").split(",").map((p) => p.trim());
  const cityWord = addressParts.slice(-3, -2)[0] ?? "";
  const stateWord = (addressParts.slice(-2, -1)[0] ?? "").split(" ")[0] ?? "";
  const questions = aiQuestions(cityWord, stateWord);
  emit({ type: "shop", shop, aiQuestions: questions });

  // The website checks and the AI questions are the slow parts, so they start now and run beside the searches.
  const websiteJob = websiteChecks(d.websiteUri ?? null, cityWord);
  const aiJob = Promise.all(questions.map((q) => askAi(q, shop.name, cityWord, stateWord)));

  // Two spots about 5 miles from the shop, on opposite sides. Only the first search asks for
  // more than ids: it is the one the report shows shop by shop.
  const spots = [away(d.location, 45), away(d.location, 225)];
  const rankResults = await Promise.all(
    RANK_SEARCHES.map((search, i) =>
      Promise.all(
        spots.map(
          (center) =>
            places("places:searchText", i === 0 ? "places.id,places.displayName,places.location,places.rating,places.userRatingCount" : "places.id", {
              textQuery: search,
              maxResultCount: 20,
              locationBias: { circle: { center, radius: 15_000 } },
            }) as Promise<{ places?: RankPlace[] }>,
        ),
      ),
    ),
  );

  // For each search, the lower of the shop's two positions: what the buyers on its weaker side see.
  const NOT_FOUND = 99;
  const positionIn = (list: RankPlace[]) => {
    const at = list.findIndex((p) => p.id === placeId);
    return at >= 0 ? at + 1 : NOT_FOUND;
  };
  const ranks: RankRow[] = rankResults.map((pair, i) => {
    const worst = Math.max(...pair.map((r) => positionIn(r.places ?? [])));
    return { search: RANK_SEARCHES[i], position: worst === NOT_FOUND ? null : worst };
  });
  const firstPair = rankResults[0].map((r) => r.places ?? []);
  const first = positionIn(firstPair[1]) > positionIn(firstPair[0]) ? firstPair[1] : firstPair[0];
  const mine = first.findIndex((p) => p.id === placeId);
  const rivals: Rival[] = first
    .filter((p) => p.location && p.displayName?.text)
    .map((p) => ({
      name: p.displayName!.text,
      lat: p.location!.latitude,
      lng: p.location!.longitude,
      rating: p.rating ?? null,
      reviews: p.userRatingCount ?? null,
      position: first.indexOf(p) + 1,
      you: p.id === placeId,
    }));
  const ahead = rivals.filter((r) => !r.you && (mine < 0 || r.position <= mine)).slice(0, 3);
  const above = ahead.map((r) => r.name);
  emit({ type: "field", rivals, ranks });

  const [{ checks: website, preview }, aiAnswers] = await Promise.all([websiteJob, aiJob]);
  const answered = aiAnswers.filter((a): a is AiAnswer => a !== null);
  const listing = listingChecks(d, ahead);
  // Buyers call the top three. Below that a shop gets little credit, and less the further down it is.
  const rankPoints =
    ranks.reduce((sum, r) => sum + (r.position === null ? 0 : r.position <= 3 ? 1 : r.position <= 10 ? 0.35 : 0.1), 0) /
    ranks.length;
  const parts = {
    ranking: Math.round(rankPoints * 40),
    listing: Math.round(share(listing) * 30),
    website: Math.round(share(website) * 30),
  };
  const report: Report = {
    shop,
    score: parts.ranking + parts.listing + parts.website,
    parts,
    issues:
      [...listing, ...website].filter((c) => c.pass === false).length +
      ranks.filter((r) => r.position === null || r.position > 3).length +
      answered.filter((a) => !a.named).length,
    ranks,
    above,
    rivals,
    listing,
    website,
    site: preview,
    ai: answered.length ? { engine: AI_ENGINE, askedOn: new Date().toISOString().slice(0, 10), answers: answered } : null,
  };

  const cost =
    COST.details + COST.rankNames * spots.length + COST.rankIds * (RANK_SEARCHES.length - 1) * spots.length + COST.ai * questions.length;
  // Logging and the lead never block the report.
  const done = await Promise.allSettled([
    logUsage({
      at: new Date().toISOString(),
      kind: "report",
      cost,
      ip,
      rest: [report.shop.name, lead.fullName, lead.phone, lead.email, String(report.score), placeId],
    }),
    owner ? Promise.resolve() : saveLead(lead, report),
  ]);
  for (const r of done) if (r.status === "rejected") console.error("grader:", r.reason);
  return report;
}

// ---------- Saved reports: the link the owner sends to a shop ----------

// One row per saved report in the "Reports" tab: id, date, shop, score, then the report as JSON
// split across cells (a cell holds at most 50,000 characters).
const REPORTS_TAB = "Reports";
const CELL = 45_000;
const MAX_CELLS = 20;

/** Saves the report and returns the id used in /grader/r/<id>. */
export async function saveReport(report: Report): Promise<string> {
  const id = crypto.randomBytes(9).toString("base64url");
  let json = JSON.stringify(report);
  // The phone picture is the only large part. Drop it rather than fail to save.
  if (json.length > CELL * MAX_CELLS && report.site?.screenshot) {
    json = JSON.stringify({ ...report, site: { ...report.site, screenshot: null } });
  }
  if (json.length > CELL * MAX_CELLS) throw new Error("report is too large to save");
  const cells: string[] = [];
  for (let at = 0; at < json.length; at += CELL) cells.push(json.slice(at, at + CELL));
  const append = (values: (string | number)[][]) =>
    sheets(`values/${REPORTS_TAB}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
      method: "POST",
      body: JSON.stringify({ values }),
    });
  const row = [id, new Date().toISOString(), report.shop.name, report.score, ...cells];
  try {
    await append([row]);
  } catch (e) {
    // The first save: the tab does not exist yet.
    if (!String(e).includes("Unable to parse range")) throw e;
    await sheets(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({ requests: [{ addSheet: { properties: { title: REPORTS_TAB } } }] }),
    });
    await append([["id", "savedAt", "shop", "score", "report (JSON, split across cells)"], row]);
  }
  return id;
}

/** The saved report for an id, or null when there is none. */
export async function loadReport(id: string): Promise<Report | null> {
  if (!/^[A-Za-z0-9_-]{8,20}$/.test(id)) return null;
  try {
    const { values: ids = [] } = (await sheets(`values/${REPORTS_TAB}!A1:A5000`)) as { values?: string[][] };
    const at = ids.findIndex((r) => r[0] === id);
    if (at < 0) return null;
    const { values = [] } = (await sheets(`values/${REPORTS_TAB}!E${at + 1}:Z${at + 1}`)) as { values?: string[][] };
    return JSON.parse((values[0] ?? []).join("")) as Report;
  } catch (e) {
    console.error("grader saved report:", e);
    return null;
  }
}
