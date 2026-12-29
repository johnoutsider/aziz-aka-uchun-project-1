import Link from "next/link";
import type { NewsItem } from "@/lib/api";
import { formatDate, type Dict } from "@/lib/i18n";

export function NewsCard({ item, locale, t }: { item: NewsItem; locale: string; t: Dict }) {
  return (
    <Link className="ncard" href={`/${locale}/yangiliklar/${item.slug}`}>
      <div className="img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {item.coverUrl && <img src={item.coverUrl} alt="" loading="lazy" />}
      </div>
      <div className="meta">
        <span className={`chip ${item.category === "event" ? "r" : ""}`}>{t.news.categories[item.category]}</span>
        <span>{formatDate(item.publishedAt)}</span>
      </div>
      <h3>{item.title}</h3>
      {item.summary && <p>{item.summary}</p>}
    </Link>
  );
}
