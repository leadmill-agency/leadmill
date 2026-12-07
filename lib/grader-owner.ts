// The private grader (/grader/owner): one passcode, set as GRADER_OWNER_KEY in Vercel.
// Signing in stores a hash of the passcode in a cookie the browser cannot read from scripts.
// Server only.
import crypto from "node:crypto";

export const OWNER_COOKIE = "lm_grader_owner";
export const OWNER_COOKIE_DAYS = 180;

const digest = (value: string) => crypto.createHash("sha256").update(`leadmill-grader:${value}`).digest("hex");

/** What the cookie must hold, or null when no passcode is set (then nobody is the owner). */
export function ownerToken(): string | null {
  const key = process.env.GRADER_OWNER_KEY?.trim();
  return key && key.length >= 12 ? digest(key) : null;
}

const same = (a: string, b: string) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function passcodeOk(passcode: string): boolean {
  const token = ownerToken();
  return !!token && same(digest(passcode.trim()), token);
}

export function isOwnerCookie(value: string | undefined): boolean {
  const token = ownerToken();
  return !!token && !!value && same(value, token);
}

export function isOwnerRequest(request: Request): boolean {
  const header = request.headers.get("cookie") ?? "";
  const match = header.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${OWNER_COOKIE}=`));
  return isOwnerCookie(match?.slice(OWNER_COOKIE.length + 1));
}
