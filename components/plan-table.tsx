import { planTable, plans } from "@/lib/b2b";

// Every feature in every plan, line by line. The rows come from lib/b2b.ts.
function Cell({ v }: { v: string }) {
  if (!v) {
    return (
      <td className="px-4 py-3.5 text-muted/60">
        <span aria-hidden>–</span>
        <span className="sr-only">Not included</span>
      </td>
    );
  }
  if (v === "Yes") {
    return (
      <td className="px-4 py-3.5">
        <span
          aria-hidden
          className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-bright text-[0.65rem] font-bold text-accent-ink"
        >
          ✓
        </span>
        <span className="sr-only">Included</span>
      </td>
    );
  }
  return <td className="px-4 py-3.5 font-medium">{v}</td>;
}

export function PlanTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-background">
      <table className="w-full min-w-[46rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-ink align-bottom">
            <th scope="col" className="w-[40%] px-4 py-4 text-sm font-medium text-muted">
              What you get
            </th>
            {plans.map((p) => (
              <th key={p.name} scope="col" className="px-4 py-4">
                <span className="display block text-2xl">{p.name}</span>
                <span className="block text-sm font-normal text-muted">{p.price} a month</span>
              </th>
            ))}
          </tr>
        </thead>
        {planTable.map((g) => (
          <tbody key={g.group}>
            <tr className="border-t border-line bg-panel">
              <th scope="colgroup" colSpan={4} className="px-4 py-2.5 text-sm font-semibold">
                {g.group}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.f} className="border-t border-line align-top">
                <th scope="row" className="px-4 py-3.5 font-normal">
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
  );
}
