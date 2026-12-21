"use client";

import { useState } from "react";

// The hero demonstration: one made-up visit, followed from the visit to the meeting.
// Every firm, person and message here is invented and labelled "Example".
const examples = [
  {
    key: "cfo",
    label: "Fractional CFOs",
    firm: "Westline Freight",
    location: "Houston, TX",
    page: "Fractional CFO services",
    news: "Opening a second warehouse in Katy",
    to: "Dana, owner",
    subject: "Your second warehouse",
    body: "Hi Dana, I saw Westline is opening a second warehouse in Katy. We helped another freight company plan its cash through the same move. The short write-up is below. Worth a call next week?",
    reply: "That would help. Are you free Thursday afternoon?",
    meeting: "Thursday, 2:00pm",
  },
  {
    key: "it",
    label: "Managed IT firms",
    firm: "Harlow Dental Group",
    location: "Phoenix, AZ",
    page: "IT support for dental practices",
    news: "Opening a fourth office",
    to: "Priya, operations director",
    subject: "Your fourth office",
    body: "Hi Priya, I saw Harlow is opening a fourth office. We set up a three-office dental group so every site ran on one system from the first day. The write-up is below. Worth a call next week?",
    reply: "Good timing. Can you do Tuesday morning?",
    meeting: "Tuesday, 10:00am",
  },
  {
    key: "recruiting",
    label: "Recruiting firms",
    firm: "Corvane Robotics",
    location: "Austin, TX",
    page: "Engineering recruiting",
    news: "Posted six engineering roles this month",
    to: "Marcus, head of engineering",
    subject: "Your six open roles",
    body: "Hi Marcus, I saw Corvane posted six engineering roles this month. We filled five controls roles for another robotics company in nine weeks. The write-up is below. Worth a call next week?",
    reply: "Yes. Send me a time on Wednesday.",
    meeting: "Wednesday, 3:30pm",
  },
];

const stages = ["Example visit", "Example draft", "Example reply", "Example meeting"];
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
                  <Row k="Page viewed" v={ex.page} />
                  <Row k="Company news" v={ex.news} />
                </dl>
              </div>
            )}

            {stage === 1 && (
              <div key={`d${which}`} className="rise">
                <dl className="mt-3">
                  <div className="flex gap-3 py-1">
                    <dt className="text-black/55">To</dt>
                    <dd className="font-medium">
                      {ex.to}, {ex.firm}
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
                  From {ex.to.split(",")[0]} at {ex.firm}
                </p>
                <p className="serif-accent mt-4 text-4xl leading-tight sm:text-[2.6rem]">
                  &ldquo;{ex.reply}&rdquo;
                </p>
                <p className="mt-4 text-sm text-black/55">Passed to you the same day.</p>
              </div>
            )}

            {stage === 3 && (
              <div key={`m${which}`} className="rise">
                <p className="mt-3 text-3xl font-semibold tracking-tight">{ex.meeting}</p>
                <dl className="mt-4">
                  <Row k="With" v={`${ex.to.split(",")[0]}, ${ex.firm}`} />
                  <Row k="On" v="Your calendar" />
                  <Row k="Who takes it" v="You" />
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

      <div className="mx-auto mt-5 flex max-w-md flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:max-w-none">
        <label className="flex items-center gap-2 text-muted">
          Example for
          <select
            value={which}
            onChange={(e) => {
              setWhich(Number(e.target.value));
              setStage(0);
            }}
            className="rounded-md border border-line bg-background px-2 py-1.5 font-medium text-foreground"
          >
            {examples.map((x, i) => (
              <option key={x.key} value={i}>
                {x.label}
              </option>
            ))}
          </select>
        </label>
        <ol className="flex items-center gap-2" aria-label="Steps in the example">
          {stages.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => setStage(i)}
                aria-label={s}
                aria-current={i === stage ? "step" : undefined}
                className={`block h-2.5 rounded-full transition-all ${i === stage ? "w-8 bg-accent" : "w-2.5 bg-foreground/25"}`}
              />
            </li>
          ))}
        </ol>
      </div>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted lg:max-w-none">
        A made-up example. The firms and people are invented.
      </p>
    </div>
  );
}
