"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RankRow, Report, Rival, ShopCard } from "@/lib/grader";
import { Stars } from "@/components/grader-report";

/** What has arrived from the server so far. */
export type Live = { shop?: ShopCard; aiQuestions?: string[]; rivals?: Rival[]; ranks?: RankRow[]; report?: Report };

// Each step stays up for at least `ms`, and does not end until the data it shows has arrived.
type StepId = "find" | "map" | "listing" | "searches" | "ai" | "site" | "score";
const STEPS: { id: StepId; first: string; rest: string; ms: number; needs: keyof Live }[] = [
  { id: "find", first: "Finding", rest: "your shop on Google", ms: 4000, needs: "shop" },
  { id: "map", first: "Scanning", rest: "the sign shops near you", ms: 6500, needs: "rivals" },
  { id: "listing", first: "Reading", rest: "your Google listing", ms: 5000, needs: "shop" },
  { id: "searches", first: "Running", rest: "the searches buyers type", ms: 7500, needs: "ranks" },
  { id: "ai", first: "Asking", rest: "ChatGPT who it recommends", ms: 6000, needs: "report" },
  { id: "site", first: "Opening", rest: "your website on a phone", ms: 5500, needs: "report" },
  { id: "score", first: "Adding up", rest: "your score", ms: 3500, needs: "report" },
];
/** The AI step only plays when the server says it is asking the AI. */
const stepsFor = (live: Live) => STEPS.filter((s) => s.id !== "ai" || (live.aiQuestions?.length ?? 0) > 0);

// ---------- The map ----------

const TILE = 256;
/** Latitude and longitude to pixels on the whole-world map at one zoom level (Web Mercator). */
function toWorld(lat: number, lng: number, zoom: number): [number, number] {
  const size = TILE * 2 ** zoom;
  const sin = Math.sin((lat * Math.PI) / 180);
  return [((lng + 180) / 360) * size, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size];
}

function ScanMap({ shop, rivals, dim }: { shop?: ShopCard; rivals?: Rival[]; dim: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number]>([0, 0]);
  const [tilesOff, setTilesOff] = useState(false);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setSize([el.clientWidth, el.clientHeight]);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const [w, h] = size;
  const others = (rivals ?? []).filter((r) => !r.you);

  // Close in on the shop first; once the nearby shops are known, pull back until most of them fit.
  let zoom = 13;
  if (shop && others.length && w) {
    for (zoom = 13; zoom > 9; zoom--) {
      const [cx, cy] = toWorld(shop.lat, shop.lng, zoom);
      const inside = others.filter((r) => {
        const [x, y] = toWorld(r.lat, r.lng, zoom);
        return Math.abs(x - cx) < w * 0.44 && Math.abs(y - cy) < h * 0.36;
      }).length;
      if (inside >= others.length * 0.8) break;
    }
  }

  const tiles: { key: string; src: string; left: number; top: number }[] = [];
  let center: [number, number] = [0, 0];
  if (shop && w) {
    center = toWorld(shop.lat, shop.lng, zoom);
    const left = center[0] - w / 2;
    const top = center[1] - h / 2;
    const max = 2 ** zoom;
    for (let tx = Math.floor(left / TILE); tx * TILE < left + w; tx++) {
      for (let ty = Math.floor(top / TILE); ty * TILE < top + h; ty++) {
        if (ty < 0 || ty >= max) continue;
        const x = ((tx % max) + max) % max;
        tiles.push({ key: `${zoom}/${x}/${ty}`, src: `https://tile.openstreetmap.org/${zoom}/${x}/${ty}.png`, left: tx * TILE - left, top: ty * TILE - top });
      }
    }
  }
  const place = (lat: number, lng: number) => {
    const [x, y] = toWorld(lat, lng, zoom);
    return { left: x - center[0] + w / 2, top: y - center[1] + h / 2 };
  };

  return (
    <div
      ref={box}
      aria-hidden
      className={`absolute inset-0 overflow-hidden transition-opacity duration-700 ${dim ? "opacity-25" : "opacity-100"}`}
      // If the map pictures do not load, a plain grid stands in for the streets.
      style={{ backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)", backgroundSize: "64px 64px" }}
    >
      {!tilesOff && (
        <div key={zoom} className="scan-fade absolute inset-0 bg-panel" style={{ filter: "grayscale(1) contrast(0.82) brightness(1.1)", opacity: 0.75 }}>
          {tiles.map((t) => (
            // Map pictures come straight from OpenStreetMap, 256 px each; next/image would only get in the way.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={t.key} src={t.src} alt="" width={TILE} height={TILE} className="absolute max-w-none select-none" style={{ left: t.left, top: t.top }} onError={() => setTilesOff(true)} draggable={false} />
          ))}
        </div>
      )}
      {shop && w > 0 && (
        <>
          {others.map((r, i) => {
            const at = place(r.lat, r.lng);
            if (at.left < -20 || at.left > w + 20 || at.top < -20 || at.top > h + 20) return null;
            return (
              <span key={r.position} className="scan-pin absolute flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-danger bg-background" style={{ ...at, animationDelay: `${0.4 + i * 0.28}s` }}>
                <span className="h-2 w-2 rounded-full bg-danger" />
              </span>
            );
          })}
          <span className="scan-ping absolute h-24 w-24 rounded-full bg-accent-bright" style={{ left: w / 2, top: h / 2 }} />
          <span className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: w / 2, top: h / 2 }}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-lg">
              <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor">
                <path d="M10 1.5a6 6 0 0 0-6 6c0 4.2 6 11 6 11s6-6.800 6-11a6 6 0 0 0-6-6Zm0 8.300a2.300 2.300 0 1 1 0-4.600 2.300 2.300 0 0 1 0 4.600Z" />
              </svg>
            </span>
            <span className="mt-1.5 max-w-[14rem] truncate rounded-md bg-background/90 px-2 py-0.5 text-sm font-semibold shadow-sm">{shop.name}</span>
          </span>
        </>
      )}
      {!tilesOff && shop && (
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="absolute bottom-1 right-2 rounded bg-background/80 px-1.5 text-[11px] text-muted">
          © OpenStreetMap
        </a>
      )}
    </div>
  );
}

