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
  rankNames: 0.04, // text search with names
};
const MONTHLY_CAP = Number(process.env.GRADER_MONTHLY_CAP || 100);
const PER_IP_SEARCHES_A_DAY = 12;
const PER_IP_REPORTS_A_DAY = 4;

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
export type Check = { label: string; pass: boolean | null; detail: string };
export type RankRow = { search: string; position: number | null };
export type Report = {
  shop: { name: string; address: string; website: string | null };
  score: number;
  parts: { ranking: number; listing: number; website: number };
  issues: number;
  ranks: RankRow[];
  above: string[];
  listing: Check[];
  website: Check[];
};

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

async function sheets(path: string, init?: RequestInit) {
  const sheetId = process.env.LEADS_SHEET_ID;
  const token = await googleAccessToken();
  if (!sheetId || !token) throw new Error("lead sheet is not configured");
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/${path}`, {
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

async function checkLimits(kind: "search" | "report", ip: string) {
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
    `Failed: ${failed.join("; ") || "nothing"}.`;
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

export async function searchShops(query: string, ip: string): Promise<Candidate[]> {
  await checkLimits("search", ip);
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

async function phoneSpeed(url: string): Promise<number | null> {
  try {
    const key = process.env.GOOGLE_PLACES_API_KEY;
    const api = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
    const q = `?url=${encodeURIComponent(url)}&strategy=mobile&category=performance`;
    let res = await fetch(`${api}${q}&key=${key}`, { signal: AbortSignal.timeout(28_000) });
    // The key may not have PageSpeed switched on; the API also answers without one.
    if (res.status === 403 || res.status === 400) res = await fetch(`${api}${q}`, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) return null;
    const json = (await res.json()) as { lighthouseResult?: { categories?: { performance?: { score?: number } } } };
    const score = json.lighthouseResult?.categories?.performance?.score;
    return typeof score === "number" ? Math.round(score * 100) : null;
  } catch {
    return null;
  }
}

const SIGN_WORDS = /sign|print|wrap|graphic|banner|letter|decal|vinyl/i;
const SERVICE_WORDS = ["channel letter", "monument", "wrap", "banner", "vinyl", "led", "neon", "pylon", "decal", "window graphic", "ada", "dimensional"];

async function websiteChecks(site: string | null, cityWord: string): Promise<Check[]> {
  if (!site) {
    return [{ label: "A website linked from your Google listing", pass: false, detail: "Google shows no website for your shop." }];
  }
  let page: Awaited<ReturnType<typeof fetchText>> | null = null;
  const [fetched, speed] = await Promise.all([
    fetchText(site, 10_000).catch(() => null),
    phoneSpeed(site),
  ]);
  page = fetched;
  if (!page || !page.ok) {
    return [{ label: "Your website loads", pass: false, detail: "We could not open your website. A buyer may not be able to either." }];
  }
  const html = page.html;
  const lower = html.toLowerCase();
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const description = html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1] ?? "";
  const services = SERVICE_WORDS.filter((w) => lower.includes(w)).length;
  const hasQuote = /<form[\s>]/i.test(html) && /quote|estimate/i.test(html);
  const checks: Check[] = [
    {
      label: "Secure address (https)",
      pass: page.finalUrl.startsWith("https://"),
      detail: page.finalUrl.startsWith("https://") ? "Your site loads securely." : "Browsers warn buyers that your site is not secure.",
    },
    speed === null
      ? {
          // Google's phone-speed test was not available, so time the homepage ourselves.
          label: "Quick to respond",
          pass: page.ms < 2000,
          detail: `Your homepage took ${(page.ms / 1000).toFixed(1)} seconds to answer.`,
        }
      : {
          label: "Fast on a phone",
          pass: speed >= 60,
          detail: `Google scores your phone speed ${speed} out of 100.`,
        },
    {
      label: "Fits a phone screen",
      pass: /<meta[^>]+name=["']viewport["']/i.test(html),
      detail: /<meta[^>]+name=["']viewport["']/i.test(html) ? "Your site adjusts to a phone." : "Your site is not set up for phone screens.",
    },
    {
      label: "Page title says what you do",
      pass: SIGN_WORDS.test(title),
      detail: title
        ? `Your title is "${title.slice(0, 90)}".${cityWord && !title.toLowerCase().includes(cityWord.toLowerCase()) ? ` It does not name ${cityWord}.` : ""}`
        : "Your homepage has no title.",
    },
    {
      label: "A description for Google's results",
      pass: description.trim().length >= 50,
      detail: description.trim().length >= 50 ? "Google has a description to show." : "Google has to guess what to show under your name.",
    },
    {
      label: "Tap to call",
      pass: /href=["']tel:/i.test(html),
      detail: /href=["']tel:/i.test(html) ? "A buyer on a phone can call in one tap." : "A buyer on a phone has to copy your number to call.",
    },
    {
      label: "A quote request form on the homepage",
      pass: hasQuote,
      detail: hasQuote ? "A buyer can ask for a quote from the homepage." : "There is no quote form on your homepage.",
    },
    {
      label: "Your sign types named on the homepage",
      pass: services >= 4,
      detail: `We found ${services} of 12 common sign types named on your homepage.`,
    },
    {
      label: "Business details Google and ChatGPT can read",
      pass: /application\/ld\+json/i.test(html) && /LocalBusiness|"address"/i.test(html),
      detail: /application\/ld\+json/i.test(html) && /LocalBusiness|"address"/i.test(html)
        ? "Your site labels your business details for search engines."
        : "Your site does not label your name, address and services for search engines and AI assistants.",
    },
  ];
  return checks;
}

// ---------- The report ----------

function listingChecks(d: Details): Check[] {
  const rating = d.rating ?? 0;
  const reviews = d.userRatingCount ?? 0;
  const photos = d.photos?.length ?? 0;
  return [
    { label: "Rating of 4.5 or higher", pass: rating >= 4.5, detail: rating ? `Your rating is ${rating}.` : "You have no rating yet." },
    { label: "50 or more reviews", pass: reviews >= 50, detail: `You have ${reviews} review${reviews === 1 ? "" : "s"}.` },
    { label: "Opening hours", pass: !!d.regularOpeningHours?.weekdayDescriptions?.length, detail: d.regularOpeningHours?.weekdayDescriptions?.length ? "Your hours are listed." : "No hours are listed." },
    { label: "Phone number", pass: !!d.nationalPhoneNumber, detail: d.nationalPhoneNumber ? "Your phone number is listed." : "No phone number is listed." },
    { label: "Website link", pass: !!d.websiteUri, detail: d.websiteUri ? "Your website is linked." : "No website is linked." },
    { label: "10 or more photos", pass: photos >= 10, detail: photos >= 10 ? "You have 10 or more photos." : `You have ${photos} photo${photos === 1 ? "" : "s"}.` },
  ];
}

const share = (checks: Check[]) => {
  const judged = checks.filter((c) => c.pass !== null);
  return judged.length ? judged.filter((c) => c.pass).length / judged.length : 0;
};

export async function buildReport(placeId: string, lead: Lead, ip: string): Promise<Report> {
  if (!/^[A-Za-z0-9_-]{10,200}$/.test(placeId)) throw new Error("bad place id");
  await checkLimits("report", ip);

  const d = (await places(
    `places/${placeId}`,
    "id,displayName,formattedAddress,location,rating,userRatingCount,websiteUri,nationalPhoneNumber,regularOpeningHours.weekdayDescriptions,photos.name",
  )) as Details;
  if (!d.location) throw new Error("place has no location");

  const bias = { circle: { center: d.location, radius: 15_000 } };
  const rankCalls = RANK_SEARCHES.map((search, i) =>
    places("places:searchText", i === 0 ? "places.id,places.displayName" : "places.id", {
      textQuery: search,
      maxResultCount: 20,
      locationBias: bias,
    }) as Promise<{ places?: { id: string; displayName?: { text: string } }[] }>,
  );
  // "Houston" from "… , Houston, TX 77001, USA"
  const cityWord = (d.formattedAddress ?? "").split(",").slice(-3, -2)[0]?.trim() ?? "";
  const [rankResults, website] = await Promise.all([
    Promise.all(rankCalls),
    websiteChecks(d.websiteUri ?? null, cityWord),
  ]);

  const ranks: RankRow[] = rankResults.map((r, i) => {
    const at = (r.places ?? []).findIndex((p) => p.id === placeId);
    return { search: RANK_SEARCHES[i], position: at >= 0 ? at + 1 : null };
  });
  const first = rankResults[0].places ?? [];
  const mine = first.findIndex((p) => p.id === placeId);
  const above = (mine >= 0 ? first.slice(0, mine) : first)
    .slice(0, 3)
    .map((p) => p.displayName?.text ?? "")
    .filter(Boolean);

  const listing = listingChecks(d);
  const rankPoints =
    ranks.reduce((sum, r) => sum + (r.position === null ? 0 : r.position <= 3 ? 1 : r.position <= 10 ? 0.5 : 0.2), 0) /
    ranks.length;
  const parts = {
    ranking: Math.round(rankPoints * 40),
    listing: Math.round(share(listing) * 30),
    website: Math.round(share(website) * 30),
  };
  const report: Report = {
    shop: { name: d.displayName?.text ?? "Your shop", address: d.formattedAddress ?? "", website: d.websiteUri ?? null },
    score: parts.ranking + parts.listing + parts.website,
    parts,
    issues:
      [...listing, ...website].filter((c) => c.pass === false).length +
      ranks.filter((r) => r.position === null || r.position > 3).length,
    ranks,
    above,
    listing,
    website,
  };

  const cost = COST.details + COST.rankNames + COST.rankIds * (RANK_SEARCHES.length - 1);
  // Logging and the lead never block the report.
  const done = await Promise.allSettled([
    logUsage({
      at: new Date().toISOString(),
      kind: "report",
      cost,
      ip,
      rest: [report.shop.name, lead.fullName, lead.phone, lead.email, String(report.score), placeId],
    }),
    saveLead(lead, report),
  ]);
  for (const r of done) if (r.status === "rejected") console.error("grader:", r.reason);
  return report;
}
