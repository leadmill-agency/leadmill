import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Grader } from "@/components/grader";
import { OwnerSignIn } from "@/components/grader-owner-signin";
import { isOwnerCookie, OWNER_COOKIE, ownerToken } from "@/lib/grader-owner";

export const metadata: Metadata = {
  title: "Private grader",
  robots: { index: false, follow: false },
};

// Rameel's own grader: no daily limit, no lead row, and a link to send for each report.
export default async function OwnerGraderPage() {
  const jar = await cookies();
  if (!isOwnerCookie(jar.get(OWNER_COOKIE)?.value)) return <OwnerSignIn configured={!!ownerToken()} />;
  return <Grader owner />;
}
