import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UserBookService } from './user_book.service';
import { CreateUserBookDto } from './dto/create-userBook.dto';
import { UpdateStatusDto, UpdateSwipeDto } from './dto/update-swipe-status.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { OwnershipGuard } from '../auth/ownership.guard';
import { IsOwner } from '../auth/ownership.decorator';

@ApiBearerAuth('access-token')
@Controller('user-book')
export class UserBookController {
    constructor(private readonly userBookService: UserBookService) {}

    // --- POST /user-books -> ajouter un livre à un utilisateur ---
    @Post()
    create(@Body() body: CreateUserBookDto) {
        return this.userBookService.create(body);
    }

    // --- GET /user-books/-> toutes les relations user-books ---
    @Get()
    findAll() {
        return this.userBookService.findAll();
    }

    // --- GET /user-books/user/:userId -> tous les livres d'un utilisateur ---
    @Get('user/:userId')
    findAllBooksForUser(@Param('userId') userId: string) {
        return this.userBookService.findAllBooks(userId);
    }

    // --- GET /user-books/book/:bookId -> tous les utilisateurs pour un livre ---
    @Get('book/:bookId')
    findAllUsersForBook(@Param('bookId') bookId: string) {
        return this.userBookService.findAllUsers(bookId);
    }

    // --- GET /user-books/:userId/:bookId -> un livre précis pour un utilisateur ---
    @Get(':userId/:bookId')
    findOne(@Param('userId') userId: string, @Param('bookId') bookId: string) {
        return this.userBookService.findOne(userId, bookId);
    }

    // --- PATCH /user-books/:userId/:bookId/swipe -> mettre à jour le swipe ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('userId')
    @Patch(':userId/:bookId/swipe')
    update(@Param('userId') userId: string, @Param('bookId') bookId: string, @Body() body: UpdateSwipeDto) {
        return this.userBookService.update(userId, bookId, body.swipe);
    }

    // --- PATCH /user-books/:userId/:bookId/status -> mettre à jour le status ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('userId')
    @Patch(':userId/:bookId/status')
    updateStatus(@Param('userId') userId: string, @Param('bookId') bookId: string, @Body() body: UpdateStatusDto) {
        return this.userBookService.updateStatus(userId, bookId, body.status);
    }

    // --- DELETE /user-books/:userId/:bookId -> supprimer la relation ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('userId')
    @Delete(':userId/:bookId')
    delete(@Param('userId') userId: string, @Param('bookId') bookId: string) {
        return this.userBookService.delete(userId, bookId);
    }
}
