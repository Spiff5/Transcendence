import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import {
    addBook,
    findAllBooks,
    findBookById,
    updateBook,
    deleteBook,
} from '../database/repositories/book_repository.js';
import { userHasBook } from '../database/repositories/userBook_repository.js';

@Injectable()
export class BooksService {

    // --- Ajouter un livre ---
    async create(payload: { title: string; author: string; description: string; genres: string; pdf_url: string; cover_url: string }) {

        return addBook(
            payload.title,
            payload.author,
            payload.description,
            payload.genres,
            payload.pdf_url,
            payload.cover_url
        );
    }

    // --- Trovuer tous les livres ---
    findAll() {
        return findAllBooks();
    }

    // --- Trouver un livre ---
    async findOne(id: string) {
        const book = await findBookById(Number(id));
        if (!book) throw new NotFoundException('Book not found');
        return book;
    }

    // --- Modifier un livre ---
    async update(
        id: string,
        payload: { title?: string; author?: string; description?: string; genres?: string; pdf_url?: string; cover_url?: string },
    ) {
        if (Object.keys(payload).length === 0) throw new BadRequestException("No fields provided for update");

        const updated = await updateBook(Number(id), payload);
        if (!updated) throw new NotFoundException('Book not found');
        return updated;
    }

    // --- Supprimer un livre ---
    async delete(id: string) {
        const deleted = await deleteBook(Number(id));
        if (!deleted) throw new NotFoundException('Book not found');
        return deleted;
    }

    // --- Lire un livre (url pdf) ---
    async readBook(bookId: string, userId: string) {
        if (!userId) {
            throw new ForbiddenException("User not connected");
        }

        const book = await findBookById(Number(bookId));
        if (!book) throw new NotFoundException('Book not found');

        const hasAccess = await userHasBook(Number(userId), Number(bookId));
        if (!hasAccess) {
            throw new ForbiddenException("Access denied");
        }

        return { pdf_url: book.pdf_url };
    }
}