// ---------- The cards shown over the map ----------

const card = "scan-pop mx-auto w-full max-w-md rounded-2xl border border-line bg-background p-6 text-left shadow-[0_18px_50px_-20px_oklch(0.23_0.02_262/0.35)]";

function Tick({ on }: { on: boolean }) {
  return on ? (
    <span aria-hidden className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
      ✓
    </span>
  ) : (
    <span aria-hidden className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-panel-2 border-t-ink" />
  );
}

/** Counts 0, 1, 2… up to `to`, one step every `every` ms, starting over when the step is shown again. */
function useCount(to: number, every: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (to <= 0) return;
    const id = setInterval(() => setN((v) => (v >= to ? v : v + 1)), every);
    return () => clearInterval(id);
  }, [to, every]);
  return Math.min(n, to);
}

function ListingStep({ shop }: { shop: ShopCard }) {
  const facts = [
    `${shop.reviews} review${shop.reviews === 1 ? "" : "s"}`,
    shop.photos >= 10 ? "10 or more photos" : `${shop.photos} photo${shop.photos === 1 ? "" : "s"}`,
    shop.hasHours ? "Opening hours listed" : "No opening hours listed",
    shop.phone ? "Phone number listed" : "No phone number listed",
    shop.website ? "Website linked" : "No website linked",
  ];
  const done = useCount(facts.length, 750);
  return (
    <div className={card}>
      <p className="text-2xl font-semibold leading-tight">{shop.name}</p>
      <p className="mt-1 text-muted">{shop.address.replace(/, USA$/, "")}</p>
      <p className="mt-3">
        <Stars rating={shop.rating} />
      </p>
      <ul className="mt-5 grid gap-2.5 border-t border-line pt-5">
        {facts.map((f, i) => (
          <li key={f} className={`flex items-center gap-3 ${i > done ? "invisible" : ""}`}>
            <Tick on={i < done} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SearchStep({ ranks }: { ranks: RankRow[] }) {
  const done = useCount(ranks.length, 800);
  return (
    <div className={card}>
      <ul className="grid gap-3">
        {ranks.map((r, i) => (
          <li key={r.search} className={`flex items-center gap-3 ${i > done ? "invisible" : ""}`}>
            <Tick on={i < done} />
            <span className="min-w-0 flex-1 truncate font-medium">&ldquo;{r.search}&rdquo;</span>
            {i < done && (
              <span
                className={`scan-pop shrink-0 rounded-md px-2.5 py-1 text-sm font-semibold ${
                  r.position === null ? "bg-danger text-white" : r.position <= 3 ? "bg-good text-white" : r.position <= 10 ? "bg-accent-bright text-accent-ink" : "bg-danger/10 text-danger ring-1 ring-inset ring-danger/40"
                }`}
              >
                {r.position ? `#${r.position}` : "Not in top 20"}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SITE_QUESTIONS = ["Is it fast on a phone?", "Can a buyer call you in one tap?", "Is there a quote form?", "Does it say which signs you make?", "Can Google read it?"];

function SiteStep({ shop }: { shop: ShopCard }) {
  const done = useCount(SITE_QUESTIONS.length, 950);
  const host = shop.website?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
  return (
    <div className={`${card} !p-0`}>
      <div className="flex items-center gap-2 rounded-t-2xl border-b border-line bg-panel px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-panel-2" />
          ))}
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-background px-3 py-1 text-center text-sm text-muted">{host ?? "No website on your Google listing"}</span>
      </div>
      <ul className="grid gap-2.5 p-6">
        {host ? (
          SITE_QUESTIONS.map((q, i) => (
            <li key={q} className={`flex items-center gap-3 ${i > done ? "invisible" : ""}`}>
              <Tick on={i < done} />
              <span>{q}</span>
            </li>
          ))
        ) : (
          <li>Google shows no website for your shop, so there is nothing to open.</li>
        )}
      </ul>
    </div>
  );
}

function AiStep({ questions }: { questions: string[] }) {
  const done = useCount(questions.length, 1700);
  return (
    <div className={card}>
      <ul className="grid gap-4">
        {questions.map((q, i) => (
          <li key={q} className={`flex items-start gap-3 ${i > done ? "invisible" : ""}`}>
            <span className="mt-0.5">
              <Tick on={i < done} />
            </span>
            <span className="font-medium leading-snug">&ldquo;{q}&rdquo;</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ScoreStep() {
  return (
    <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-background shadow-[0_18px_50px_-20px_oklch(0.23_0.02_262/0.35)]">
      <span className="block h-36 w-36 animate-spin rounded-full border-[10px] border-panel-2 border-t-accent-bright" />
    </div>
  );
}

// ---------- The waiting screen ----------

export function Scan({ live, name, onDone }: { live: Live; name: string; onDone: () => void }) {
  const [{ at, inStep }, setClock] = useState({ at: 0, inStep: 0 });
  // The timer below runs for the whole screen, so it reads the newest data and callback through refs.
  const liveRef = useRef(live);
  const doneRef = useRef(onDone);
  useEffect(() => {
    liveRef.current = live;
    doneRef.current = onDone;
  }, [live, onDone]);

  useEffect(() => {
    let step = 0;
    let entered = Date.now();
    const id = setInterval(() => {
      const now = Date.now();
      const steps = stepsFor(liveRef.current);
      if (now - entered >= steps[step].ms && liveRef.current[steps[step].needs] !== undefined) {
        if (step === steps.length - 1) {
          clearInterval(id);
          doneRef.current();
          return;
        }
        step++;
        entered = now;
      }
      setClock({ at: step, inStep: now - entered });
    }, 200);
    return () => clearInterval(id);
  }, []);

  const steps = stepsFor(live);
  const step = steps[Math.min(at, steps.length - 1)];
  const ready = live[step.needs] !== undefined;
  const left = steps.slice(at + 1).reduce((sum, s) => sum + s.ms, 0) + Math.max(0, step.ms - inStep);
  const overdue = inStep >= step.ms && !ready;
  const onMap = step.id === "find" || step.id === "map";
  const others = (live.rivals ?? []).filter((r) => !r.you).length;
  const found = useCount(step.id === "map" ? others : 0, 280);

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-panel">
      <ScanMap shop={live.shop} rivals={step.id === "find" ? undefined : live.rivals} dim={!onMap} />

      <div className="relative z-10 px-4 pt-6 text-center sm:px-6 sm:pt-8" role="status" aria-live="polite">
        <div className="relative mx-auto flex max-w-5xl items-center justify-center">
          <ol aria-label={`Step ${at + 1} of ${steps.length}`} className="flex items-center gap-2">
            {steps.map((s, i) => (
              <li key={s.rest} className={`rounded-full transition-all duration-500 ${i < at ? "h-2 w-2 bg-ink" : i === at ? "h-2.5 w-7 bg-accent-bright" : "h-2 w-2 bg-ink/15"}`} />
            ))}
          </ol>
          <p className="absolute right-0 hidden text-sm text-muted sm:block">{overdue ? "Almost done" : `About ${Math.max(1, Math.ceil(left / 1000))} seconds`}</p>
        </div>
        <h1 className="mx-auto mt-5 max-w-xl text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
          <span className="scan-word">{step.first}</span> {step.rest}
        </h1>
        <p className="mt-1.5 text-muted sm:hidden">{overdue ? "Almost done" : `About ${Math.max(1, Math.ceil(left / 1000))} seconds`}</p>
        <p className="sr-only">Grading {name}. Keep this page open.</p>
      </div>

      <div key={step.id} className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
        {step.id === "listing" && live.shop && <ListingStep shop={live.shop} />}
        {step.id === "searches" && live.ranks && <SearchStep ranks={live.ranks} />}
        {step.id === "ai" && live.aiQuestions && <AiStep questions={live.aiQuestions} />}
        {step.id === "site" && live.shop && <SiteStep shop={live.shop} />}
        {step.id === "score" && <ScoreStep />}
      </div>

      <div className="relative z-10 px-4 pb-8 text-center sm:px-6">
        {step.id === "map" && live.rivals && (
          <p className="scan-pop mx-auto inline-block rounded-full bg-background/95 px-5 py-2.5 text-lg font-semibold shadow-sm">
            {found} sign shop{found === 1 ? "" : "s"} found near you
          </p>
        )}
        <p className="mt-4 text-sm text-muted">
          <span className="rounded-md bg-panel/85 px-2 py-1 [box-decoration-break:clone]">Keep this page open. Your report shows up here when it is done.</span>
        </p>
      </div>
    </section>
  );
}
