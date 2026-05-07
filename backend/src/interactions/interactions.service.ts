import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import {
    addInteraction,
    findAllUserInterations,
    findAllBookInteractions,
    findInteractionById,
    deleteUserInteraction,
} from '../database/repositories/interactions_repository.js';
import { findUserById } from '../database/repositories/user_repository.js';
import { findBookById } from '../database/repositories/book_repository.js';
@Injectable()
export class InteractionsService {

    // --- Cree une interection (comments, share) ---
    async create(payload: {
        user_id: string
        target_user_id?: string
        book_id?: string
        type: string
        comment?: string
      }) {
      
        const userId = Number(payload.user_id)
        const targetUserId = payload.target_user_id ? Number(payload.target_user_id) : null
        const bookId = payload.book_id ? Number(payload.book_id) : null
    
        if (payload.type === 'comment' && !bookId) {
            throw new BadRequestException('comment requires book_id');
        }
        if (payload.type === 'share' && !targetUserId) {
            throw new BadRequestException("Share requires a target user");
        }

        const user = await findUserById(userId)
        if (!user) throw new NotFoundException("User not found")
      
        if (bookId) {
          const book = await findBookById(bookId)
          if (!book) throw new NotFoundException("Book not found")
        }

        if (targetUserId) {
            const targetUser = await findUserById(targetUserId);
            if (!targetUser) throw new NotFoundException("Target user not found");
        }
      
        try {
            const created = await addInteraction(
            userId,
            targetUserId,
            bookId,
            payload.type,
            payload.comment ?? null
            );
      
            if (!created) throw new BadRequestException("Interaction could not be created")
            return created;
        } catch (err) {
            if (err instanceof BadRequestException) throw err;
            throw new BadRequestException("Type Interaction is not valid");
        }
    }

    // --- Si like existe on supprime sinon on ajoute ---
    async toggleLike(userId: number, bookId: number) {
        const existing = await findInteractionById("like", userId, bookId);

        if (existing) {
            await deleteUserInteraction(existing.id);
            return { message: "Like removed" };
        }

        return addInteraction(userId, null, bookId, "like", null);
    }

    // --- trouver toutes les interactions d'un utilisateur ---
    async findAllUserInteractions(id: string) {
        const UserInteractions = await findAllUserInterations(Number(id));
        if (!UserInteractions) throw new NotFoundException('User Interactions not found');
        return UserInteractions;
    }

    // --- Trouver toutes les interactions d'un livre ---
    async findAllBookInteractions(id: string) {
        const BookInteractions = await findAllBookInteractions(Number(id));
        if (!BookInteractions) throw new NotFoundException('Book Interactions not found');
        return BookInteractions;
    }

    // --- Trouver une interaction d'un utilisateur ---
    async findOne(type: string, userId: string, bookId: string) {
        const user = await findInteractionById(type, Number(userId), Number(bookId));
        if (!user) throw new NotFoundException('User interaction not found');
        return user;
    }

    // --- Supprimer une interaction ---
    async delete(id: string) {
        const deleted = await deleteUserInteraction(Number(id));
        if (!deleted) throw new NotFoundException('Interaction not found');
        return deleted;
    }
}
