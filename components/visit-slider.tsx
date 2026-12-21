"use client";

import { useState } from "react";

// Before and after: the same week of visits, anonymous on the left and named on the right.
// Every firm and figure here is invented and labelled so.
const rows = [
  { where: "Houston, TX", firm: "Westline Freight", page: "Fractional CFO services", pages: "3 pages" },
  { where: "Dallas, TX", firm: "Brightwell Clinics", page: "Pricing", pages: "2 pages" },
  { where: "Austin, TX", firm: "Corvane Robotics", page: "Case study: logistics", pages: "4 pages" },
  { where: "Phoenix, AZ", firm: "Harlow Dental Group", page: "Monthly close service", pages: "2 pages" },
  { where: "Denver, CO", firm: "Ridgeline Builders", page: "About", pages: "1 page" },
];

function Layer({ named }: { named: boolean }) {
  return (
    <ul className={`h-full px-5 py-2 sm:px-8 ${named ? "bg-[oklch(0.985_0.008_85)]" : "bg-panel-2"}`}>
      {rows.map((r, i) => (
        <li
          key={r.firm}
          className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 whitespace-nowrap py-4 text-lg ${
            i > 0 ? "border-t border-black/10" : ""
          }`}
        >
          {named ? (
            <span className="truncate">
              <span className="font-semibold">{r.firm}</span>
              <span className="hidden text-muted sm:inline"> · {r.page}</span>
            </span>
          ) : (
            <span className="truncate text-muted">Unknown visitor · {r.where}</span>
          )}
          <span className="text-muted">{r.pages}</span>
        </li>
      ))}
    </ul>
  );
}

export function VisitSlider() {
  const [x, setX] = useState(42);
  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-end justify-between gap-6">
        <p>
          <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-muted">Your analytics today</span>
          <span className="display mt-1 block text-3xl sm:text-4xl">47 visits</span>
        </p>
        <p className="text-right">
          <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-accent-text">With Leadmill</span>
          <span className="display mt-1 block text-3xl sm:text-4xl">5 named firms</span>
        </p>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-line">
        <div className="overflow-hidden">
          <Layer named />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}
        >
          <Layer named={false} />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${x}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-lg text-white shadow-lg">
            ↔
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
          aria-label="Drag to compare anonymous visits with named firms"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-sm text-muted">
        Drag the handle. A made-up example: the firms and figures are invented.
      </p>
    </div>
  );
}
