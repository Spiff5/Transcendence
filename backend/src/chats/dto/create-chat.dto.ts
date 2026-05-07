import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateChatDto {
    @ApiProperty({ example: '1', description: 'Sender ID' })
    @IsNotEmpty()
    sender_id: string;

    @ApiProperty({ example: '2', description: 'Received ID' })
    @IsNotEmpty()
    received_id: string;

    @ApiProperty({ example: 'ce livre est cool' })
    @IsNotEmpty()
    @IsString()
    message: string;
}