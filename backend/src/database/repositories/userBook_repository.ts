import { pool } from "../database.js";
import { findBookById } from "./book_repository.js";
import { findUserById } from "./user_repository.js";

// Add a book to a user
type userBookUpdateFields = {
    status?: string; 
    rating?: number; 
    swipe?: boolean; 
    comment?: string;
    current_page?: number;
}

// ajouter dans la table utilisateur le livre X a l'utilisateur X
export async function addUserBook(
    user_id: number, 
    book_id: number,
    fields: userBookUpdateFields = {}
) {
    const status = fields.status ?? "not started";
    const rating = fields.rating ?? 0;
    const swipe = fields.swipe ?? false;
    const comment = fields.comment ?? null;
    const current_page = fields.current_page ?? 0;
    const values = [user_id, book_id, status, rating, swipe, comment, current_page];

    const query = `
        INSERT INTO user_books (user_id, book_id, status, rating, swipe, comment, current_page)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (user_id, book_id) DO NOTHING
        RETURNING user_id, book_id, status, rating, swipe, comment, current_page
    `;
    
    const result = await pool.query(query, values);
    
    return result.rows[0] || null;
}

export async function findAll() {
    const result = await pool.query(
        "SELECT * FROM user_books"
    );
    return result.rows;
}

// Find all books of a user
// INNER JOIN = relie 2 tables entre elles
export async function findAllBooksUser(user_id: number) {
    const user = await findUserById(user_id);
    if (!user)
        return null;

    const result = await pool.query(
        `SELECT b.*, ub.status, ub.current_page, ub.rating, ub.last_opened_at
        FROM books b
        INNER JOIN user_books ub ON b.id = ub.book_id
        WHERE ub.user_id = $1`,
        [user_id]
    );

    return result.rows;
}

// Find all users of a book
export async function findAllUsersBook(book_id: number) {
    const book = await findBookById(book_id);
    if(!book)
        return null

    const result = await pool.query(
        `SELECT u.* FROM users u
        INNER JOIN user_books ub ON u.id = ub.user_id
        WHERE ub.book_id = $1`,
        [book_id]
    );

    return result.rows;
}

// Find a book of a user
export async function findUserBook(user_id: number, book_id: number) {
    const user = await findUserById(user_id);
    const book = await findBookById(book_id);
    if(!user || !book)
        return null;

    const result = await pool.query(
        "SELECT * FROM user_books WHERE user_id = $1 AND book_id = $2",
        [user_id, book_id]
    );

    return result.rows[0] || null;

}

// Update the status / rating / progress
export async function updateUserBookStatus(userId: number, bookId: number, status: string) {
    const user = await findUserById(userId);
    const book = await findBookById(bookId);
    if (!user || !book) return null;

    const result = await pool.query(
        `UPDATE user_books 
         SET status = CASE 
                WHEN $1 = 'completed' THEN 'completed'
                ELSE $1
             END,
             last_opened_at = CASE 
                WHEN $1 = 'reading' THEN NOW()
                ELSE last_opened_at
             END
         WHERE user_id = $2 AND book_id = $3 
         RETURNING *`,
        [status, userId, bookId]
    );

    return result.rows[0] || null;
}

// swipeBook 
export async function swipeBook(userId: number, bookId: number, swipe: boolean) {
    const result = await pool.query(
        `UPDATE user_books
         SET swipe = $1
         WHERE user_id = $2 AND book_id = $3
         RETURNING *`,
        [swipe, userId, bookId]
    );

    return result.rows[0] || null;
}

// Delete a book of a user
export async function deleteUserBook(user_id: number, book_id: number) {
    const user = await findUserById(user_id);
    const book = await findBookById(book_id);
    if(!user || !book)
        return null;

    const result = await pool.query(
        "DELETE FROM user_books WHERE user_id = $1 AND book_id = $2 RETURNING *",
        [user_id, book_id]
    );

    return result.rows[0] || null;
}

// Verification user acces au livre
export async function userHasBook(userId: number, bookId: number) {
    const result = await pool.query(
        "SELECT * FROM user_books WHERE user_id = $1 AND book_id = $2",
        [userId, bookId]
    );

    return result.rows[0];
}