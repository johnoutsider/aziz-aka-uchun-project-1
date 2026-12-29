import { cacheLife } from "next/cache";
import type { Locale } from "./i18n";
import { deepNewUz } from "./newuz";

const TEXT_KEYS = new Set(["title", "summary", "body", "label", "text", "authors", "publisher", "description"]);

const API_URL = process.env.API_URL ?? "http://localhost:4100/api";

export type NewsCategory = "news" | "event" | "cooperation" | "publication";
export type NewsItem = {
  id: number;
  slug: string;
  category: NewsCategory;
  publishedAt: string;
  coverUrl: string | null;
  title: string;
  summary: string | null;
};
export type PublicationType = "textbook" | "monograph" | "collection" | "album";
export type Publication = {
  id: number;
  slug: string;
  type: PublicationType;
  year: number;
  pages: number | null;
  authors: string | null;
  publisher: string | null;
  language: string;
  coverColor: string;
  title: string;
  description: string | null;
};
export type TimelineEvent = {
  id: number;
  date: string;
  year: number;
  label: string;
  title: string;
  text: string;
};
export type JournalIssue = { id: number; year: number; number: string; pdfUrl: string | null };

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API ${path}: ${res.status}`);
  return deepNewUz((await res.json()) as T, TEXT_KEYS);
}

export async function getNews(locale: Locale, limit = 4) {
  "use cache";
  cacheLife("minutes");
  return (await get<{ items: NewsItem[] }>(`/news?locale=${locale}&limit=${limit}`)).items;
}

export async function getPublications(locale: Locale, limit = 6, type?: PublicationType) {
  "use cache";
  cacheLife("hours");
  return get<Publication[]>(`/publications?locale=${locale}&limit=${limit}${type ? `&type=${type}` : ""}`);
}

export async function getTimeline(locale: Locale) {
  "use cache";
  cacheLife("hours");
  return get<TimelineEvent[]>(`/timeline?locale=${locale}`);
}

export async function getJournalIssues() {
  "use cache";
  cacheLife("hours");
  return get<JournalIssue[]>(`/journal/issues`);
}

export type NewsPage = { total: number; page: number; limit: number; items: NewsItem[] };
export type NewsDetail = NewsItem & { body: string | null };
export type StaticPage = { slug: string; title: string; body: string };

export async function getNewsPage(locale: Locale, page = 1, category?: NewsCategory, limit = 12) {
  "use cache";
  cacheLife("minutes");
  return get<NewsPage>(
    `/news?locale=${locale}&limit=${limit}&page=${page}${category ? `&category=${category}` : ""}`,
  );
}

/** Topilmasa null qaytaradi. */
export async function getNewsBySlug(locale: Locale, slug: string): Promise<NewsDetail | null> {
  "use cache";
  cacheLife("minutes");
  const res = await fetch(`${API_URL}/news/${encodeURIComponent(slug)}?locale=${locale}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API news/${slug}: ${res.status}`);
  return deepNewUz((await res.json()) as NewsDetail, TEXT_KEYS);
}

export async function getPage(locale: Locale, slug: string) {
  "use cache";
  cacheLife("hours");
  return get<StaticPage>(`/pages/${slug}?locale=${locale}`);
}
