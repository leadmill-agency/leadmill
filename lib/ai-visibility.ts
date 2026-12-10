// The monthly AI visibility check for Leadmill itself (Rameel, 2026-12-10).
// Ten questions a sign shop owner would put to ChatGPT about hiring marketing help. Each month we
// record whether the answer names Leadmill, who else it names, and which sites it read.
// Results go to the "AI visibility" tab of the lead sheet. One run a month, about $0.50 (estimate).

import { namesFromAnswer, sheets } from "@/lib/grader";

const TAB = "AI visibility";
const MODEL = process.env.GRADER_AI_MODEL || "gpt-6.2-sol";

// Keep these the same from month to month, or the months cannot be compared.
export const QUESTIONS = [
  "Who does marketing for sign shops?",
  "What is the best marketing agency for a sign company?",
  "Which SEO company should a sign shop hire?",
  "Who builds websites for sign shops?",
  "Who runs Facebook ads for sign companies?",
  "I own a sign shop and need more commercial sign leads. Which marketing company should I call?",
  "What marketing company works with vehicle wrap shops?",
  "Which company can get my sign shop named in ChatGPT and Google's AI answers?",
  "What does a marketing agency for sign shops cost, and which ones publish their prices?",
  "Is there a free tool that grades how a sign shop ranks on Google?",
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

/** The months already in the tab. An empty list when the tab does not exist yet. */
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

/** Runs this month's check once. A second call in the same month does nothing and costs nothing. */
export async function runVisibilityCheck(): Promise<VisibilityResult> {
  if (!process.env.OPENAI_API_KEY) return { status: "not configured" };
  const now = new Date();
  const month = now.toISOString().slice(0, 7);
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
