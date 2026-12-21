import { planTable, plans } from "@/lib/b2b";

// Every feature in every plan, line by line. The rows come from lib/b2b.ts.
// On a desktop it is one table. On a phone it is one list per plan, because three columns do not fit.
function Cell({ v }: { v: string }) {
  if (!v) {
    return (
      <td className="px-4 py-4 text-muted/60">
        <span aria-hidden>–</span>
        <span className="sr-only">Not included</span>
      </td>
    );
  }
  if (v === "Yes") {
    return (
      <td className="px-4 py-4 font-medium">
        <span aria-hidden>✓</span>
        <span className="sr-only">Included</span>
      </td>
    );
  }
  return <td className="px-4 py-4 font-medium">{v}</td>;
}

const keys = ["a", "b", "c"] as const;

export function PlanTable() {
  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-ink align-bottom">
              <th scope="col" className="w-[40%] px-4 py-4 text-sm font-medium text-muted">
                What you get
              </th>
              {plans.map((p) => (
                <th key={p.name} scope="col" className="px-4 py-4">
                  <span className="display block text-3xl">{p.name}</span>
                  <span className="block text-sm font-normal text-muted">{p.price} a month</span>
                </th>
              ))}
            </tr>
          </thead>
          {planTable.map((g) => (
            <tbody key={g.group}>
              <tr>
                <th scope="colgroup" colSpan={4} className="display px-4 pb-2 pt-9 text-2xl">
                  {g.group}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.f} className="border-t border-line align-top">
                  <th scope="row" className="px-4 py-4 font-normal">
                    {r.f}
                  </th>
                  <Cell v={r.a} />
                  <Cell v={r.b} />
                  <Cell v={r.c} />
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      <div className="space-y-4 md:hidden">
        {plans.map((p, i) => (
          <details key={p.name} className="group border-t-2 border-ink" open={i === 1}>
            <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <span className="display text-3xl">{p.name}</span>
              <span className="text-muted">
                {p.price} a month <span aria-hidden className="group-open:hidden">+</span>
                <span aria-hidden className="hidden group-open:inline">–</span>
              </span>
            </summary>
            {planTable.map((g) => {
              const rows = g.rows.filter((r) => r[keys[i]]);
              if (rows.length === 0) return null;
              return (
                <div key={g.group} className="pb-5">
                  <p className="display text-xl">{g.group}</p>
                  <ul className="mt-2">
                    {rows.map((r) => (
                      <li key={r.f} className="border-t border-line py-3">
                        {r.f}
                        {r[keys[i]] !== "Yes" && (
                          <span className="block font-medium">{r[keys[i]]}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </details>
        ))}
      </div>
    </>
  );
}
