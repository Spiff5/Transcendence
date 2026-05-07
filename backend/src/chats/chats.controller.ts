import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ChatsService } from './chats.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { OwnershipGuard } from '../auth/ownership.guard';
import { IsOwner } from '../auth/ownership.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';

@ApiBearerAuth('access-token')
@Controller('chats')
export class ChatsController {
    constructor(private readonly chatsService: ChatsService) {}

    // --- POST /chats -> envoyer un message ---
    @Post()
    create(@Body() body: CreateChatDto) {
        return this.chatsService.create(body);
    }

    // --- GET /chats/:user1/:user2 -> recuperer les messages entre 2 utilisateurs ---
    @Get(':user1/:user2')
    findAll(@Param('user1') user1: string, @Param('user2') user2: string) {
        return this.chatsService.findAll(user1, user2)
    }

    // --- PUT /chats/:id -> le message est marquer comme lu ---
    @Put(':id/read')
    markAsRead(@Param('id') id: string) {
        return this.chatsService.chatRead(id);
    }

    // --- DELETE /chats/:id -> supprimer les messages ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('id')
    @Delete(':id')
    deleted(@Param('id') id: string) {
        return this.chatsService.delete(id);
    }
}
