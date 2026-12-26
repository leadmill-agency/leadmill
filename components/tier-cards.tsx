import Link from "next/link";
import { tiers } from "@/lib/commercial";

// The four plan cards. Each line starts with the outcome, then what you get.
export function TierCards() {
  return (
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {tiers.map((p) => {
          const dim = p.featured ? "text-white/75" : "text-muted";
          return (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl p-6 ${
                p.featured ? "bg-ink text-white" : "border border-line bg-background"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="display text-4xl">{p.name}</h3>
                {p.tag && (
                  <span
                    className={`rounded-md px-2.5 py-1 text-sm font-semibold ${
                      p.featured ? "bg-accent-bright text-accent-ink" : "border border-ink/30 text-muted"
                    }`}
                  >
                    {p.tag}
                  </span>
                )}
              </div>
              <p className={`mt-2 md:min-h-[3.5rem] ${dim}`}>{p.blurb}</p>
              <p className="display mt-4 text-6xl">
                {p.price}
                <span className={`text-xl ${dim}`}> a month</span>
              </p>
              <div className={`mt-6 border-t pt-5 ${p.featured ? "border-white/20" : "border-line"}`}>
                {p.lead && <p className="mb-3 font-semibold">{p.lead}</p>}
                <ul className="grid gap-4">
                  {p.items.map((i) => (
                    <li key={i.t}>
                      <span className="font-semibold">{i.t}</span>
                      <span className={`block ${dim}`}>{i.d[0].toUpperCase() + i.d.slice(1)}.</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-8">
                <Link
                  href={p.cta.href}
                  className={
                    p.featured
                      ? "block rounded-[10px] bg-white px-5 py-3.5 text-center font-medium text-ink transition hover:opacity-90"
                      : "btn-secondary block w-full text-center"
                  }
                >
                  {p.cta.label}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
  );
}
