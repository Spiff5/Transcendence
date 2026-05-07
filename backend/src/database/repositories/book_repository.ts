import { pool } from "../database.js";

// Add a book
export async function addBook(title: string, author: string, description: string, genres: string, pdf_url: string, cover_url: string) {
    const result = await pool.query(
        "INSERT INTO books (title, author, description, genres, pdf_url, cover_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, title, author",
        [title, author, description, genres, pdf_url, cover_url]
    );

    return result.rows[0];
}

// Find all book -> tous les livres
export async function findAllBooks() {
    const result = await pool.query(
        "SELECT * FROM books"
    );

    return result.rows;
}

// Find a book -> un livre precis avec l'id
export async function findBookById(id: number) {
    const result = await pool.query(
        "SELECT id, title, author, description, genres, pdf_url, cover_url FROM books WHERE id = $1",
        [id]
    );

    return result.rows[0];
}

type bookUpdateFields = {
    title?: string;
    author?: string;
    description?: string;
    genres?: string;
    pdf_url?: string;
    cover_url?: string;
};

const allowedBookFields = [
    "title",
    "author",
    "description",
    "genres",
    "pdf_url",
    "cover_url"
];

// update a book
export async function updateBook(
    id: number,
    fields: bookUpdateFields
) {
    const keys = Object.keys(fields)
        .filter((key) => allowedBookFields.includes(key));

    if(keys.length === 0)
            return null;
    
    const setClause = keys
        .map((key, index) => `${key} = $${index + 1}`)
        .join(", ");
    
    const values = keys.map(
        (key) => fields[key as keyof bookUpdateFields]
    );

    const query = `
        UPDATE books
        SET ${setClause},  update_at = CURRENT_TIMESTAMP
        WHERE id = $${keys.length + 1}
        RETURNING id, title, author, description, genres, pdf_url, cover_url;
    `;

    const result = await pool.query(query, [...values, id]);

    return result.rows[0];
}

// Delete a book
export async function deleteBook(id: number) {
    const result = await pool.query(
        "DELETE FROM books WHERE id = $1 RETURNING id, title, author, description, genres, pdf_url, cover_url",
        [id]
    );

    return result.rows[0];
}

// Read a book (click on pdf url)
export async function readBook(id: number) {
    const result = await pool.query(
        "SELECT pdf_url FROM books WHERE id = $1",
        [id]
    );

    return result.rows[0];
}
