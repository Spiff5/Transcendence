import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateBookDto {
    @ApiProperty({ example: 'NewTitle', description: 'Titre' })
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'newAuthor', description: 'Author' })
    @IsNotEmpty()
    author: string;

    @ApiProperty({ example: 'Description', description: 'Description' })
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 'Genres', description: 'Genres' })
    @IsNotEmpty()
    genres: string;

    @ApiProperty({ example: 'pdfUrl', description: 'pdfUrl' })
    @IsNotEmpty()
    pdf_url: string;

    @ApiProperty({ example: 'coverUrl', description: 'coverUrl' })
    @IsNotEmpty()
    cover_url: string;
}