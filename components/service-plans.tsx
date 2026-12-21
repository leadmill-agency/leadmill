import Link from "next/link";
import { plans } from "@/lib/b2b";

// The three plan cards for the B2B services offer. Used on the homepage and on /pricing.
// The sign-shop cards are in components/plan-cards.tsx.
export function ServicePlans() {
  return (
    <div className="mt-14 grid gap-5 lg:grid-cols-3">
      {plans.map((p) => (
        <div
          key={p.name}
          className={`flex flex-col rounded-2xl p-7 sm:p-8 ${
            p.featured
              ? "bg-ink text-white shadow-[0_18px_50px_-18px_oklch(0.23_0.02_262/0.45)]"
              : "border border-line bg-background"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="display text-4xl">{p.name}</h3>
            {p.featured && (
              <span className="rounded-md bg-accent-bright px-2.5 py-1 text-sm font-semibold text-accent-ink">
                Recommended
              </span>
            )}
          </div>
          <p className={`mt-2 text-lg ${p.featured ? "text-white/75" : "text-muted"}`}>{p.blurb}</p>
          <p className="display mt-6 text-6xl">
            {p.price}
            <span className={`text-2xl ${p.featured ? "text-white/70" : "text-muted"}`}> a month</span>
          </p>
          <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-muted"}`}>{p.note}</p>
          <div className={`mt-7 border-t pt-6 ${p.featured ? "border-white/20" : "border-line"}`}>
            {p.lead && <p className="mb-3 font-semibold">{p.lead}</p>}
            <ul className="grid gap-3">
              {p.items.map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-bright text-[0.65rem] font-bold text-accent-ink"
                  >
                    ✓
                  </span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-auto pt-9">
            <Link
              href="/apply"
              className={
                p.featured
                  ? "inline-block rounded-[10px] bg-white px-8 py-4 text-lg font-medium text-ink transition hover:opacity-90"
                  : "btn-secondary text-lg"
              }
            >
              Book a call
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
