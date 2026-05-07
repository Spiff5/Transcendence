import { Body, Controller, Delete, Get, Param, Patch, Post, Headers } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Public } from '../auth/public.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { OwnershipGuard } from '../auth/ownership.guard';
import { IsOwner } from '../auth/ownership.decorator';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';

@ApiBearerAuth('access-token')
@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

    // --- POST /books -> ajouter un livre ---
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin') 
    @Post()
    create(@Body() body: CreateBookDto) {
        return this.booksService.create(body);
    }

    // --- GET /books -> recuperer tous les livres ---
    @Public()
    @Get()
    findAll() {
        return this.booksService.findAll();
    }

    // --- GET /books/:id -> recuperer un livre precis ---
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.booksService.findOne(id);
    }

    // --- PATCH /book/read/:id -> lire un livre ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('id')
    @Get('read/:id')
    read(@Param('id') id: string, @Headers('user-id') userId: string) {
        return this.booksService.readBook(id, userId);
    }

    // --- PATCH /books/:id -> modifier un livre ---
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin') 
    @Patch(':id')
    update(@Param('id') id: string, @Body() body: UpdateBookDto) {
        return this.booksService.update(id, body);
    }

    // --- DELETE /books/:id -> supprimer un livre ---
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('admin') 
    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.booksService.delete(id);
    }
}
