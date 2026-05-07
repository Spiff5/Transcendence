import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { InteractionsService } from './interactions.service';
import { CreateInteractionsDto } from './dto/create-interactions.dto';
import { LikeDislikeDto } from './dto/like-dislike.dto';
import { Public } from '../auth/public.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { OwnershipGuard } from '../auth/ownership.guard';
import { IsOwner } from '../auth/ownership.decorator';

@ApiBearerAuth('access-token')
@Controller('interactions')
export class InteractionsController {
    constructor(private readonly interactionsService: InteractionsService) {}

    // --- POST /interactions -> creer une interaction (share, like, comment) ---
    @Post()
    create(@Body() body: CreateInteractionsDto) {
        return this.interactionsService.create(body);
    }

    // --- POST /interactions/like -> like/dislike ---
    @Post('like')
    toggleLike(@Body() body: LikeDislikeDto) {
        return this.interactionsService.toggleLike(Number(body.user_id), Number(body.book_id));
    }

    // --- GET /interactions/user/:id -> recuperer toutes les interactions d'un utilisateur ---
    @Get('user/:userId')
    findAllInteractionsForUser(@Param('userId') userId: string) {
        return this.interactionsService.findAllUserInteractions(userId);
    }

    // --- GET /interactions/book/:id -> recuperer toutes les interactions d'un livre ---
    @Public()
    @Get('book/:bookId')
    findAllInteractionsForBook(@Param('bookId') bookId: string) {
        return this.interactionsService.findAllBookInteractions(bookId);
    }

    // --- GET user:id/interaction/ -> recuperer une interaction pour un utilisateur ---
    @Get('user/:userId/:bookId/:type')
    findOne(@Param('userId') userId: string, @Param('bookId') bookId: string, @Param('type') type: string) {
        return this.interactionsService.findOne(type, userId, bookId);
    }
    
    // --- DELETE /interactions/:id -> supprimer une interaction ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('id') 
    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.interactionsService.delete(id);
    }    
}
