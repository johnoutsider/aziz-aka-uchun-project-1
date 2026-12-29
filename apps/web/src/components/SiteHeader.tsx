import Link from "next/link";
import { Suspense } from "react";
import { LOCALES, LOCALE_LABELS, type Dict, type Locale } from "@/lib/i18n";
import { A11yToggle } from "./A11yToggle";
import { Mark } from "./Mark";
import { NavMenu } from "./NavMenu";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <>
      <div className="util">
        <div className="wrap">
          <div className="util-l">
            <a className="ucontact tel" href={`mailto:${t.utilMail}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              {t.utilMail}
            </a>
            <a className="ucontact tel" href="tel:+998712000036">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
              {t.utilPhone}
            </a>
            <span className="tel">{t.hotline}</span>
          </div>
          <div className="util-r">
            <A11yToggle label={t.a11y} />
            <button className="icon-btn" title={t.search}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span>{t.search}</span>
            </button>
            <div className="langs">
              {LOCALES.map((l) => (
                <Link key={l} href={`/${l}`} className={l === locale ? "on" : ""}>
                  {LOCALE_LABELS[l]}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <header className="main">
        <div className="wrap">
          <Link className="brand" href={`/${locale}`}>
            <Mark />
            <span>
              <small>{t.academy}</small>
              <b>{t.siteName}</b>
            </span>
          </Link>
          <Suspense fallback={<nav className="menu" />}>
            <NavMenu locale={locale} items={t.nav} menuLabel={t.common.menu} />
          </Suspense>
          <Link className="hcta" href={`/${locale}/jurnal/mualliflarga`}>{t.journal.submit} <span>→</span></Link>
        </div>
      </header>
    </>
  );
}
