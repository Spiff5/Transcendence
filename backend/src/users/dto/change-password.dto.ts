import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({ example: 'ancienMotDePasse123' })
  @IsString()
  old_password: string;

  @ApiProperty({ example: 'nouveauMotDePasse456' })
  @IsString()
  @MinLength(6)
  new_password: string;
}