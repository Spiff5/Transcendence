import { pool } from "../database.js";
import { findUserById } from "./user_repository.js";

// --- Envoyer une demande d'ami ---
export async function addFriend(senderId: number, receiverId: number) {
    const sender = await findUserById(senderId);
    const receiver = await findUserById(receiverId);
    if (!sender || !receiver) return null;

    const result = await pool.query(
        `INSERT INTO friends (user_id, friend_id, status)
         VALUES ($1, $2, 'pending')
         ON CONFLICT (user_id, friend_id) DO NOTHING
         RETURNING *`,
        [senderId, receiverId]
    );

    return result.rows[0] || null;
}

// --- Accepter une demande d'ami ---
export async function acceptFriend(senderId: number, receiverId: number) {
    const result = await pool.query(
        `UPDATE friends
         SET status = 'accepted'
         WHERE user_id = $1 AND friend_id = $2 AND status = 'pending'
         RETURNING *`,
        [senderId, receiverId]
    );
    return result.rows[0] || null;
}

// --- Refuser ou supprimer une demande d'ami ---
export async function deleteFriend(id: number) {
    const result = await pool.query(
        "DELETE FROM friends WHERE id = $1 RETURNING *",
        [id]
    );
    return result.rows[0] || null;
}

// --- Lister les amis acceptés d'un utilisateur ---
export async function findAllFriends(userId: number) {
    const result = await pool.query(
        `
    SELECT
      u.id,
      u.username,
      u.is_on_line,
      u.avatar_id
    FROM friends f
    JOIN users u
      ON u.id = CASE
        WHEN f.user_id = $1 THEN f.friend_id
        ELSE f.user_id
      END
    WHERE (f.user_id = $1 OR f.friend_id = $1)
      AND f.status = 'accepted'
    `,
        [userId]
    );

    return result.rows;
}

// --- Lister toutes les demandes entrantes ---
export async function findFriendRequests(userId: number) {
    const result = await pool.query(
        `
    SELECT
      u.id,
      u.username,
      u.is_on_line,
      u.avatar_id
    FROM friends f
    JOIN users u ON u.id = f.user_id
    WHERE f.friend_id = $1
      AND f.status = 'pending'
    `,
        [userId]
    );

    return result.rows;
}

// --- Supprimer un ami ---
export async function removeFriend(userId: number, friendId: number) {
    const result = await pool.query(
        `
    DELETE FROM friends
    WHERE (user_id = $1 AND friend_id = $2)
       OR (user_id = $2 AND friend_id = $1)
    RETURNING *
    `,
        [userId, friendId]
    );

    return result.rows[0] || null;
}