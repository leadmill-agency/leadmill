import type { Metadata } from "next";
import { TintProposal } from "@/components/tint-proposal";

export const metadata: Metadata = {
  title: "Proposal — CW Tint",
  robots: { index: false, follow: false },
};

// Unlisted proposal and onboarding page for CW Tint LLC (cwtint.net; 605 Ester St, Dayton, TX).
// Introduced by Danial of DK Tint. Built 2026-12-08 for the onboarding call on Zoom. Lead sheet row 104.
// "Your shop today" is taken from their website on 12/8; the owner's name is not on file.
// Ad area: 30 miles around Dayton (Rameel 12/8). It overlaps DK Tint's area and that is agreed.
// The $10 a square foot figure and the warranties are CW Tint's own published terms.

export default function CwTintProposalPage() {
  return (
    <TintProposal
      c={{
        cover: "For CW Tint · Dayton, Texas · December 8, 2026",
        h1: "More glass to tint, within 30 miles of Dayton.",
        sub: "We make the ads and run them on Facebook and Instagram. People near you ask for a quote. You call them.",
        today: [
          ["Over 20 years", "“The name you know and trust” in Dayton for auto, commercial and residential window tint."],
          ["If it's glass, we tint it", "Cars and trucks, storefronts and offices, homes."],
          ["Buildings and homes", "From $10 a square foot installed. A 12-year warranty on commercial work, lifetime on most homes."],
          ["More than tint", "Car audio, truck accessories, bedliners, ceramic coating and LED lighting."],
          ["One shop", "605 Ester St. Monday to Friday, Saturdays by appointment. Free estimates, and you travel to the customer."],
        ],
        areaRow: ["They run near you", "On Facebook and Instagram, within 30 miles of Dayton, for the kind of tint work you want more of."],
        leadRow: ["The lead comes to you", "By text and email, the moment it comes in. Only you get it."],
        firstTitle: "What we advertise first",
        firstOptions: [
          ["Building and home tint", "Bigger jobs. At your $10 a square foot, a 150 square foot storefront is a $1,500 job."],
          ["Car and truck tint", "More people asking, smaller jobs. It takes several a month to cover the ads and the fee."],
        ],
        firstNote: "We start with one, so the ads say one clear thing. You pick it on this call, and we add the other once the first is working.",
        fee: "$500",
        feeLabel: "a month, after 30 days free",
        adsPrice: "$25",
        adsLabel: "a day or more, paid by you to Facebook",
        adsNote: "About $750 a month, on your own card, in your own ad account. It never passes through us.",
        portfolioName: "CW Tint",
        photosAsk: "Ten photos and three short phone videos of finished jobs: storefronts, homes, and cars and trucks. Before and after is best.",
        smsHref: "sms:+19362618323?body=Rameel%20%E2%80%94%20CW%20Tint%20here.",
      }}
    />
  );
}
