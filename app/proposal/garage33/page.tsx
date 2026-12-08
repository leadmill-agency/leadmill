import type { Metadata } from "next";
import { TintProposal } from "@/components/tint-proposal";

export const metadata: Metadata = {
  title: "Proposal — Garage 33 Inc",
  robots: { index: false, follow: false },
};

// Unlisted proposal and onboarding page for Garage 33 Inc (garage33inc.com; 22 Secord Dr Unit 3,
// St. Catharines, Ontario, Canada). Introduced by Danial of DK Tint. Built 2026-12-08 for the
// onboarding call on Zoom. Lead sheet row 105. "Your shop today" is taken from their website on 12/8;
// the owners' names are not confirmed.
// Canada: the Stripe link charges US dollars, so the fee is written "$500 US". Ad spend is shown in
// Canadian dollars: $35 a day is about the usual $25 US minimum (rough rate, not a quote).
// We have no car-shop result; the proof slide is labelled as commercial tint.

export default function Garage33ProposalPage() {
  return (
    <TintProposal
      c={{
        cover: "For Garage 33 Inc · St. Catharines, Ontario · December 8, 2026",
        h1: "More cars in the bay. More glass across Niagara.",
        sub: "We make the ads and run them on Facebook and Instagram. People near you ask for a quote. You call them.",
        today: [
          ["Since 2015", "Family owned and operated. It started with detailing and grew one service at a time."],
          ["XPEL authorized dealer", "Paint protection film, ceramic coating and window tint, installed in your own studio."],
          ["Cars", "Paint protection film, ceramic coating, tint from $199 to $549, detailing and windshields. By appointment, at 22 Secord Dr."],
          ["Homes and businesses", "XPEL window film, security film and surface protection film, on its own phone line."],
          ["Niagara and Southern Ontario", "St. Catharines, Niagara Falls, Welland, Thorold, Grimsby, Fort Erie and the towns between."],
        ],
        areaRow: ["They run near you", "On Facebook and Instagram, across the Niagara Region, for the kind of work you want more of."],
        leadRow: ["The lead comes to you", "By text and email, the moment it comes in, to the right line: cars or buildings. Only you get it."],
        firstTitle: "What we advertise first",
        firstOptions: [
          ["Paint protection film and ceramic coating", "Your bigger car jobs. Fewer people ask, and each job is worth more."],
          ["Window tint for cars", "More people asking, smaller jobs at $199 to $549. It takes several a month to cover the ads and the fee."],
          ["Film for homes and businesses", "Storefronts, offices and houses. Quoted on site, across the region."],
        ],
        firstNote: "We start with one, so the ads say one clear thing. You pick it on this call, and we add the next once the first is working.",
        fee: "$500 US",
        feeLabel: "US dollars a month, after 30 days free",
        adsPrice: "$35",
        adsLabel: "Canadian a day or more, paid by you to Facebook",
        adsNote: "About $1,050 Canadian a month, on your own card, in your own ad account. It never passes through us.",
        portfolioName: "Garage 33 Inc",
        photosAsk: "Ten photos and three short phone videos of finished jobs: paint protection film, tint, and any homes or storefronts. Before and after is best.",
        smsHref: "sms:+19362618323?body=Rameel%20%E2%80%94%20Garage%2033%20here.",
      }}
    />
  );
}
