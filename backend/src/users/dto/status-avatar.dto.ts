import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsBoolean, IsNumber } from 'class-validator';

export class StatusDto {
    @ApiProperty({ example: true, description: 'Utilisateur en ligne ou non' })
    @IsNotEmpty()
    @IsBoolean()
    is_on_line: boolean;
}

export class AvatarDto {
    @ApiProperty({ example: 2, description: 'Avatar utilisateur' })
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    avatar_id: number;
}