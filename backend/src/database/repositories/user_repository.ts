import { pool } from "../database.js";

// Create an user
export async function createUser(username: string, email: string, password_hash: string, genre_preference: string, author_preference: string) {
    const result = await pool.query(
        "INSERT INTO users (username, email, password_hash, avatar_id, genre_preference, author_preference) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, username",
        [username, email, password_hash, 1, genre_preference, author_preference]
    );

    return result.rows[0];
}

// Find all users -> tous les users
export async function findAllUsers() {
    const result = await pool.query(
        "SELECT id, username, is_on_line FROM users ORDER BY id ASC"
    );

    return result.rows;
}

// Find an user -> un user precis avec l'id
export async function findUserById(id: number) {
    const result = await pool.query(
        "SELECT id, username, email, role, password_hash, date_of_birth, avatar_id, is_on_line, create_at, update_at FROM users WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

// Find avatar -> un avatars
export async function findAvatarById(id: number) {
    const result = await pool.query(
        "SELECT id, name, url, is_default FROM avatars WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

// Find all avatars -> tous les avatars
export async function findAllAvatars() {
    const result = await pool.query(
        "SELECT id, name, url, is_default FROM avatars ORDER BY id ASC"
    );

    return result.rows;
}

export async function createNewAvatar(name: string, url: string, is_default: boolean) {
    const result = await pool.query(
        "INSERT INTO avatars (name, url, is_default) VALUES ($1, $2, $3) RETURNING id, name",
        [name, url, is_default]
    );
    return result.rows[0];
}

// Delete an user
export async function deleteUser(id: number) {
    const result = await pool.query(
        "DELETE FROM users WHERE id = $1 RETURNING id, username, email, date_of_birth, avatar_id, create_at, update_at",
        [id]
    );

    return result.rows[0];
}

// Find an user by email (login / authentification)
export async function findUserByEmail(email: string) {
    const result = await pool.query(
        "SELECT id, email, password_hash FROM users WHERE email = $1",
        [email]
    );

    return result.rows[0];
}

type userUpdateFields = {
    username?: string;
    email?: string;
    date_of_birth?: string;
    avatar_id?: number;
    password_hash?: string;
};

const allowedUserFields = [
    "username",
    "email",
    "date_of_birth",
    "avatar_id",
    "password_hash"
];

// Update a user
export async function updateUser(
    id: number,
    fields: userUpdateFields
) {
    const keys = Object.keys(fields)
        .filter((key) => allowedUserFields.includes(key));

    if (keys.length === 0)
        return null;

    const setClause = keys
        .map((key, index) => `${key} = $${index + 1}`)
        .join(", ");

    const values = keys.map(
        (key) => fields[key as keyof userUpdateFields]
    );

    const query = `
        UPDATE users
        SET ${setClause}, update_at = CURRENT_TIMESTAMP
        WHERE id = $${keys.length + 1}
        RETURNING id, username, email, date_of_birth, avatar_id;
    `;

    const result = await pool.query(query, [...values, id]);

    return result.rows[0];
}

// Set a user online/offline
export async function userStatus(id: number, is_on_line: boolean) {
    const result = await pool.query(
        "UPDATE users SET is_on_line = $1, update_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING id, username, is_on_line",
        [is_on_line, id]
    );

    return result.rows[0];
}

// Update avatar user
export async function setAvatar(id: number, avatarId: number) {
    const result = await pool.query(
        "UPDATE users SET avatar_id = $1 WHERE id = $2 RETURNING *",
        [avatarId, id]
    );

    return result.rows[0];
}

export async function searchUsersByUsername(username) {
  const result = await pool.query(
    `
    SELECT id, username, is_on_line
    FROM users
    WHERE username ILIKE $1
    `,
    [`%${username}%`]
  );

  return result.rows;
}

// Authentification with codes by email
export async function save2FACode(userId: number, code: string, expires: Date) {
    await pool.query(
        `INSERT INTO two_factor_codes (user_id, code, expires_at)
         VALUES ($1, $2, $3)`,
        [userId, code, expires]
    );
}

// Verification codes 2FA
export async function verify2FACode(userId: number, code: string) {
    const result = await pool.query(
        `SELECT * FROM two_factor_codes
         WHERE user_id = $1 AND code = $2
         ORDER BY created_at DESC LIMIT 1`,
        [userId, code]
    );

    return result.rows[0];
}

// Delete codes 2FA
export async function delete2FACodes(userId: number) {
    await pool.query(
        `DELETE FROM two_factor_codes WHERE user_id = $1`,
        [userId]
    );
}