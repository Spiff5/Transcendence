import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateFriendDto {
    @ApiProperty({ example: '1' })
    @IsNotEmpty()
    user_id: string;

    @ApiProperty({ example: '2' })
    @IsNotEmpty()
    friend_id: string;
}