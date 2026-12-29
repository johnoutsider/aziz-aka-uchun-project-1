"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { href: string; label: string };

/** Jurnal bo‘limining ichki menyusi; joriy sahifa ajratib ko‘rsatiladi. */
export function JournalTabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const pathname = usePathname();
  return (
    <nav className="jtabs" aria-label={label}>
      <div className="wrap">
        {tabs.map((t) => {
          const path = t.href.split("#")[0];
          const active = !t.href.includes("#") && pathname === path;
          return (
            <Link key={t.href} href={t.href} className={active ? "on" : ""} aria-current={active ? "page" : undefined}>
              {t.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
