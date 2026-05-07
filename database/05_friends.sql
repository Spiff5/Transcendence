--interaction entre amis (ajout d'ami / suppression / afficher la liste des amis)

CREATE TABLE friends (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL, -- utilisateur qui envoie la demande / a l'ami
    friend_id INT NOT NULL, -- l'autre utilisateur
    status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending', 'accepted', 'blocked'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (friend_id) REFERENCES users(id),
    UNIQUE(user_id, friend_id) -- évite les doublons
);
