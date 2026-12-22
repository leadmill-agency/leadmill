"use client";

// MOCKUP ONLY (Rameel, 2026-12-22: "i just want to see what it looks like").
// Pro-Tech is real. Every other person, firm and figure here is a placeholder and must not go live.
import { useEffect, useState } from "react";

const stock = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

const people = [
  {
    name: "Pro-Tech Staffing",
    firm: "Industrial staffing, Texas",
    stat: "4.5x",
    label: "visits from Google",
    since: "With Leadmill since 2026",
    img: "/cases/protech-hero.jpg",
    pos: "center 30%",
  },
  {
    name: "Dana Whitfield",
    firm: "Whitfield Supply Chain Search",
    stat: "6",
    label: "booked calls in month one",
    since: "With Leadmill since 2027",
    img: stock("1573496359142-b8d87734a5a2"),
    pos: "center 20%",
  },
  {
    name: "Marcus Hale",
    firm: "Hale & Finch CPAs",
    stat: "31",
    label: "firms named in the first week",
    since: "With Leadmill since 2027",
    img: stock("1560250097-0b93528c311a"),
    pos: "center 15%",
  },
  {
    name: "Priya Raman",
    firm: "Northgate IT Services",
    stat: "$84K",
    label: "in new contracts",
    since: "With Leadmill since 2027",
    img: stock("1580489944761-15a19d654956"),
    pos: "center 20%",
  },
  {
    name: "Tom Becker",
    firm: "Becker Fractional CFO",
    stat: "9 days",
    label: "to the first conversation",
    since: "With Leadmill since 2027",
    img: stock("1519085360753-af0119f7cbe7"),
    pos: "center 20%",
  },
  {
    name: "Elena Ortiz",
    firm: "Brightline HR Consulting",
    stat: "3",
    label: "new clients in 60 days",
    since: "With Leadmill since 2027",
    img: stock("1573497019940-1c28c88b4f3e"),
    pos: "center 20%",
  },
];

export function MockResults() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % people.length), 4500);
    return () => clearInterval(t);
  }, [paused]);
  const p = people[i];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-[22rem] overflow-hidden rounded-3xl bg-ink shadow-xl sm:h-[30rem]">
        {people.map((q, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={q.name}
            src={q.img}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            style={{ objectPosition: q.pos, opacity: n === i ? 1 : 0 }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
        <div className="absolute left-5 top-5 rounded-xl border border-white/40 bg-white/75 px-5 py-3 backdrop-blur sm:left-10 sm:top-10">
          <p className="display text-5xl text-ink sm:text-6xl">{p.stat}</p>
          <p className="mt-1 text-sm font-medium text-ink/80">{p.label}</p>
        </div>
        <div className="absolute bottom-5 right-5 text-right text-white sm:bottom-8 sm:right-10">
          <p className="text-2xl font-medium">{p.name}</p>
          <p className="underline underline-offset-4">{p.firm}</p>
          <p className="mt-3 text-sm text-white/85">{p.since}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-3 overflow-x-auto pb-2 sm:gap-5">
        {people.map((q, n) => (
          <button
            key={q.name}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show ${q.name}`}
            aria-pressed={n === i}
            className={`h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-[3px] transition sm:h-24 sm:w-24 ${
              n === i ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={q.img}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: q.pos }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
