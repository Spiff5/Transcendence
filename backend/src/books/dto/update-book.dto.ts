import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateBookDto {
  @ApiPropertyOptional({ example: 'OceaneModifiee' })
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'oceane@example.com' })
  @IsString()
  author?: string;

  @ApiPropertyOptional({ example: '1998-05-11' })
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'avatar1.png' })
  @IsString()
  genres?: string;

  @ApiPropertyOptional({ example: 'avatar1.png' })
  @IsString()
  url_pdf?: string;

  @ApiPropertyOptional({ example: 'cover.png' })
  @IsString()
  cover_url?: string;
}