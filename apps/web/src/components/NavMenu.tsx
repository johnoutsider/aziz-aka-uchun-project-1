"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { path: string; label: string };

export function NavMenu({ locale, items, menuLabel }: { locale: string; items: Item[]; menuLabel: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Shaffof sarlavha faqat bosh sahifada: ichki sahifalarda html ga "inner" sinfi qo‘yiladi
  useEffect(() => {
    document.documentElement.classList.toggle("inner", pathname !== `/${locale}` && pathname !== `/${locale}/`);
  }, [pathname, locale]);
  return (
    <>
      <nav className={`menu ${open ? "open" : ""}`}>
        {items.map((n) => {
          const href = `/${locale}${n.path}`;
          const active = !n.path.includes("#") && pathname.startsWith(href);
          return (
            <Link key={n.path} href={href} className={active ? "cur" : ""} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          );
        })}
      </nav>
      <button className="burger" aria-label={menuLabel} aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>
    </>
  );
}
