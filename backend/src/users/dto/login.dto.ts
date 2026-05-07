import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsNumber, IsString, Length } from 'class-validator';

export class LoginDto {
    @ApiProperty({ example: 'test@mail.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'pass123' })
    @IsNotEmpty()
    password: string;
}

export class Verify2FADto {
    @ApiProperty({ example: 1 })
    @Type(() => Number)
    @IsNumber()
    userId: number;
  
    @ApiProperty({ example: '123456' })
    @IsString()
    @Length(6, 6)
    code: string;
}