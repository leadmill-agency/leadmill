import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ReportView } from "@/components/grader-report";
import { loadReport } from "@/lib/grader";

// A saved report, opened from a link Rameel sent. Read from the sheet on each visit.
const report = cache(loadReport);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const saved = await report(id);
  return {
    title: saved ? `${saved.shop.name}: Google score ${saved.score} out of 100` : "Report not found",
    robots: { index: false, follow: false },
  };
}

export default async function SavedReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const saved = await report(id);
  if (!saved) notFound();
  return <ReportView report={saved} />;
}
