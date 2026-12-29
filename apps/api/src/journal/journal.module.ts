import { Controller, Get, Injectable, Module } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class JournalService {
  constructor(private readonly prisma: PrismaService) {}

  issues() {
    return this.prisma.journalIssue.findMany({
      orderBy: [{ year: 'desc' }, { number: 'desc' }],
      select: { id: true, year: true, number: true, publishedAt: true, pdfUrl: true },
    });
  }
}

@ApiTags('journal')
@Controller('journal')
export class JournalController {
  constructor(private readonly journal: JournalService) {}

  @Get('issues')
  issues() {
    return this.journal.issues();
  }
}

@Module({ controllers: [JournalController], providers: [JournalService] })
export class JournalModule {}
