"use client";

import { useEffect, useRef } from "react";
import { parts } from "@/lib/b2b";

// The three steps. On a desktop the three papers start in the envelope and are dealt out
// to their steps as the section scrolls into view. On a phone, or with motion turned off,
// they simply sit in place. The papers are made-up examples.
const deal = [
  { dx: "calc(100% + 2.5rem)", rot: "-8deg" },
  { dx: "0px", rot: "3deg" },
  { dx: "calc(-100% - 2.5rem)", rot: "9deg" },
];

function Paper({ i }: { i: number }) {
  const label = ["Example search", "Example visit", "Example reply"][i];
  return (
    <div className="min-h-[11rem] rounded-sm bg-[oklch(0.985_0.008_85)] px-5 py-5 shadow-[0_14px_30px_-16px_rgba(60,25,5,0.5)]">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
        {label}
      </p>
      {i === 0 && (
        <>
          <p className="mt-3 text-muted">&ldquo;best fractional CFO for logistics companies&rdquo;</p>
          <p className="mt-3 border-t border-black/10 pt-3 text-xl font-semibold leading-snug">
            Your firm, named in the answer
          </p>
        </>
      )}
      {i === 1 && (
        <>
          <p className="mt-3 text-2xl font-semibold tracking-tight">Westline Freight</p>
          <p className="mt-3 border-t border-black/10 pt-3 text-muted">
            Viewed Fractional CFO services. Opening a second warehouse.
          </p>
        </>
      )}
      {i === 2 && (
        <p className="serif-accent mt-4 text-3xl leading-tight">
          &ldquo;That would help. Are you free Thursday afternoon?&rdquo;
        </p>
      )}
    </div>
  );
}

export function EnvelopeSteps() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.5)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="mt-10 lg:mt-16">
      <ol className="relative grid gap-x-10 gap-y-12 lg:grid-cols-3">
        {/* The envelope the papers start in. It fades as they are dealt out, so it leaves no gap. Desktop only. */}
        <li
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 hidden h-44 w-72 -translate-x-1/2 rounded-md bg-[oklch(0.5_0.17_36)] lg:block"
          style={{ opacity: "calc(1 - var(--p, 1) * 1.6)" }}
        />
        <li
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-16 z-20 hidden h-28 w-72 -translate-x-1/2 rounded-b-md bg-accent lg:block"
          style={{
            opacity: "calc(1 - var(--p, 1) * 1.6)",
            clipPath: "polygon(0 0, 30% 46%, 43% 28%, 57% 28%, 70% 46%, 100% 0, 100% 100%, 0 100%)",
          }}
        />
        {parts.map((w, i) => (
          <li key={w.verb}>
            <div
              className="deal relative z-10"
              style={{ "--dx": deal[i].dx, "--dy": "0.75rem", "--rot": deal[i].rot } as React.CSSProperties}
            >
              <Paper i={i} />
            </div>
            <p className="display mt-7 text-2xl text-accent-text">0{i + 1}</p>
            <h3 className="display mt-1 text-5xl">{w.verb}</h3>
            <p className="mt-3 text-lg text-muted">{w.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
