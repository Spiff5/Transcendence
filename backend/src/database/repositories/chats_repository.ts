import { resolve } from "path";
import { pool } from "../database.js";
import { findUserById } from "./user_repository.js";

// Add a message
export async function addChat(senderId: number, receivedId: number, message: string) {
    const user1 = await findUserById(senderId);
    const user2 = await findUserById(receivedId);
    if (!user1 || !user2)
        throw new Error("User not found");

    const result = await pool.query(
        "INSERT INTO chats (sender_id, received_id, message) VALUES ($1, $2, $3) RETURNING id, sender_id, received_id, message, sent_at",
        [senderId, receivedId, message]
    );
    return result.rows[0];
}

// Find all messages between two users
export async function findAllChatsBetweenUsers(sender_id: number, received_id: number) {
    const result = await pool.query(
        "SELECT * FROM chats WHERE (sender_id = $1 AND received_id = $2) OR (sender_id = $2 AND received_id = $1) ORDER BY sent_at ASC",
        [sender_id, received_id]
    );
    return result.rows;
}

// Find a message (by id)
export async function findChatById(id: number) {
    const result = await pool.query(
        "SELECT id, sender_id, received_id, message, sent_at, read_at FROM chats WHERE id = $1",
        [id]
    );

    return result.rows[0];
}


// the chat is read
export async function markChatAsRead(chatId: number) {
    const result = await pool.query(
        `UPDATE chats
         SET read_at = CURRENT_TIMESTAMP
         WHERE id = $1
         RETURNING *`,
        [chatId]
    );
    return result.rows[0];
}

// Delete a message
export async function deleteChat(chatId: number) {
    const result = await pool.query(
        `DELETE FROM chats
         WHERE id = $1
         RETURNING *`,
        [chatId]
    );
    return result.rows[0];
}