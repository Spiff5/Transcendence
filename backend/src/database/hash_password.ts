import { pool } from "./database.js";
import bcrypt from "bcryptjs";

export async function hashPasswords()
{
    const res = await pool.query("SELECT id, password_hash FROM users");

    for (const user of res.rows) {
        if (!user.password_hash.startsWith("$2")) {
        const hashed = await bcrypt.hash(user.password_hash, 10);
        await pool.query(
            "UPDATE users SET password_hash = $1 WHERE id = $2",
            [hashed, user.id]
        );
        }
    }
}
