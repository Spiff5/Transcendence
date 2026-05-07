import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsString, IsEmail, IsOptional, IsDateString, IsNumber } from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'OceaneModifiee' })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({ example: 'oceane@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: '1998-05-11' })
  @IsOptional()
  @IsDateString()
  date_of_birth?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  avatar_id?: number;
}