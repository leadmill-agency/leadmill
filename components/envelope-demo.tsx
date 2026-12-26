"use client";

import { useState } from "react";

// The hero demonstration: one made-up project, followed from the permit to the site visit.
// Every firm, person and message here is invented and labelled "Example".
const examples = [
  {
    key: "hvac",
    label: "HVAC",
    firm: "Medical office opening",
    location: "Plano, TX",
    found: "Mechanical permit, filed this week",
    unknown: "Who will maintain the system",
    to: "Dana, facilities manager",
    subject: "Maintenance for your new office",
    body: "Hi Dana, I saw that your new medical office in Plano is close to opening. Do you have someone to look after the heating and cooling? If it would help, we can walk the site and send a maintenance price.",
    reply: "Not yet. Can you come by this week?",
    meeting: "Site visit, Thursday 2:00pm",
  },
  {
    key: "plumbing",
    label: "Plumbing",
    firm: "Restaurant buildout",
    location: "Tampa, FL",
    found: "Building permit, filed last week",
    unknown: "Whether a plumber has been chosen",
    to: "Luis, general contractor",
    subject: "Plumbing for the Tampa restaurant",
    body: "Hi Luis, I saw the permit for your restaurant buildout in Tampa. Have you picked a plumber? If it would help, we can look at the plans and send a price.",
    reply: "Good timing. Let's talk.",
    meeting: "Plan review, Tuesday 9:00am",
  },
  {
    key: "landscaping",
    label: "Landscaping",
    firm: "Office park sold",
    location: "Raleigh, NC",
    found: "Property sale, recorded this month",
    unknown: "Whether the new owner is keeping the crew",
    to: "Karen, property manager",
    subject: "Grounds at the office park",
    body: "Hi Karen, I saw that the office park has a new owner. Are you looking at the grounds contract? If it would help, we can walk the property and send a bid.",
    reply: "Yes, send me a time.",
    meeting: "Property walk, Friday 10:00am",
  },
  {
    key: "electrical",
    label: "Electrical",
    firm: "Tenant buildout",
    location: "Denver, CO",
    found: "Tenant improvement permit, filed Monday",
    unknown: "Who is doing the electrical work",
    to: "Marcus, project manager",
    subject: "Electrical for the Denver buildout",
    body: "Hi Marcus, I saw the permit for your new space in Denver. Has the electrical work been awarded? If it would help, we can review the drawings and send a price.",
    reply: "Not yet. Can you come by this week?",
    meeting: "Walkthrough, Wednesday 1:30pm",
  },
  {
    key: "cleaning",
    label: "Commercial cleaning",
    firm: "New office opening",
    location: "Phoenix, AZ",
    found: "Opening announced for next month",
    unknown: "Whether a cleaning contract is in place",
    to: "Priya, office manager",
    subject: "Cleaning for your new office",
    body: "Hi Priya, I saw that your new Phoenix office opens next month. Do you have a cleaning company in place? If it would help, we can walk the space with you and send a price.",
    reply: "Good timing. Let's talk.",
    meeting: "Walkthrough, Tuesday 10:00am",
  },
  {
    key: "painting",
    label: "Painting",
    firm: "Hotel rebrand",
    location: "Nashville, TN",
    found: "New brand announced last week",
    unknown: "Whether the painting is out to bid",
    to: "Joel, general manager",
    subject: "Painting for the rebrand",
    body: "Hi Joel, I saw that the hotel is changing brands. Is the repainting out to bid yet? If it would help, we can walk the building and send an estimate.",
    reply: "Yes, send me a time.",
    meeting: "Site visit, Monday 11:00am",
  },
  {
    key: "roofing",
    label: "Roofing",
    firm: "Warehouse sold",
    location: "Oklahoma City, OK",
    found: "Building sale, recorded last week",
    unknown: "The age of the roof",
    to: "Renee, asset manager",
    subject: "Roof on the new warehouse",
    body: "Hi Renee, I saw that you just bought the warehouse in Oklahoma City. Has anyone inspected the roof? If it would help, we can inspect it and send you photos and a report.",
    reply: "Not yet. Can you come by this week?",
    meeting: "Roof inspection, Thursday 9:30am",
  },
  {
    key: "equipment",
    label: "Equipment repair",
    firm: "Plant adding a shift",
    location: "Toledo, OH",
    found: "Hiring for a second shift",
    unknown: "Who services the machines today",
    to: "Owen, plant manager",
    subject: "Service for the second shift",
    body: "Hi Owen, I saw that you are adding a second shift in Toledo. Is your service cover set up for the extra hours? If it would help, we can look at the line and suggest a service plan.",
    reply: "Good timing. Let's talk.",
    meeting: "Plant visit, Wednesday 8:00am",
  },
  {
    key: "printing",
    label: "Commercial printing",
    firm: "Clinic group rebrand",
    location: "Columbus, OH",
    found: "New name announced this month",
    unknown: "Whether the print work is assigned",
    to: "Tess, marketing manager",
    subject: "Print for the new name",
    body: "Hi Tess, I saw that your clinics are changing name. Do you have a printer lined up? If it would help, we can quote the whole set and send samples.",
    reply: "Yes, send me a time.",
    meeting: "Quote call, Tuesday 3:00pm",
  },
  {
    key: "concrete",
    label: "Concrete",
    firm: "Parking lot expansion",
    location: "Boise, ID",
    found: "Site plan, submitted last week",
    unknown: "Whether the concrete work is awarded",
    to: "Neil, developer",
    subject: "Concrete for the parking lot",
    body: "Hi Neil, I saw the site plan for your parking lot in Boise. Has the concrete work been awarded? If it would help, we can review the plan and send a bid.",
    reply: "Not yet. Can you come by this week?",
    meeting: "Site visit, Friday 8:30am",
  },
];

