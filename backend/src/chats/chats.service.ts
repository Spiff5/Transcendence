import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import {
    addChat,
    findAllChatsBetweenUsers,
    markChatAsRead,
    deleteChat,
    findChatById
} from '../database/repositories/chats_repository.js';
import { findUserById } from '../database/repositories/user_repository.js';
import { FriendsService } from '../friends/friends.service';

@Injectable()
export class ChatsService {
    constructor(
        private readonly friendsService: FriendsService
    ) {}

    // --- Ajouter un message ---
    async create(payload: {sender_id: string; received_id: string; message: string }) {
        const senderId = Number(payload.sender_id);
        const receivedId = Number(payload.received_id);

        const sender = await findUserById(senderId);
        if (!sender) throw new NotFoundException("Sender not found");

        const received = await findUserById(receivedId);
        if (!received) throw new NotFoundException("Received not found");

        const isFriend = await this.friendsService.areFriends(senderId, receivedId);
        if (!isFriend) {
            throw new BadRequestException("Users are not friends");
        }
        const created = await addChat(senderId, receivedId, payload.message);
        if (!created) throw new BadRequestException("Chat could not be created");

        return created;
    }

    // --- Trouver tous les messages entres 2 utilisaterus ---
    async findAll(user1: string, user2: string) {
        const userOne = Number(user1);
        const userTwo = Number(user2);

        const sender = await findUserById(userOne);
        if (!sender) throw new NotFoundException("User one not found");

        const received = await findUserById(userTwo);
        if (!received) throw new NotFoundException("User two not found");

        const allChatsBetweenUsers = await findAllChatsBetweenUsers(userOne, userTwo);
        return allChatsBetweenUsers;
    }

    // --- Trouver un message ---
    async findOne(chat_id: string) {
        const findChat = await findChatById(Number(chat_id));
        if(!findChat) throw new NotFoundException('Add chat not found');
        return findChat;
    }

    // --- Marquer un message comme lu ---
    async chatRead(chat_id: string) {
        const chatRead = await markChatAsRead(Number(chat_id));
        if(!chatRead) throw new NotFoundException('Chat not found');
        return chatRead;

    }

    // --- Supprimer un message ---
    async delete(user_id: string) {
        const deleted = await deleteChat(Number(user_id));
        if (!deleted) throw new NotFoundException('Chat not found');
        return deleted;
    }
}
