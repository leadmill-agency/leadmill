import { agencyStack, stackTotals, stackPrice, stackExtra } from "@/lib/b2b";

// What each part costs bought from a separate agency, against the plan that includes it.
// Figures and their sources live in lib/b2b.ts (agencyStack). Shown on the pricing page only.
export function AgencyStack() {
  return (
    <div>
      <div className="border-t border-ink">
        <div className="hidden grid-cols-[1fr_1.5fr_0.9fr_0.6fr] gap-6 border-b border-line py-3 text-sm text-muted sm:grid">
          <p>What you get</p>
          <p>What it covers</p>
          <p>Bought from a separate agency</p>
          <p>Included from</p>
        </div>
        {agencyStack.map((r) => (
          <div
            key={r.part}
            className="grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[1fr_1.5fr_0.9fr_0.6fr] sm:items-baseline"
          >
            <p className="text-xl font-semibold leading-snug">{r.part}</p>
            <p className="text-lg text-muted">{r.what}</p>
            <p className="display text-2xl">
              {stackPrice(r) || (
                <span className="font-sans text-base font-normal text-muted">
                  Most agencies do not offer it
                </span>
              )}
              {stackExtra(r) && (
                <span className="block font-sans text-sm font-normal text-muted">{stackExtra(r)}</span>
              )}
            </p>
            <p className="text-muted">{r.plan}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {stackTotals.map((t) => {
          const dark = t.plan === "Growth";
          return (
            <div
              key={t.plan}
              className={
                dark
                  ? "rounded-3xl bg-ink p-7 text-background"
                  : "rounded-3xl border border-line bg-background p-7"
              }
            >
              <p className="font-semibold">{t.plan}</p>
              <p className={dark ? "mt-4 text-background/70" : "mt-4 text-muted"}>Bought separately</p>
              <p className="text-xl line-through decoration-accent decoration-2">
                {t.monthly} a month, plus {t.once} to start
              </p>
              <p className={dark ? "mt-4 text-background/70" : "mt-4 text-muted"}>With Leadmill</p>
              <p className="display text-5xl">
                {t.price}
                <span className="font-sans text-base font-normal"> a month</span>
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-6 max-w-3xl text-sm text-muted">
        Separate-agency prices are the low end of ranges published by agencies and industry surveys,
        read in December 2026. A separate agency at those prices may do more in its one area than
        our plan does. On Scale you also pay LinkedIn, Google and Meta directly for your ads.
      </p>
    </div>
  );
}
