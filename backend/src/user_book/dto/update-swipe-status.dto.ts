import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean } from 'class-validator';

export class UpdateSwipeDto {
    @ApiProperty({ example: true })
    @IsBoolean()
    swipe: boolean;
}

export class UpdateStatusDto {
    @ApiProperty({ example: "reading", description: 'Etat de lecture'})
    @IsString()
    status: string;
}