import { NextResponse } from "next/server";
import { buildReport, GraderLimit, saveReport, type Stage } from "@/lib/grader";
import { isOwnerRequest } from "@/lib/grader-owner";
import { sampleStages } from "@/lib/grader-sample";

// The report waits on Google's phone-speed test, which can take 20 seconds or more.
export const maxDuration = 60;

const ipOf = (request: Request) => (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Step 2 of the grader: the owner's contact details in, the report out.
// The answer is a stream of JSON lines (one Stage per line), so the waiting screen can show the
// shop, then the shops around it, then the finished report, each as soon as it is known.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (body.company) return NextResponse.json({ error: "invalid" }, { status: 400 });
  // The owner's private grader (/grader/owner) asks for no contact details and adds no lead.
  const owner = isOwnerRequest(request);
  const lead = {
    fullName: text(body.fullName, 80),
    phone: text(body.phone, 30),
    email: text(body.email, 120),
    utm: (typeof body.utm === "object" && body.utm ? body.utm : {}) as Record<string, string>,
  };
  const digits = lead.phone.replace(/\D/g, "");
  if (!owner && (lead.fullName.length < 2 || digits.length < 10 || !/^\S+@\S+\.\S+$/.test(lead.email))) {
    return NextResponse.json({ error: "Enter your name, phone number and email." }, { status: 400 });
  }
  const placeId = text(body.placeId, 200);
  const ip = owner ? "owner" : ipOf(request);
  // On a developer's machine only: a name starting with SAMPLE plays a made-up report and calls nothing.
  const sample = process.env.NODE_ENV === "development" && /^sample\b/i.test(lead.fullName);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (stage: Stage) => controller.enqueue(encoder.encode(JSON.stringify(stage) + "\n"));
      try {
        if (sample) {
          for (const [wait, stage] of sampleStages) {
            await sleep(wait);
            send(stage);
          }
        } else {
          const report = await buildReport(placeId, owner ? { ...lead, fullName: "Owner run" } : lead, ip, send, owner);
          // The owner gets a link to send. A failed save still shows the report.
          let share: string | undefined;
          if (owner) share = await saveReport(report).catch((e) => (console.error("grader save:", e), undefined));
          send({ type: "report", report, share });
        }
      } catch (e) {
        if (e instanceof GraderLimit) send({ type: "limit" });
        else {
          console.error("grader report:", e);
          send({ type: "error", error: "Something went wrong. Please try again." });
        }
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
