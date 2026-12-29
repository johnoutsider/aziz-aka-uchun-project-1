import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHead } from "@/components/PageHead";
import { getPublications, type PublicationType } from "@/lib/api";
import { getDict, isLocale, type Dict, type Locale } from "@/lib/i18n";

const TYPES: PublicationType[] = ["textbook", "monograph", "collection", "album"];
type Search = Promise<{ type?: string }>;

export const metadata: Metadata = { title: "Nashrlar" };

export default async function PublicationsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Search }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <>
      <PageHead crumbs={[{ href: `/${locale}`, label: t.common.home }, { label: t.pubs.title }]} title={t.pubs.title} lead={t.pubs.text} />
      <section className="sec inner">
        <div className="wrap">
          <Suspense fallback={<p className="muted">…</p>}>
            <Catalog locale={locale} t={t} searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function Catalog({ locale, t, searchParams }: { locale: Locale; t: Dict; searchParams: Search }) {
  const sp = await searchParams;
  const type = TYPES.find((x) => x === sp.type);
  const pubs = await getPublications(locale, 50, type);
  const base = `/${locale}/nashrlar`;
  return (
    <>
      <div className="chips">
        <Link href={base} className={!type ? "on" : ""}>{t.common.all}</Link>
        {TYPES.map((x) => (
          <Link key={x} href={`${base}?type=${x}`} className={x === type ? "on" : ""}>{t.pubs.types[x]}</Link>
        ))}
        <span className="count">{pubs.length} {t.pubs.count}</span>
      </div>
      {pubs.length === 0 && <p className="muted">{t.common.empty}</p>}
      <div className="catalog">
        {pubs.map((p) => (
          <div className="crow" key={p.id}>
            <div className="book" style={{ background: p.coverColor }}>
              <small>{t.pubs.types[p.type]}</small>
              <h4>{p.title}</h4>
              <span>{p.year}</span>
            </div>
            <div>
              <span className="chip">{t.pubs.types[p.type]}</span>
              <h3>{p.title}</h3>
              <dl>
                {p.authors && <><dt>Muallif</dt><dd>{p.authors}</dd></>}
                <dt>Yil</dt><dd>{p.year}</dd>
                {p.publisher && <><dt>Nashriyot</dt><dd>{p.publisher}</dd></>}
                {p.pages && <><dt>Hajmi</dt><dd>{p.pages} {t.pubs.pagesUnit}</dd></>}
                <dt>Til</dt><dd>{t.pubs.langs[p.language] ?? p.language}</dd>
              </dl>
              {p.description && <p>{p.description}</p>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
