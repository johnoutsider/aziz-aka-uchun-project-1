import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalShell } from "@/components/JournalShell";
import { Prose } from "@/components/Prose";
import { getJournalIssues, getPage } from "@/lib/api";
import { getDict, isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Jurnal" };

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const [page, issues] = await Promise.all([getPage(locale, "jurnal-haqida"), getJournalIssues()]);
  const jp = t.journalPage;
  return (
    <JournalShell locale={locale} t={t}>
      <article className="jcard">
        <span className="eyebrow">{t.journal.eyebrow}</span>
        <h2>{jp.about}</h2>
        <Prose text={page.body} />
      </article>
      <section className="jcard" id="arxiv">
        <span className="eyebrow">{t.journal.eyebrow}</span>
        <h2>{jp.issues}</h2>
        <ul className="jissues">
          {issues.map((i, n) => (
            <li key={i.id}>
              <div className="jissue-cover"><small>{i.year}</small><b>№ {i.number.replace("-", "–")}</b></div>
              <div>
                {n === 0 && <span className="chip">{jp.current}</span>}
                <h3>{i.year}, № {i.number.replace("-", "–")}</h3>
                <p>{t.journal.title}</p>
                {i.pdfUrl ? <a className="more" href={i.pdfUrl}>{jp.download} →</a> : <span className="nopdf">{jp.noPdf}</span>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </JournalShell>
  );
}
