// The layout of one buying signal, as it appears in the weekly list. The details are made up, and
// the section heading presents it as what one looks like. Dark, so it stands apart from the page.
const facts = [
  ["Source", "Opening announcement"],
  ["When", "Opens next month"],
  ["Fits", "Commercial cleaning"],
  ["Not known yet", "Whether a cleaning contract is in place"],
];

export function OpportunityCard() {
  return (
    <article className="rounded-3xl bg-ink p-6 text-white shadow-[0_24px_60px_-28px_oklch(0.23_0.02_60/0.7)] sm:p-8">
      <h3 className="text-3xl font-semibold tracking-tight">New office opening, Phoenix, AZ</h3>
      <p className="mt-3 text-lg text-white/75">
        A 40-person company is moving into a new space, so it will need regular cleaning.
      </p>
      <dl className="mt-5">
        {facts.map(([k, v]) => (
          <div key={k} className="grid gap-x-6 border-t border-white/20 py-3 sm:grid-cols-[9rem_1fr]">
            <dt className="text-white/70">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 rounded-2xl bg-accent-bright p-5 text-accent-ink">
        <p className="font-semibold">Suggested next step</p>
        <p className="mt-1">Email the office manager and offer a walkthrough before opening day.</p>
      </div>
    </article>
  );
}
