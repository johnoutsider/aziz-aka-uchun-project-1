import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Prose } from "@/components/Prose";
import { getJournalIssues, getPage } from "@/lib/api";
import { getDict, isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Jurnal" };

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const [page, issues] = await Promise.all([getPage(locale, "jurnal-haqida"), getJournalIssues()]);
  return (
    <>
      <PageHead crumbs={[{ href: `/${locale}`, label: t.common.home }, { label: t.journal.eyebrow }]} title={t.journal.title} lead={t.journal.kind} />
      <section className="sec inner">
        <div className="wrap two">
          <div>
            <h2 className="h-sm">{t.journalPage.about}</h2>
            <Prose text={page.body} />
          </div>
          <aside className="side">
            <div className="box">
              {t.journal.meta.map((m) => (
                <div className="kv" key={m.k}><small>{m.k}</small><b>{m.v}</b></div>
              ))}
            </div>
            <div className="box">
              <h4>{t.journalPage.issues}</h4>
              <ul className="issues">
                {issues.map((i) => (
                  <li key={i.id}>
                    <b>{i.year}, № {i.number.replace("-", "–")}</b>
                    {i.pdfUrl ? <a className="more" href={i.pdfUrl}>{t.journalPage.download}</a> : <span>{t.journalPage.noPdf}</span>}
                  </li>
                ))}
              </ul>
            </div>
            <div className="box links">
              <Link href={`/${locale}/jurnal/tahrir-hayati`}>{t.journalPage.board} →</Link>
              <Link href={`/${locale}/jurnal/mualliflarga`}>{t.journalPage.rules} →</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
