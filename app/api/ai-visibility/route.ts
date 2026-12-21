import { NextResponse } from "next/server";
import { runVisibilityCheck } from "@/lib/ai-visibility";

// Ten questions to ChatGPT with web search, asked at the same time.
export const maxDuration = 60;

// Called by the weekly cron in vercel.json (Mondays, 15:00 UTC). It runs once a week at most: a
// second call in the same week reads the sheet, sees the week is done and stops, so opening this
// address by hand cannot run up a bill.
export async function GET() {
  try {
    const result = await runVisibilityCheck();
    if (result.status === "done") {
      const { rows, ...summary } = result;
      return NextResponse.json({
        ...summary,
        questions: rows.map((r) => ({ question: r.question, named: r.named, position: r.position, companies: r.companies })),
      });
    }
    return NextResponse.json(result, { status: result.status === "already run" ? 200 : 503 });
  } catch (e) {
    console.error("ai visibility:", e);
    return NextResponse.json({ status: "failed" }, { status: 500 });
  }
}
