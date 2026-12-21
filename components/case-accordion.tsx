"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Client results as panels that open. One panel is open at a time.
// Sources for every figure: Agency Signage/16_CASE_STUDIES.md.
const panels = [
  {
    key: "staffing",
    photo: "/cases/protech-hero.jpg",
    shot: null,
    alt: "A technician soldering a circuit board, from the Pro-Tech Staffing website",
    n: "4.5x",
    l: "the visits from Google",
    who: "Pro-Tech Staffing Services. We built the site and run its search.",
    detail: "457 a month in January to March 2026. Over 2,000 a month in August to October.",
    href: null,
  },
  {
    key: "class1",
    shot: null,
    photo: "/cases/class1-sign.jpg",
    alt: "Monument sign made by Class 1 Graphics",
    n: "$24,000",
    l: "in jobs from $603 in ads",
    who: "Brendan Moyer, owner of Class 1 Graphics",
    detail: "",
    href: "/results/class-1-graphics",
  },
  {
    key: "dk",
    shot: null,
    photo: "/cases/dk-install.jpg",
    alt: "DK Tint Solutions installers applying window film",
    n: "40 leads",
    l: "in his first three weeks",
    who: "Danial, owner of DK Tint Solutions",
    detail: "",
    href: "/results/dk-tint-solutions",
  },
  {
    key: "hsc",
    shot: null,
    photo: "/work/elite.jpg",
    alt: "Exterior sign made by Houston Sign Crafters",
    n: "$74,799",
    l: "in jobs from 90 days of leads",
    who: "Kashir, Houston Sign Crafters",
    detail: "",
    href: "/results/houston-sign-crafters",
  },
];

export function CaseAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mt-8 flex flex-col gap-3 lg:h-[30rem] lg:flex-row">
      {panels.map((c, i) => {
        const on = i === open;
        return (
          <li
            key={c.key}
            onMouseEnter={() => setOpen(i)}
            className={`relative overflow-hidden rounded-2xl bg-ink text-white transition-[flex-grow,height] duration-500 ease-out lg:h-auto lg:basis-0 ${
              on ? "h-96 lg:grow-[5]" : "h-24 lg:grow"
            }`}
          >
            {c.photo && (
              <Image
                src={c.photo}
                alt={c.alt}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className={`object-cover transition-opacity duration-500 ${on ? "opacity-100" : "opacity-45"}`}
              />
            )}
            {c.shot && (
              <div
                className={`absolute inset-x-4 top-4 h-[45%] overflow-hidden rounded-lg border border-white/15 ${
                  on ? "" : "hidden lg:block lg:opacity-60"
                }`}
              >
                <Image
                  src={c.shot}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              aria-expanded={on}
              className={`absolute inset-0 flex w-full flex-col justify-end px-6 pb-6 text-left ${
                c.photo ? "bg-gradient-to-t from-black/90 via-black/55 to-transparent" : ""
              }`}
            >
              <span className={`display whitespace-nowrap ${on ? "text-6xl sm:text-7xl" : "text-3xl"} ${c.photo ? "" : "text-accent-bright"}`}>
                {c.n}
              </span>
              {on && (
                <span className="rise mt-1 block">
                  <span className="block text-xl font-medium text-white/80">{c.l}</span>
                  {c.detail && <span className="mt-3 block max-w-md text-white/75">{c.detail}</span>}
                  <span className="mt-4 block text-sm text-white/75">{c.who}</span>
                </span>
              )}
            </button>
            {on && c.href && (
              <Link
                href={c.href}
                className="absolute right-5 top-5 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-ink"
              >
                Read the case study
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
