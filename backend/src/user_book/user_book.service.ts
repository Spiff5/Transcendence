import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import {
    addUserBook,
    findAll,
    findAllBooksUser,
    findAllUsersBook,
    findUserBook,
    swipeBook,
    updateUserBookStatus,
    deleteUserBook,
} from '../database/repositories/userBook_repository.js';
import { findUserById } from '../database/repositories/user_repository.js';
import { findBookById } from '../database/repositories/book_repository.js';

@Injectable()
export class UserBookService {

    // --- Ajouter le livre X a l'utilisateur X ---
    async create(payload: { user_id: string; book_id: string; fields: any}) {
        const userId = Number(payload.user_id);
        const bookId = Number(payload.book_id);

        const user = await findUserById(userId);
        if (!user) throw new NotFoundException("User not found");

        const book = await findBookById(bookId);
        if (!book) throw new NotFoundException("Book not found");

        const created = await addUserBook(userId, bookId, payload.fields);
        if (!created) throw new BadRequestException("This user already has this book in their library");

        return created;
    }

    // --- Trouver toutes les relations user-book ---
    async findAll() {
        const allUserBooks = await findAll();
        return allUserBooks ?? [];
    }

    // --- Trouver tous les livres d'un utilisateur ---
    async findAllBooks(id: string) {
        const booksUser = await findAllBooksUser(Number(id));
        if (!booksUser) throw new NotFoundException('Books user not found');
        return booksUser ?? [];
    }

    // --- Trouver tous les utilisateurs d'un livre ---
    async findAllUsers(id:string) {
        const usersBook = await findAllUsersBook(Number(id));
        if (!usersBook) throw new NotFoundException('Users book not found');
        return usersBook;
    }

    // --- Trouver un livre d'un utilisateur ---
    async findOne(user_id: string, book_id: string) {
        const userBook = await findUserBook(Number(user_id), Number(book_id));
        if (!userBook) throw new NotFoundException('User book not found');
        return userBook;
    }

    // --- Swipe des livres (j'aime/je n'aime pas) ---
    async update(userId: string, bookId: string, status: boolean) {
        const updated = await swipeBook(Number(userId), Number(bookId), status);
        if (!updated) throw new NotFoundException('swipe not found');
        return updated;
    }

    // --- Mettre a jour le statut (reading, completed, dropped, not started) ---
    async updateStatus(userId: string, bookId: string, status: string) {
        const user = await findUserById(Number(userId));
        if (!user) throw new NotFoundException("User not found");

        const book = await findBookById(Number(bookId));
        if (!book) throw new NotFoundException("Book not found");

        const updated = await updateUserBookStatus(Number(userId), Number(bookId), status);
        if(!updated) throw new NotFoundException('status not found');
        return updated;
    }

    // --- Supprimer un livre d'un utilisateur ---
    async delete(user_id: string, book_id: string) {
        const deleted = await deleteUserBook(Number(user_id), Number(book_id));
        if (!deleted) throw new NotFoundException('Book not found');
        return deleted;
    }
}
