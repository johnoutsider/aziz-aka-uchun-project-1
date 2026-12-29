// Eski saytdan (tmarkaz.academy.uz) yangiliklar va sahifa matnlarini ko'chiradi.
// Qayta ishga tushirish xavfsiz: yozuvlar slug bo'yicha yangilanadi (upsert).
// Rasmlar hozircha eski saytdagi manzili bilan saqlanadi; keyin o'z xotiramizga ko'chiriladi.
import * as cheerio from 'cheerio';
import { PrismaClient, NewsCategory } from '@prisma/client';

const BASE = 'https://tmarkaz.academy.uz';
const prisma = new PrismaClient();

async function load(path: string) {
  const res = await fetch(`${BASE}${path}`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return cheerio.load(await res.text());
}

const clean = (s: string) =>
  s.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').replace(/ş/g, 'sh').replace(/[`ʻ]/g, '‘').trim();

function guessCategory(title: string): NewsCategory {
  const t = title.toLowerCase();
  if (/chop etildi|nashr etildi|monografiya/.test(t)) return 'publication';
  if (/davra suhbati|seminar|konferensiya|uchrashuv/.test(t)) return 'event';
  if (/xalqaro|hamkorlik|xitoy|universiteti/.test(t)) return 'cooperation';
  return 'news';
}

function parseDate(ddmmyyyy: string): Date | null {
  const m = ddmmyyyy.match(/(\d{2})\.(\d{2})\.(\d{4})/);
  return m ? new Date(`${m[3]}-${m[2]}-${m[1]}T00:00:00Z`) : null;
}

async function importNews() {
  const seen = new Map<string, { date: Date; cover: string | null; title: string }>();
  for (let page = 1; page <= 20; page++) {
    const $ = await load(`/yangiliklar?page=${page}`);
    let added = 0;
    $('div.news').each((_, el) => {
      const href = $(el).find('a[href*="yangiliklar/"]').first().attr('href') ?? '';
      const slug = href.split('yangiliklar/')[1]?.trim();
      const date = parseDate($(el).find('.news_date_views span').first().text());
      if (!slug || !date || seen.has(slug)) return;
      const img = $(el).find('img.news_img').attr('data-src') ?? null;
      const title = clean($(el).find('.main_news_title').text());
      seen.set(slug, { date, cover: img ? new URL(img, BASE).href : null, title });
      added++;
    });
    if (!added) break;
  }

  for (const [slug, meta] of seen) {
    const $ = await load(`/yangiliklar/${slug}`);
    const box = $('.maqolalar_block .col-lg-12').first();
    box.find('.a2a_kit, script, style').remove();
    const title = clean(box.find('h3').first().text()) || meta.title;
    const paragraphs = box
      .find('p')
      .map((_, p) => clean($(p).text()))
      .get()
      .filter(Boolean);
    const body = paragraphs.join('\n\n') || null;
    const first = paragraphs[0] ?? '';
    const summary = first ? (first.length > 220 ? `${first.slice(0, 217).trimEnd()}…` : first) : null;
    const data = { category: guessCategory(title), publishedAt: meta.date, coverUrl: meta.cover };
    const news = await prisma.news.upsert({ where: { slug }, create: { slug, ...data }, update: data });
    await prisma.newsTranslation.upsert({
      where: { newsId_locale: { newsId: news.id, locale: 'uz' } },
      create: { newsId: news.id, locale: 'uz', title, summary, body },
      update: { title, summary, body },
    });
    console.log(`yangilik: ${meta.date.toISOString().slice(0, 10)} ${title.slice(0, 60)} (${body?.length ?? 0} belgi)`);
  }
  return seen.size;
}

// eski manzil -> yangi slug
const PAGES: Record<string, string> = {
  '/sahifalar/markaz-haqida': 'markaz-haqida',
  '/sahifalar/junrnal-haqida': 'jurnal-haqida',
  '/sahifalar/jurnal-hayati': 'tahrir-hayati',
  '/sahifalar/talablar': 'mualliflarga',
};

async function importPages() {
  for (const [path, slug] of Object.entries(PAGES)) {
    const $ = await load(path);
    const box = $('.col-lg-12').filter((_, el) => $(el).children('h3.text-center').length > 0).first();
    box.find('.a2a_kit, script, style').remove();
    const title = clean(box.children('h3.text-center').first().text());
    box.children('h3.text-center').first().remove();
    const blocks: string[] = [];
    box.find('h1,h2,h3,h4,p,li,td').each((_, el) => {
      const tag = el.tagName.toLowerCase();
      if (tag !== 'li' && tag !== 'td' && $(el).parents('li,td').length) return;
      if ((tag === 'li' || tag === 'td') && $(el).find('li,td').length) return;
      const text = clean($(el).text());
      if (!text) return;
      blocks.push(/^h\d$/.test(tag) ? `## ${text}` : text);
    });
    const body = blocks.join('\n\n');
    const page = await prisma.page.upsert({
      where: { slug },
      create: { slug, sourceUrl: BASE + path },
      update: { sourceUrl: BASE + path },
    });
    await prisma.pageTranslation.upsert({
      where: { pageId_locale: { pageId: page.id, locale: 'uz' } },
      create: { pageId: page.id, locale: 'uz', title, body },
      update: { title, body },
    });
    console.log(`sahifa: ${slug} "${title}" (${blocks.length} blok, ${body.length} belgi)`);
  }
}

const count = await importNews();
await importPages();
console.log(`Tayyor: ${count} yangilik, ${Object.keys(PAGES).length} sahifa`);
await prisma.$disconnect();
