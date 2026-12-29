import { Controller, Get, Injectable, Module, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service.js';
import { parseLocale, pickTranslation } from '../common/locale.js';

@Injectable()
export class TimelineService {
  constructor(private readonly prisma: PrismaService) {}

  async list(localeRaw?: string) {
    const locale = parseLocale(localeRaw);
    const rows = await this.prisma.timelineEvent.findMany({
      orderBy: { date: 'asc' },
      include: { translations: true },
    });
    return rows.map((e) => {
      const t = pickTranslation(e.translations, locale);
      return {
        id: e.id,
        date: e.date.toISOString().slice(0, 10),
        year: e.date.getUTCFullYear(),
        isApproved: e.isApproved,
        label: t?.label ?? '',
        title: t?.title ?? '',
        text: t?.text ?? '',
      };
    });
  }
}

@ApiTags('timeline')
@Controller('timeline')
export class TimelineController {
  constructor(private readonly timeline: TimelineService) {}

  @Get()
  list(@Query('locale') locale?: string) {
    return this.timeline.list(locale);
  }
}

@Module({ controllers: [TimelineController], providers: [TimelineService] })
export class TimelineModule {}
