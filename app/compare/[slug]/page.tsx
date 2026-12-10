import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparePage } from "@/components/compare-page";
import { compareBySlug, comparePages } from "@/lib/compare";

export function generateStaticParams() {
  return comparePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = compareBySlug(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
  };
}

export default async function CompareRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = compareBySlug(slug);
  if (!page) notFound();
  return <ComparePage page={page} />;
}
