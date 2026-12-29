import { Controller, Get, Injectable, Module, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service.js';
import { parseLocale, pickTranslation } from '../common/locale.js';

@Injectable()
export class PagesService {
  constructor(private readonly prisma: PrismaService) {}

  async bySlug(slug: string, localeRaw?: string) {
    const page = await this.prisma.page.findUnique({ where: { slug }, include: { translations: true } });
    if (!page) throw new NotFoundException('Sahifa topilmadi');
    const t = pickTranslation(page.translations, parseLocale(localeRaw));
    return { slug: page.slug, updatedAt: page.updatedAt, title: t?.title ?? '', body: t?.body ?? '' };
  }
}

@ApiTags('pages')
@Controller('pages')
export class PagesController {
  constructor(private readonly pages: PagesService) {}

  @Get(':slug')
  bySlug(@Param('slug') slug: string, @Query('locale') locale?: string) {
    return this.pages.bySlug(slug, locale);
  }
}

@Module({ controllers: [PagesController], providers: [PagesService] })
export class PagesModule {}
