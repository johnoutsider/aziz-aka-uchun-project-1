import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller.js';
import { JournalModule } from './journal/journal.module.js';
import { PagesModule } from './pages/pages.module.js';
import { NewsModule } from './news/news.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { PublicationsModule } from './publications/publications.module.js';
import { TimelineModule } from './timeline/timeline.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    NewsModule,
    PublicationsModule,
    TimelineModule,
    JournalModule,
    PagesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
