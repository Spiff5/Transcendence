--interactions (ex : recommandations, partage de livre, ajout d’ami, etc.)

CREATE TABLE interactions (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,    -- qui fait l’action
    target_user_id INT NULL,  -- action sur un autre utilisateur
    book_id INT NULL,        -- action sur un livre
    comment TEXT,
    type VARCHAR(20) CHECK (type IN ('share', 'comment', 'like', 'skip')) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (target_user_id) REFERENCES users(id),
    FOREIGN KEY (book_id) REFERENCES books(id)
);
