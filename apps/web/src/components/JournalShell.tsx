import Link from "next/link";
import type { ReactNode } from "react";
import { JournalTabs } from "@/components/JournalTabs";
import { getJournalIssues } from "@/lib/api";
import type { Dict, Locale } from "@/lib/i18n";

/** Jurnal sahifalarining umumiy qolipi: muqovali sarlavha, ichki menyu, asosiy matn va yon panel. */
export async function JournalShell({ locale, t, crumb, children }: { locale: Locale; t: Dict; crumb?: string; children: ReactNode }) {
  const issues = await getJournalIssues();
  const latest = issues[0];
  const base = `/${locale}/jurnal`;
  const jp = t.journalPage;
  return (
    <>
      <header className="jhead">
        <div className="wrap">
          <div className="cover">
            <small>{t.journal.kind}</small>
            <div className="rule" />
            <h4>{t.journal.title}</h4>
            <div className="iss">
              <span>ISSN 2181-8231<br />{t.journal.city}{latest ? `, ${latest.year}` : ""}</span>
              {latest && <b>№ {latest.number.replace("-", "–")}</b>}
            </div>
          </div>
          <div className="jhead-body">
            <nav className="crumbs" aria-label="breadcrumb">
              <span><Link href={`/${locale}`}>{t.common.home}</Link><i>/</i></span>
              {crumb ? (
                <>
                  <span><Link href={base}>{t.journal.eyebrow}</Link><i>/</i></span>
                  <span>{crumb}</span>
                </>
              ) : (
                <span>{t.journal.eyebrow}</span>
              )}
            </nav>
            <span className="kicker">{t.journal.kind}</span>
            <h1>{t.journal.title}</h1>
            <ul className="jchips">
              {t.journal.meta.map((m) => (
                <li key={m.k}><small>{m.k}</small><b>{m.v}</b></li>
              ))}
            </ul>
            <div className="cta">
              <Link className="btn btn-grad" href={`${base}/mualliflarga`}>{t.journal.submit} <span>→</span></Link>
              <Link className="btn btn-glass" href={`${base}#arxiv`}>{t.journal.archive}</Link>
            </div>
          </div>
        </div>
      </header>
      <JournalTabs
        label={t.journal.eyebrow}
        tabs={[
          { href: base, label: jp.tabs.about },
          { href: `${base}/tahrir-hayati`, label: jp.tabs.board },
          { href: `${base}/mualliflarga`, label: jp.tabs.authors },
          { href: `${base}#arxiv`, label: jp.tabs.archive },
        ]}
      />
      <section className="sec inner jbody">
        <div className="wrap two">
          <div className="jmain">{children}</div>
          <aside className="side">
            <div className="box jcta">
              <h4>{jp.ctaTitle}</h4>
              <p>{jp.ctaText}</p>
              <Link className="btn btn-light" href={`${base}/mualliflarga`}>{jp.ctaLink} <span>→</span></Link>
            </div>
            <div className="box">
              <h4>{jp.passport}</h4>
              {t.journal.meta.map((m) => (
                <div className="kv" key={m.k}><small>{m.k}</small><b>{m.v}</b></div>
              ))}
            </div>
            <div className="box">
              <h4>{jp.office}</h4>
              <p className="office">{jp.officeAddress}</p>
              <a className="office-l" href={`mailto:${jp.officeMail}`}>{jp.officeMail}</a>
              <a className="office-l" href={`tel:${jp.officePhone.replace(/[^+\d]/g, "")}`}>{jp.officePhone}</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
