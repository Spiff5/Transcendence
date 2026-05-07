import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class LikeDislikeDto {
    @ApiProperty({ example: '1' })
    @IsNotEmpty()
    user_id: string;

    @ApiProperty({ example: '4' })
    @IsNotEmpty()
    book_id: string;
}