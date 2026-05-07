--interactions entre utilisateurs

CREATE TABLE chats (
    id SERIAL PRIMARY KEY,
    sender_id INT NOT NULL,
    received_id INT NOT NULL,
    book_id INT NULL,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (received_id) REFERENCES users(id),
    FOREIGN KEY (book_id) REFERENCES books(id),
    message TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL
);
