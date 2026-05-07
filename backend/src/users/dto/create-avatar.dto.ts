import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

export class CreateAvatarDto {
  @ApiProperty({ example: 'NewAvatar', description: 'Nom de l’avatar' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'string', description: 'Url de l’avatar' })
  @IsString()
  url: string;

  @ApiProperty({ example: true, description: 'Avatar par défaut ou non'})
  @IsBoolean()
  @IsOptional()
  is_default: boolean;
}