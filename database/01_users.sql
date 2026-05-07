--profils, inscription

--create a table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    date_of_birth DATE,
    avatar_id INTEGER REFERENCES avatars(id),
    genre_preference VARCHAR(255) NOT NULL,
    author_preference VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user', -- admin, user
    is_on_line BOOLEAN DEFAULT 'false',
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

--insert data into a table
INSERT INTO users (username, email, password_hash, date_of_birth, avatar_id, genre_preference, author_preference)
VALUES
    ('Oceane', 'oceanep1105@hotmail.fr', 'passwd', '1998-05-11', 1, 'Romance,Drame', 'Jane Austen,Guy de Maupassant');

UPDATE users SET role = 'admin' WHERE email = 'oceanep1105@hotmail.fr';