import type { Metadata } from "next";
import { TradePage } from "@/components/trade-page";
import { signShops } from "@/lib/trades";

export const metadata: Metadata = {
  title: signShops.title,
  description: signShops.description,
  alternates: { canonical: signShops.path },
};

export default function SignShopMarketingPage() {
  return <TradePage trade={signShops} />;
}
