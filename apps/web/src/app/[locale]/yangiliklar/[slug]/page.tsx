import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHead } from "@/components/PageHead";
import { Prose } from "@/components/Prose";
import { getNewsBySlug, getNewsPage } from "@/lib/api";
import { formatDate, getDict, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Oxirgi yangiliklar oldindan yig'iladi, qolganlari birinchi so'rovda.
export async function generateStaticParams() {
  const { items } = await getNewsPage("uz", 1, undefined, 12);
  return items.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = isLocale(locale) ? await getNewsBySlug(locale, slug) : null;
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary ?? undefined,
    openGraph: { title: item.title, description: item.summary ?? undefined, type: "article", publishedTime: item.publishedAt, images: item.coverUrl ? [item.coverUrl] : undefined },
  };
}

export default function NewsDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="page-head"><div className="wrap"><h1>&nbsp;</h1></div></div>}>
      <NewsDetail params={params} />
    </Suspense>
  );
}

async function NewsDetail({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const item = await getNewsBySlug(locale, slug);
  if (!item) notFound();
  return (
    <>
      <PageHead
        crumbs={[{ href: `/${locale}`, label: t.common.home }, { href: `/${locale}/yangiliklar`, label: t.news.title }, { label: formatDate(item.publishedAt) }]}
        title={item.title}
      />
      <article className="sec inner">
        <div className="wrap narrow">
          <div className="meta">
            <span className={`chip ${item.category === "event" ? "r" : ""}`}>{t.news.categories[item.category]}</span>
            <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {item.coverUrl && <img className="lead-img" src={item.coverUrl} alt="" />}
          {item.body ? <Prose text={item.body} /> : <p className="muted">{t.common.empty}</p>}
          <p className="back"><Link className="more" href={`/${locale}/yangiliklar`}>← {t.common.backToNews}</Link></p>
        </div>
      </article>
    </>
  );
}
