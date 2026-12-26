import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

// Rewritten 2026-12-26 to match the commercial services PRD. DRAFT until Rameel approves the export
// terms (PRD section 8) and a lawyer has read it.
const sections: { h: string; p: string[] }[] = [
  {
    h: "The service",
    p: [
      "Leadmill builds and manages websites for companies that sell services to other businesses. Some plans add content, project alerts, email outreach or ad management. Your plan and any written agreement with us say what is included.",
      "Asking for a preview or booking a call does not make you a customer. If you have a separate written agreement with us, that agreement applies where it differs from this page.",
    ],
  },
  {
    h: "Website previews",
    p: [
      "Previews are free and private. By asking for one, you confirm that you act for the company and that we may use its public information, and the photos you authorize, to make the draft. You can ask us to delete it at any time.",
    ],
  },
  {
    h: "Billing",
    p: [
      "Billing starts after you approve the website for publication and confirm checkout. Plans renew each month. Ad spend is paid by you directly to the ad platform and is not part of our fee.",
      "When you move up a plan, we show you the charge for the rest of the month and ask you to confirm it. Moving down or canceling takes effect at your next renewal. You can pause outreach and ads at once.",
    ],
  },
  {
    h: "What you own",
    p: [
      "You keep your domain, photos, content, lead history and ad accounts. The hosted website design is licensed to you while you subscribe.",
      "After 12 paid months you can ask for a static copy of the website to host elsewhere. Forms and other features that run on our systems do not work in that copy. Customers with an earlier agreement keep the ownership rights in it.",
    ],
  },
  {
    h: "Approvals",
    p: [
      "We do not publish your website, contact anyone in your name or spend on ads until you approve it. You are responsible for the accuracy of the facts, licenses and photos you give us.",
    ],
  },
  {
    h: "Project alerts",
    p: [
      "Project information comes from public and licensed sources. It can be late, incomplete or wrong. A permit or announcement does not mean the buyer is still choosing a vendor. We may show the same project to more than one customer.",
    ],
  },
  {
    h: "No guarantee of results",
    p: [
      "We do not guarantee search rankings, mentions by AI assistants, lead volume, closed jobs or revenue. Any guarantee in an earlier written agreement still applies to that agreement.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-sm leading-relaxed text-muted sm:px-6">
      <h1 className="display text-4xl text-foreground">Terms of Service</h1>
      <p className="mt-2 text-xs">Last updated: December 26, 2026</p>
      {sections.map((s) => (
        <section key={s.h}>
          <h2 className="display mt-10 text-2xl text-foreground">{s.h}</h2>
          {s.p.map((p) => (
            <p key={p} className="mt-3">
              {p}
            </p>
          ))}
        </section>
      ))}
      <h2 className="display mt-10 text-2xl text-foreground">Contact</h2>
      <p className="mt-3">Questions about these terms: email hello@leadmill.co.</p>
    </div>
  );
}
