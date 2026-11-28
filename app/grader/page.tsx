import type { Metadata } from "next";
import { Grader } from "@/components/grader";

export const metadata: Metadata = {
  title: "Free Sign Shop Grader: See Where You Rank on Google",
  description:
    "Free for sign and print shops: see where your shop ranks on Google, who is above you, and what your website is missing. Takes about a minute.",
  alternates: { canonical: "/grader" },
};

export default function GraderPage() {
  return <Grader />;
}
