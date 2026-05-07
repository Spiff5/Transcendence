import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreateInteractionsDto {
    @ApiProperty({ example: '1' })
    @IsNotEmpty()
    user_id: string;

    @ApiProperty({ example: '2' })
    @IsOptional()
    target_user_id?: string;

    @ApiProperty({ example: '4' })
    @IsOptional()
    book_id?: string;

    @ApiProperty({ example: 'comment' })
    @IsNotEmpty()
    type: string;

    @ApiProperty({ example: 'hello' })
    @IsOptional()
    comment?: string;
}