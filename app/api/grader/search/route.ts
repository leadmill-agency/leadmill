import { NextResponse } from "next/server";
import { GraderLimit, searchShops } from "@/lib/grader";
import { isOwnerRequest } from "@/lib/grader-owner";

const ipOf = (request: Request) => (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();

// Step 1 of the grader: find the shop on Google by name and city.
export async function POST(request: Request) {
  let body: { q?: unknown; company?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  // "company" is a hidden field people never see. Only a bot fills it in.
  if (body.company) return NextResponse.json({ shops: [] });
  const q = typeof body.q === "string" ? body.q.trim() : "";
  if (q.length < 3 || q.length > 120) return NextResponse.json({ error: "Enter your shop's name and city." }, { status: 400 });
  try {
    // The owner's private grader is logged as "owner" and has no daily limit.
    const owner = isOwnerRequest(request);
    return NextResponse.json({ shops: await searchShops(q, owner ? "owner" : ipOf(request), owner) });
  } catch (e) {
    if (e instanceof GraderLimit) return NextResponse.json({ error: "limit" }, { status: 429 });
    console.error("grader search:", e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
