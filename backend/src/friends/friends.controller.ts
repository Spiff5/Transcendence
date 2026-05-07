import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { FriendsService } from './friends.service';
import { CreateFriendDto } from './dto/create-friend.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { OwnershipGuard } from '../auth/ownership.guard';
import { IsOwner } from '../auth/ownership.decorator';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';

@ApiBearerAuth('access-token')
@Controller('friends')
export class FriendsController {
    constructor(private readonly friendsService: FriendsService) { }

    // --- POST /friends/ -> Envoyer une demande d'ami ---
    @Post()
    create(@Body() body: CreateFriendDto) {
        return this.friendsService.create(body);
    }

    // --- PATCH friends/status/:senderId/:receivedId -> Accepter une demande d'ami ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('receiverId')
    @Patch('accept/:senderId/:receiverId')
    accept(@Param('senderId') senderId: string, @Param('receiverId') receiverId: string) {
        return this.friendsService.accept(senderId, receiverId);
    }

    // --- DELETE /friends/:id -> Supprimer ou refuser une demande par id ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('id')
    @Delete('request/:id')
    delete(@Param('id') id: string) {
        return this.friendsService.delete(id);
    }

    // --- DELETE /friends/:userId/:friendId -> Supprimer un ami ---
    @UseGuards(JwtAuthGuard, OwnershipGuard)
    @IsOwner('userId')
    @Delete(':userId/:friendId')
    removeFriend(
        @Param('userId') userId: string,
        @Param('friendId') friendId: string,
    ) {
        return this.friendsService.removeFriend(userId, friendId);
    }

    // --- GET /friends/user/:id -> Lister tous les amis acceptés ---
    @Get('user/:userId')
    findAllFriends(@Param('userId') userId: string) {
        return this.friendsService.findFriends(userId);
    }

    // --- GET/friends/requests/:id -> Lister les demandes d'amis entrantes ---
    @Get('requests/:userId')
    findRequests(@Param('userId') userId: string) {
        return this.friendsService.findRequests(userId);
    }
}