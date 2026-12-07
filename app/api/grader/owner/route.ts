import { NextResponse } from "next/server";
import { OWNER_COOKIE, OWNER_COOKIE_DAYS, ownerToken, passcodeOk } from "@/lib/grader-owner";

// Signs the owner in to the private grader: the passcode in, a cookie out.
export async function POST(request: Request) {
  let body: { passcode?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const passcode = typeof body.passcode === "string" ? body.passcode.slice(0, 200) : "";
  if (!passcodeOk(passcode)) {
    // A short wait makes guessing slow.
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ error: "That passcode is not right." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(OWNER_COOKIE, ownerToken()!, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: OWNER_COOKIE_DAYS * 24 * 3600,
  });
  return res;
}
