import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

export class ListQueryDto {
  @ApiPropertyOptional({ enum: ['uz', 'oz', 'ru', 'en'], default: 'uz' })
  @IsOptional()
  @IsIn(['uz', 'oz', 'ru', 'en'])
  locale?: string;

  @ApiPropertyOptional({ default: 12, minimum: 1, maximum: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;

  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ description: "Yangilik toifasi (news, event, cooperation, publication)" })
  @IsOptional()
  @IsIn(["news", "event", "cooperation", "publication"])
  category?: "news" | "event" | "cooperation" | "publication";

  @ApiPropertyOptional({ description: "Nashr turi (textbook, monograph, collection, album)" })
  @IsOptional()
  @IsIn(["textbook", "monograph", "collection", "album"])
  type?: "textbook" | "monograph" | "collection" | "album";
}
