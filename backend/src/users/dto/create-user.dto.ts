import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'NewUser', description: 'Nom d’utilisateur' })
  @IsNotEmpty()
  @IsString()
  username: string;

  @ApiProperty({ example: 'newuser@example.com', description: 'Email de l’utilisateur' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'pass123', description: 'Mot de passe' })
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'Aventure, Romance', description: 'Genres préférés de l’utilisateur' })
  @IsString()
  genre_preference: string;

  @ApiProperty({ example: 'Jane Austen,Guy de Maupassan', description: 'Auteurs préférés de l’utilisateur' })
  @IsString()
  author_preference: string;
}