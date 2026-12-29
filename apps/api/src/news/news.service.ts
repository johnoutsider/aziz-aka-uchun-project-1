import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListQueryDto } from '../common/list-query.dto.js';
import { parseLocale, pickTranslation } from '../common/locale.js';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: ListQueryDto) {
    const locale = parseLocale(query.locale);
    const limit = query.limit ?? 12;
    const page = query.page ?? 1;
    const where = { isPublished: true, ...(query.category ? { category: query.category } : {}) };
    const [rows, total] = await Promise.all([
      this.prisma.news.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        take: limit,
        skip: (page - 1) * limit,
        include: { translations: true },
      }),
      this.prisma.news.count({ where }),
    ]);
    return {
      total,
      page,
      limit,
      items: rows.map((n) => {
        const t = pickTranslation(n.translations, locale);
        return {
          id: n.id,
          slug: n.slug,
          category: n.category,
          publishedAt: n.publishedAt,
          coverUrl: n.coverUrl,
          title: t?.title ?? '',
          summary: t?.summary ?? null,
        };
      }),
    };
  }

  async bySlug(slug: string, localeRaw?: string) {
    const locale = parseLocale(localeRaw);
    const n = await this.prisma.news.findFirst({
      where: { slug, isPublished: true },
      include: { translations: true },
    });
    if (!n) throw new NotFoundException('Yangilik topilmadi');
    const t = pickTranslation(n.translations, locale);
    return {
      id: n.id,
      slug: n.slug,
      category: n.category,
      publishedAt: n.publishedAt,
      coverUrl: n.coverUrl,
      title: t?.title ?? '',
      summary: t?.summary ?? null,
      body: t?.body ?? null,
    };
  }
}
