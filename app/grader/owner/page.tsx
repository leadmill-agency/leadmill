import type { Metadata } from "next";
import { Grader } from "@/components/grader";

export const metadata: Metadata = {
  title: "Private grader",
  robots: { index: false, follow: false },
};

// Rameel's own grader: no contact step, no lead row, and a link to send for each report.
// There is no sign-in (Rameel, 2026-12-07). The page is not linked or indexed, and its own daily
// ceiling in lib/grader.ts keeps a stranger who finds it from using up the month's Google budget.
export default function OwnerGraderPage() {
  return <Grader owner />;
}
