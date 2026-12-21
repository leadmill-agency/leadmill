import Link from "next/link";
import { plans } from "@/lib/b2b";

// The three plan cards for the B2B services offer. Used on the homepage and on /pricing.
// Name on top, what you get as a plain list, price and button at the bottom.
// The sign-shop cards are in components/plan-cards.tsx.
export function ServicePlans() {
  return (
    <div className="mt-14 grid gap-x-5 gap-y-10 lg:grid-cols-3">
      {plans.map((p) => (
        <div key={p.name} className="flex flex-col">
          <h3 className="display flex items-baseline gap-3 text-4xl">
            {p.name}
            {p.featured && (
              <span className="font-sans text-sm font-semibold tracking-normal text-accent-text">
                Most firms start here
              </span>
            )}
          </h3>
          <p className="mt-1 text-lg text-muted">{p.blurb}</p>
          <div
            className={`mt-4 flex flex-1 flex-col rounded-2xl border bg-background p-7 sm:p-8 ${
              p.featured ? "border-ink" : "border-line"
            }`}
          >
            <ul className="grid gap-3.5 text-lg">
              {p.items.map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-ink" />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <p className="display text-6xl">
                {p.price}
                <span className="font-sans text-xl font-normal tracking-normal text-muted"> /month</span>
              </p>
              <p className="mt-1 text-sm text-muted">{p.note}</p>
              <Link href="/apply" className="btn-primary mt-5 block w-full text-center text-lg">
                Book a call
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
