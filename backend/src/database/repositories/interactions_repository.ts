import { pool } from "../database.js";
import { findBookById } from "./book_repository.js";
import { findUserById } from "./user_repository.js";

// Create an interaction (like, comments, recommandation)
export async function addInteraction(
    user_id: number,
    target_user_id: number | null,
    book_id: number | null,
    type: string,
    comment: string | null
) {

    const user = await findUserById(user_id)
    if (!user) return null

    if (target_user_id !== null) {
        const targetUser = await findUserById(target_user_id)
        if (!targetUser) return null
    }

    if (book_id !== null) {
        const book = await findBookById(book_id)
        if (!book) return null
    }

    const result = await pool.query(
        `INSERT INTO interactions (user_id, target_user_id, book_id, type, comment)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
        [user_id, target_user_id, book_id, type, comment]
    )

    return result.rows[0]
}

// Find all interactions of an user
export async function findAllUserInterations(user_id: number) {
    const user = await findUserById(user_id);
    if (!user)
        return null;

    const result = await pool.query(
        "SELECT id, user_id, book_id, type, comment FROM interactions WHERE user_id = $1",
        [user_id]
    );

    return result.rows;
}

// Find all interactions of an book
export async function findAllBookInteractions(book_id: number) {
    const book = await findBookById(book_id);
    if (!book)
        return null;

    const result = await pool.query(
        `
        SELECT i.id, i.user_id, u.username, i.book_id, i.type, i.comment
        FROM interactions i
        JOIN users u ON i.user_id = u.id
        WHERE i.book_id = $1
        `,
        [book_id]
    );

    return result.rows;
}

// Find a interaction of an user (by id)
export async function findInteractionById(type: string, user_id: number, book_id: number) {
    const user = await findUserById(user_id);
    if (!user)
        return null;

    const book = await findBookById(book_id);
    if (!book)
        return null;

    const result = await pool.query(
        `SELECT id, user_id, book_id, type FROM interactions
        WHERE type = $1 AND user_id = $2 AND book_id = $3`,
        [type, user_id, book_id]
    );

    return result.rows[0];
}

// Delete an interaction
export async function deleteUserInteraction(id: number) {
    const result = await pool.query(
        `DELETE FROM interactions WHERE id = $1 RETURNING *`,
        [id]
    );

    return result.rows[0];
}