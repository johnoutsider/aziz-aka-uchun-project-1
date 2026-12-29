import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import { Mark } from "./Mark";

export function SiteFooter({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <footer id="aloqa">
      <div className="wrap fgrid">
        <div>
          <Link className="brand" href={`/${locale}`}>
            <Mark stroke="#fff" />
            <span>
              <small>{t.academyShort}</small>
              <b>{t.siteName}</b>
            </span>
          </Link>
          <p className="about">{t.footer.about}</p>
        </div>
        {t.footer.cols.map((c) => (
          <div key={c.title}>
            <h5>{c.title}</h5>
            <ul>
              {c.links.map((l) => (
                <li key={l.path}><Link href={`/${locale}${l.path}`}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h5>{t.footer.contact}</h5>
          <ul className="fcontacts">
            {t.footer.contacts.map((c) => (
              <li key={c.v}><small>{c.k}</small><a href={c.href}>{c.v}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap fbot">
        <span>© 2026 {t.fullName}</span>
      </div>
    </footer>
  );
}
