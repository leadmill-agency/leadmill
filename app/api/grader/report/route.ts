import { NextResponse } from "next/server";
import { buildReport, GraderLimit } from "@/lib/grader";

// The report waits on Google's phone-speed test, which can take 20 seconds or more.
export const maxDuration = 60;

const ipOf = (request: Request) => (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Step 2 of the grader: the owner's contact details in, the report out.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (body.company) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const lead = {
    fullName: text(body.fullName, 80),
    phone: text(body.phone, 30),
    email: text(body.email, 120),
    utm: (typeof body.utm === "object" && body.utm ? body.utm : {}) as Record<string, string>,
  };
  const digits = lead.phone.replace(/\D/g, "");
  if (lead.fullName.length < 2 || digits.length < 10 || !/^\S+@\S+\.\S+$/.test(lead.email)) {
    return NextResponse.json({ error: "Enter your name, phone number and email." }, { status: 400 });
  }
  try {
    return NextResponse.json({ report: await buildReport(text(body.placeId, 200), lead, ipOf(request)) });
  } catch (e) {
    if (e instanceof GraderLimit) return NextResponse.json({ error: "limit" }, { status: 429 });
    console.error("grader report:", e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
