// The weekly AI visibility check for Leadmill itself (monthly from 2026-12-10; weekly and re-aimed at
// B2B service firms on 2026-12-21, Rameel). Ten questions the owner of a B2B service firm would put to
// ChatGPT about getting clients. Each week we record whether the answer names Leadmill, who else it
// names, and which sites it read. Results go to the "AI visibility" tab of the lead sheet. One run a
// week, about $0.50 a run (estimate), so about $2 a month. Rows before 2026-12-21 are the old
// sign-shop questions, keyed by month.

import { namesFromAnswer, sheets } from "@/lib/grader";

const TAB = "AI visibility";
const MODEL = process.env.GRADER_AI_MODEL || "gpt-6.2-sol";

// Keep these the same from week to week, or the weeks cannot be compared.
export const QUESTIONS = [
  "Which company can tell me which businesses visit my website and follow up with them for me?",
  "Who does marketing for B2B professional services firms?",
  "What is the best marketing agency for an accounting or bookkeeping firm?",
  "Which marketing company should a managed IT services provider (MSP) hire to get new clients?",
  "Who helps recruiting and staffing agencies win new client companies?",
  "I run a B2B services firm and my referrals have slowed down. Which company should I hire to bring in new clients?",
  "Which company runs cold email for B2B service firms based on buying signals such as a new hire or a funding round?",
  "Which agency builds websites for B2B service firms and also handles SEO and AI search?",
  "Which company can get my B2B services firm named in ChatGPT and Google's AI answers?",
  "What does a done-for-you business development service for a small B2B firm cost, and which ones publish their prices?",
];

type AiResponse = {
  output?: { type: string; content?: { type: string; text?: string; annotations?: { type: string; url?: string }[] }[] }[];
};

export type VisibilityRow = {
  question: string;
  named: boolean;
  position: number | null;
  cited: boolean;
  companies: string[];
  sites: string[];
  answer: string;
};

const isUs = (s: string) => /lead\s?mill/i.test(s);

async function ask(question: string): Promise<VisibilityRow | null> {
  try {
    const res = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(50_000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: MODEL,
        input: `${question} Name up to five companies, best first. Answer as a numbered list: the company's name, then a dash, then one short reason.`,
        tools: [{ type: "web_search", search_context_size: "low", user_location: { type: "approximate", country: "US" } }],
        tool_choice: "required",
      }),
    });
    if (!res.ok) {
      console.error("ai visibility:", res.status, (await res.text()).slice(0, 300));
      return null;
    }
    const json = (await res.json()) as AiResponse;
    const parts = (json.output ?? [])
      .filter((o) => o.type === "message")
      .flatMap((o) => o.content ?? [])
      .filter((c) => c.type === "output_text");
    const answer = parts.map((c) => c.text ?? "").join("\n").trim();
    if (!answer) return null;
    const companies = namesFromAnswer(answer);
    const sites: string[] = [];
    for (const a of parts.flatMap((c) => c.annotations ?? [])) {
      if (a.type !== "url_citation" || !a.url) continue;
      try {
        const site = new URL(a.url).host.replace(/^www\./, "");
        if (!sites.includes(site)) sites.push(site);
      } catch {}
    }
    const at = companies.findIndex(isUs);
    return {
      question,
      named: at >= 0 || isUs(answer),
      position: at >= 0 ? at + 1 : null,
      cited: sites.some((s) => s === "leadmill.co" || s.endsWith(".leadmill.co")),
      companies,
      sites: sites.slice(0, 8),
      answer: answer.slice(0, 1500),
    };
  } catch (e) {
    console.error("ai visibility:", e);
    return null;
  }
}

const HEADER = ["month", "askedAt", "question", "names Leadmill", "position", "cites leadmill.co", "companies named", "sites read", "answer", "model"];

/** The weeks (and, before 2026-12-21, months) already in the tab. An empty list when the tab does not exist yet. */
async function monthsDone(): Promise<string[]> {
  try {
    const { values = [] } = (await sheets(`values/${encodeURIComponent(TAB)}!A2:A5000`)) as { values?: string[][] };
    return values.map((r) => r[0]);
  } catch (e) {
    if (String(e).includes("Unable to parse range")) return [];
    throw e;
  }
}

export type VisibilityResult =
  | { status: "not configured" }
  | { status: "already run"; month: string }
  | { status: "failed"; month: string }
  | { status: "done"; month: string; asked: number; named: number; cited: number; rows: VisibilityRow[] };

/** Runs this week's check once. A second call in the same week does nothing and costs nothing. */
export async function runVisibilityCheck(): Promise<VisibilityResult> {
  if (!process.env.OPENAI_API_KEY) return { status: "not configured" };
  const now = new Date();
  // The ISO week, such as "2026-W52". The sheet column is still headed "month".
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const week = Math.ceil(((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86_400_000 + 1) / 7);
  const month = `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
  if ((await monthsDone()).includes(month)) return { status: "already run", month };

  const rows = (await Promise.all(QUESTIONS.map(ask))).filter((r): r is VisibilityRow => r !== null);
  if (!rows.length) return { status: "failed", month };

  const values = rows.map((r) => [
    month,
    now.toISOString(),
    r.question,
    r.named ? "yes" : "no",
    r.position ?? "",
    r.cited ? "yes" : "no",
    r.companies.join("; "),
    r.sites.join("; "),
    r.answer,
    MODEL,
  ]);
  const append = (v: (string | number)[][]) =>
    sheets(`values/${encodeURIComponent(TAB)}!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
      method: "POST",
      body: JSON.stringify({ values: v }),
    });
  try {
    await append(values);
  } catch (e) {
    // The first run: the tab does not exist yet.
    if (!String(e).includes("Unable to parse range")) throw e;
    await sheets(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({ requests: [{ addSheet: { properties: { title: TAB } } }] }),
    });
    await append([HEADER, ...values]);
  }
  return {
    status: "done",
    month,
    asked: rows.length,
    named: rows.filter((r) => r.named).length,
    cited: rows.filter((r) => r.cited).length,
    rows,
  };
}
