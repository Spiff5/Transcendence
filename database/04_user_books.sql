--relie un utilisateur a un livre et contient son interaction avec ce livre (etat, notes)

CREATE TABLE user_books (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,                                        --qui lit
    book_id INT NOT NULL,                                        --quel livre
    FOREIGN KEY (user_id) REFERENCES users(id),                  --FK relie a la table users
    FOREIGN KEY (book_id) REFERENCES books(id),                  --FK relie a la table books
    status VARCHAR(20) CHECK (status IN ('reading', 'completed', 'dropped', 'not started')) NOT NULL,    --reading, completed or dropped
    rating FLOAT,                                               --note donnee par l'utilisateur
    swipe BOOLEAN DEFAULT NULL,                                 --swipe a droite ou a gauche
    comment TEXT,
    started_at TIMESTAMP,                                        -- dates de debut lecture d'un livre
    finish_at TIMESTAMP,                                         -- dates de fin lecture d'un livre
    current_page INT,                                             --progression (savoir a quel page est l'utilisateur)
    last_opened_at TIMESTAMP,
    UNIQUE (user_id, book_id)                                    -- Une même combinaison user_id + book_id ne peut exister qu’une seule fois dans la table.
);

CREATE TABLE user_recent_swipes (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id),
    book_id INT NOT NULL REFERENCES books(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);