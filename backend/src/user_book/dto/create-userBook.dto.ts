import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumberString } from 'class-validator';

export class CreateUserBookDto {
    @ApiProperty({ example: '1', description: 'ID de l’utilisateur' })
    @IsNotEmpty()
    @IsNotEmpty()
    user_id: string;

    @ApiProperty({ example: '4', description: 'ID du livre' })
    @IsNotEmpty()
    @IsNumberString()
    book_id: string;

    @ApiProperty({ example: '{}', description: 'champs' })
    @IsNotEmpty()
    fields: any = {};
}