const stages = ["Buying signal", "Your email", "Their reply", "The meeting"];
const next = ["See the draft", "Approve and send", "See what happens next", "Start again"];

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-black/10 py-3">
      <dt className="shrink-0 text-black/55">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}

export function EnvelopeDemo() {
  const [which, setWhich] = useState(0);
  const [stage, setStage] = useState(0);
  const ex = examples[which];

  return (
    <div>
      <div
        className="tilt relative mx-auto max-w-md pt-2 lg:max-w-none"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const el = e.currentTarget;
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          el.style.setProperty("--ry", `${(nx * 7).toFixed(2)}deg`);
          el.style.setProperty("--rx", `${(-ny * 6).toFixed(2)}deg`);
          el.style.setProperty("--px", `${(-nx * 10).toFixed(1)}px`);
          el.style.setProperty("--py", `${(-ny * 8).toFixed(1)}px`);
        }}
        onPointerLeave={(e) => {
          const el = e.currentTarget;
          for (const v of ["--rx", "--ry", "--px", "--py"]) el.style.removeProperty(v);
        }}
      >
        {/* Envelope back */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 top-20 rounded-md bg-[oklch(0.5_0.17_36)]" />

        {/* The card */}
        <div className="tilt-card relative z-10 mx-4 -rotate-1 rounded-sm bg-[oklch(0.985_0.008_85)] px-6 pb-28 pt-6 text-[oklch(0.2_0.01_60)] shadow-[0_18px_40px_-18px_rgba(60,25,5,0.55)] sm:mx-7 sm:px-8 sm:pt-7">
          {/* Paper clip */}
          <svg
            aria-hidden
            viewBox="0 0 24 60"
            className="absolute -top-5 right-8 h-14 w-6 rotate-6 text-black/35"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M6 22v24a6 6 0 0 0 12 0V12a4 4 0 0 0-8 0v30a2 2 0 0 0 4 0V20" />
          </svg>

          <div aria-live="polite" className="min-h-[15.5rem]">
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-accent-text">
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
              {stages[stage]}
            </p>

            {stage === 0 && (
              <div key={`v${which}`} className="rise">
                <p className="mt-3 text-3xl font-semibold tracking-tight">{ex.firm}</p>
                <dl className="mt-4">
                  <Row k="Location" v={ex.location} />
                  <Row k="Found" v={ex.found} />
                  <Row k="Not known" v={ex.unknown} />
                </dl>
              </div>
            )}

            {stage === 1 && (
              <div key={`d${which}`} className="rise">
                <dl className="mt-3">
                  <div className="flex gap-3 py-1">
                    <dt className="text-black/55">To</dt>
                    <dd className="font-medium">
                      {ex.to}
                    </dd>
                  </div>
                  <div className="flex gap-3 py-1">
                    <dt className="text-black/55">Subject</dt>
                    <dd className="font-medium">{ex.subject}</dd>
                  </div>
                </dl>
                <p className="mt-3 border-t border-black/10 pt-3 leading-relaxed">{ex.body}</p>
                <p className="mt-2 text-sm text-black/55">Nothing is sent until you approve it.</p>
              </div>
            )}

            {stage === 2 && (
              <div key={`r${which}`} className="rise">
                <p className="mt-3 text-sm text-black/55">
                  From {ex.to}
                </p>
                <p className="serif-accent mt-4 text-4xl leading-tight sm:text-[2.6rem]">
                  &ldquo;{ex.reply}&rdquo;
                </p>
                <p className="mt-4 text-sm text-black/55">Passed to your sales rep.</p>
              </div>
            )}

            {stage === 3 && (
              <div key={`m${which}`} className="rise">
                <p className="mt-3 text-3xl font-semibold tracking-tight">{ex.meeting}</p>
                <dl className="mt-4">
                  <Row k="With" v={ex.to} />
                  <Row k="On" v="Your calendar" />
                  <Row k="Who takes it" v="Your sales rep" />
                </dl>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setStage((s) => (s + 1) % stages.length)}
            className="btn-primary mt-4 inline-flex items-center gap-3"
          >
            {next[stage]} <span aria-hidden>→</span>
          </button>
        </div>

        {/* Envelope front pocket */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 rounded-b-md bg-accent"
          style={{ clipPath: "polygon(0 0, 30% 46%, 43% 28%, 57% 28%, 70% 46%, 100% 0, 100% 100%, 0 100%)" }}
        />
      </div>

      {/* The four steps. Equal-width labelled buttons, so each one is easy to hit on a phone. */}
      <ol className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 lg:max-w-none" aria-label="Steps in the example">
        {stages.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => setStage(i)}
              aria-current={i === stage ? "step" : undefined}
              className="group flex min-h-16 w-full flex-col text-left"
            >
              <span
                aria-hidden
                className={`h-1.5 w-full rounded-full transition-colors ${
                  i <= stage ? "bg-accent" : "bg-foreground/20 group-hover:bg-foreground/40"
                }`}
              />
              <span
                className={`mt-2 text-[0.95rem] leading-tight transition-colors sm:text-base ${
                  i === stage ? "font-semibold" : "text-muted group-hover:text-foreground"
                }`}
              >
                {s}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <label className="mx-auto mt-3 flex max-w-md items-center gap-3 lg:max-w-none">
        <span className="shrink-0 text-muted">Example for</span>
        <select
          value={which}
          onChange={(e) => {
            setWhich(Number(e.target.value));
            setStage(0);
          }}
          className="min-h-12 w-full rounded-[10px] border border-line bg-background px-3 text-lg font-medium text-foreground"
        >
          {examples.map((x, i) => (
            <option key={x.key} value={i}>
              {x.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
