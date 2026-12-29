import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { NewsCard } from "@/components/NewsCard";
import { PageHead } from "@/components/PageHead";
import { getNewsPage, type NewsCategory } from "@/lib/api";
import { getDict, isLocale, type Dict, type Locale } from "@/lib/i18n";

const CATEGORIES: NewsCategory[] = ["news", "event", "cooperation", "publication"];
type Search = Promise<{ page?: string; category?: string }>;

export const metadata: Metadata = { title: "Yangiliklar" };

export default async function NewsListPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Search }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <>
      <PageHead crumbs={[{ href: `/${locale}`, label: t.common.home }, { label: t.news.title }]} title={t.news.title} />
      <section className="sec inner">
        <div className="wrap">
          <Suspense fallback={<p className="muted">…</p>}>
            <NewsList locale={locale} t={t} searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function NewsList({ locale, t, searchParams }: { locale: Locale; t: Dict; searchParams: Search }) {
  const sp = await searchParams;
  const category = CATEGORIES.find((c) => c === sp.category);
  const page = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const data = await getNewsPage(locale, page, category);
  const pages = Math.max(1, Math.ceil(data.total / data.limit));
  const url = (p: number, c = category) => {
    const q = new URLSearchParams();
    if (c) q.set("category", c);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return `/${locale}/yangiliklar${s ? `?${s}` : ""}`;
  };
  const around = [...new Set([1, page - 1, page, page + 1, pages])].filter((p) => p >= 1 && p <= pages).sort((a, b) => a - b);

  return (
    <>
      <div className="chips">
        <Link href={url(1, undefined)} className={!category ? "on" : ""}>{t.common.all}</Link>
        {CATEGORIES.map((c) => (
          <Link key={c} href={url(1, c)} className={c === category ? "on" : ""}>{t.news.categories[c]}</Link>
        ))}
      </div>
      {data.items.length === 0 ? (
        <p className="muted">{t.common.empty}</p>
      ) : (
        <div className="ngrid">
          {data.items.map((n) => <NewsCard key={n.id} item={n} locale={locale} t={t} />)}
        </div>
      )}
      {pages > 1 && (
        <nav className="pager" aria-label="pagination">
          {page > 1 && <Link href={url(page - 1)}>← {t.common.prev}</Link>}
          {around.map((p, i) => (
            <span key={p}>
              {i > 0 && p - around[i - 1] > 1 && <i>…</i>}
              <Link href={url(p)} className={p === page ? "on" : ""} aria-current={p === page ? "page" : undefined}>{p}</Link>
            </span>
          ))}
          {page < pages && <Link href={url(page + 1)}>{t.common.next} →</Link>}
        </nav>
      )}
    </>
  );
}
