import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalShell } from "@/components/JournalShell";
import { Prose } from "@/components/Prose";
import { getPage } from "@/lib/api";
import { getDict, isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Mualliflarga" };

export default async function AuthorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const page = await getPage(locale, "mualliflarga");
  return (
    <JournalShell locale={locale} t={t} crumb={t.journalPage.tabs.authors}>
      <article className="jcard">
        <span className="eyebrow">{t.journal.eyebrow}</span>
        <h2>{t.journalPage.rules}</h2>
        <Prose text={page.body} />
      </article>
    </JournalShell>
  );
}
