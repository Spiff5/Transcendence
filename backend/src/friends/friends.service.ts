import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import {
    addFriend,
    acceptFriend,
    deleteFriend,
    findAllFriends,
    findFriendRequests,
    removeFriend as removeFriendRepo,
} from '../database/repositories/friends_repository.js';
import { findUserById } from '../database/repositories/user_repository.js';

@Injectable()
export class FriendsService {

    // --- Envoyer une demande d'ami ---
    async create(payload: {
        user_id: string,
        friend_id: string
    }) {
        const senderId = Number(payload.user_id);
        const receivedId = Number(payload.friend_id);

        const sender = await findUserById(senderId);
        if (!sender) throw new NotFoundException("Sender not found");

        const receiver = await findUserById(receivedId);
        if (!receiver) throw new NotFoundException("Receiver not found");

        const existingFriends = await findAllFriends(senderId);
        if (existingFriends.some(f => f.id === receivedId)) {
            throw new BadRequestException("Friendship already exists");
        }

        const create = await addFriend(senderId, receivedId);
        if (!create) throw new BadRequestException("Friend request already sent");

        return create;
    }

    // --- Les utilisateurs sont ils amis ---
    async areFriends(user1: number, user2: number): Promise<boolean> {
        const friends = await findAllFriends(user1);
        return friends.some(f => f.id === user2);
    }

    // --- Accepter une demande d'amis ---
    async accept(userId: string, friendId: string) {
        const accepted = await acceptFriend(Number(userId), Number(friendId));
        if (!accepted) throw new NotFoundException("Friend request not found");
        return accepted;
    }

    // --- Refuser ou supprimer une demande d'ami ---
    async delete(id: string) {
        const deleted = await deleteFriend(Number(id));
        if (!deleted) throw new NotFoundException("Friend not found");
        return deleted;
    }

    // --- Lister les amis acceptés d'un utilisateur ---
    async findFriends(userId: string) {
        return await findAllFriends(Number(userId));
    }

    // --- Lister toutes les demandes entrantes ---
    async findRequests(userId: string) {
        return await findFriendRequests(Number(userId));
    }

    // --- Supprimer un ami ---
    async removeFriend(userId: string, friendId: string) {
        const removed = await removeFriendRepo(Number(userId), Number(friendId));
        if (!removed) {
            throw new NotFoundException("Friend not found");
        }
        return removed;
    }

}