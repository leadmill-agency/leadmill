import { tierTable, tiers } from "@/lib/commercial";

// Every line in every plan, in groups that open and close without JavaScript.
// On a phone each line lists its value under each plan name.
export function TierTable() {
  const cols = "md:grid-cols-[1.7fr_repeat(4,1fr)]";
  return (
    <div>
      <div className={`hidden gap-x-4 border-b-2 border-ink pb-3 md:grid ${cols}`} aria-hidden>
        <span />
        {tiers.map((t) => (
          <span key={t.name}>
            <span className="display block text-2xl">{t.name}</span>
            <span className="text-sm text-muted">{t.price} a month</span>
          </span>
        ))}
      </div>
      {tierTable.map((g, i) => (
        <details key={g.group} open={i === 0} className="group border-b border-ink">
          <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="display text-3xl">{g.group}</h3>
            <span aria-hidden className="text-2xl text-accent-text group-open:hidden">+</span>
            <span aria-hidden className="hidden text-2xl text-accent-text group-open:inline">–</span>
          </summary>
          <div className="pb-4">
            {g.rows.map((r) => (
              <dl key={r.f} className={`grid grid-cols-4 gap-x-3 gap-y-2 border-t border-line py-4 md:gap-x-4 ${cols}`}>
                <dt className="col-span-4 md:col-span-1">
                  {r.f}
                </dt>
                {r.v.map((v, k) => (
                  <dd key={tiers[k].name} className={v ? "font-medium" : "text-muted"}>
                    <span className="block text-xs font-normal text-muted md:sr-only">{tiers[k].name}</span>
                    {v === "Yes" ? (
                      <>
                        <span aria-hidden>✓</span>
                        <span className="sr-only">Included</span>
                      </>
                    ) : v ? (
                      <span className="text-sm md:text-base">{v}</span>
                    ) : (
                      <>
                        <span aria-hidden>–</span>
                        <span className="sr-only">Not included</span>
                      </>
                    )}
                  </dd>
                ))}
              </dl>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
