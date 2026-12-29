import { Controller, Get, Injectable, Module, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service.js';
import { ListQueryDto } from '../common/list-query.dto.js';
import { parseLocale, pickTranslation } from '../common/locale.js';

@Injectable()
export class PublicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: ListQueryDto) {
    const locale = parseLocale(query.locale);
    const rows = await this.prisma.publication.findMany({
      where: query.type ? { type: query.type } : undefined,
      orderBy: [{ sortOrder: 'asc' }, { year: 'desc' }],
      take: query.limit ?? 50,
      include: { translations: true },
    });
    return rows.map((p) => {
      const t = pickTranslation(p.translations, locale);
      return {
        id: p.id,
        slug: p.slug,
        type: p.type,
        year: p.year,
        pages: p.pages,
        authors: p.authors,
        publisher: p.publisher,
        language: p.language,
        coverColor: p.coverColor,
        coverUrl: p.coverUrl,
        fileUrl: p.fileUrl,
        title: t?.title ?? '',
        description: t?.description ?? null,
      };
    });
  }
}

@ApiTags('publications')
@Controller('publications')
export class PublicationsController {
  constructor(private readonly publications: PublicationsService) {}

  @Get()
  list(@Query() query: ListQueryDto) {
    return this.publications.list(query);
  }
}

@Module({ controllers: [PublicationsController], providers: [PublicationsService] })
export class PublicationsModule {}
