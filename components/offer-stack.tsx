import { OFFER_NAME, offerStack, stackTotals } from "@/lib/offer";

// The offer stack: every part of the plan, the problem it fixes and what it typically costs when a
// shop buys it on its own. Figures and their sources live in lib/offer.ts.
export function OfferStack() {
  return (
    <div className="mt-20">
      <p className="font-medium text-accent-text">{OFFER_NAME}</p>
      <h3 className="display mt-3 max-w-4xl text-4xl sm:text-6xl">
        What it costs to buy each part on its own.
      </h3>
      <div className="mt-10 border-t border-ink">
        <div className="hidden grid-cols-[1.3fr_1.2fr_0.9fr_0.5fr] gap-6 border-b border-line py-3 text-sm text-muted sm:grid">
          <p>What you get</p>
          <p>The problem it fixes</p>
          <p>Typical agency price</p>
          <p>Plan</p>
        </div>
        {offerStack.map((r) => (
          <div
            key={r.part}
            className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[1.3fr_1.2fr_0.9fr_0.5fr] sm:items-baseline"
          >
            <p className="text-lg font-semibold leading-snug">{r.part}</p>
            <p className="text-muted">{r.solves}</p>
            <p className="display text-2xl">
              {r.alone || r.once}
              {r.alone && r.once && (
                <span className="block font-sans text-sm font-normal text-muted">plus {r.once}</span>
              )}
            </p>
            <p className="text-sm text-muted">{r.plan}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {(
          [
            ["Core", stackTotals.core],
            ["Growth", stackTotals.growth],
          ] as const
        ).map(([name, t]) => (
          <div key={name} className="rounded-2xl border border-line bg-background p-7">
            <p className="font-semibold">{name}</p>
            <p className="mt-3 text-muted">
              Bought separately: <span className="line-through">{t.alone}</span>, plus {t.once}
            </p>
            <p className="display mt-2 text-5xl">{t.price}</p>
            <p className="mt-1 text-muted">{t.setup}. 30-day money-back guarantee.</p>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-3xl text-sm text-muted">
        Typical agency prices come from published price lists and agency surveys, read in December
        2026. We took the low or middle of each range. On Growth you also pay Facebook and Google
        directly for your ads.
      </p>
    </div>
  );
}
