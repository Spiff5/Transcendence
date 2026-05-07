CREATE TABLE avatars (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    is_default BOOLEAN DEFAULT false,
    url VARCHAR(255) NOT NULL
);


INSERT INTO avatars (name, url, is_default) 
VALUES
    ('cerf', 'https://localhost:8443/public/avatars/cerf.png', true),
    ('dragon', 'https://localhost:8443/public/avatars/dragon.png', true),
    ('ecureuil', 'https://localhost:8443/public/avatars/ecureuil.png', true),
    ('griffon', 'https://localhost:8443/public/avatars/griffon.png', true),
    ('licorne', 'https://localhost:8443/public/avatars/licorne.png', true),
    ('loup', 'https://localhost:8443/public/avatars/loup.png', true),
    ('ours', 'https://localhost:8443/public/avatars/ours.png', true),
    ('yeti', 'https://localhost:8443/public/avatars/yeti.png', true);
