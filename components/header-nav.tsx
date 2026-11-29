"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The grader is an ad landing page: it shows the logo and one button, no menu.
export function HeaderNav({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  if (pathname === "/grader") return null;
  return (
    <nav className="hidden items-center gap-7 text-sm text-muted lg:flex">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="transition hover:text-foreground">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
