--informations sur les livres (titre, auteur, PDF, résumé, genre, etc.)

CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255),
    author VARCHAR(100),
    description TEXT,
    genres VARCHAR(50),
    page_count INT,
    total_pages INT,
    pdf_url VARCHAR(255) UNIQUE,
    cover_url VARCHAR(255),
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO books (title, author, pdf_url, genres, page_count, description, cover_url)
VALUES
('Le Comte de Monte-Cristo', 'Alexandre Dumas', '/public/pdfs/Dumas_Monte_Cristo.pdf', 'Action', 250, 'Un jeune marin injustement emprisonné revient se venger et redistribuer la justice.', '/public/covers/Dumas_Monte_Cristo.png'),

('Les Trois Mousquetaires', 'Alexandre Dumas', '/public/pdfs/Dumas_Les_trois_mousquetaires.pdf', 'Action', 320, 'D’Artagnan rejoint les Mousquetaires et vit duels, intrigues et aventures dans la France du XVIIe siècle.', '/public/covers/Dumas_Les_trois_mousquetaires.png'),

('Robinson Crusoé', 'Daniel de Foe', '/public/pdfs/Defoe_Robinson_Crusoe.pdf', 'Aventure', 150, 'Un naufragé survit seul sur une île déserte, inventant et explorant pour rester en vie.', '/public/covers/Defoe_Robinson_Crusoe.png'),

('Les Enfants du capitaine Grant', 'Jules Verne', '/public/pdfs/Verne_Grant.pdf', 'Aventure', 280, 'Une quête mondiale pour retrouver un capitaine disparu, remplie de périls et de découvertes.', '/public/covers/Verne_Grant.png'),

('L Île mystérieuse', 'Jules Verne', '/public/pdfs/Verne_ile.pdf', 'Aventure', 400, 'Cinq naufragés explorent une île inconnue et utilisent leur ingéniosité pour survivre et découvrir ses secrets.', '/public/covers/Verne_ile.png'),

('Vingt mille lieues sous les mers', 'Jules Verne', '/public/pdfs/Verne_mers.pdf', 'Aventure', 250, 'Le professeur Aronnax embarque sur le Nautilus et explore les profondeurs océaniques avec le capitaine Nemo.', '/public/covers/Verne_mers.png'),

('Les Aventures de Sherlock Holmes', 'Arthur Conan Doyle', '/public/pdfs/Doyle_Sherlock_Holmes.pdf', 'Policier', 320, 'Recueil d’enquêtes où Sherlock Holmes résout crimes et mystères avec logique et astuce.', '/public/covers/Doyle_Sherlock_Holmes.png'),

('Lupin, gentleman cambrioleur', 'Arsène Lupin', '/public/pdfs/Leblanc_Arsene_Lupin_gentleman_cambrioleur.pdf', 'Policier', 150, 'Un voleur élégant déjoue les autorités et résout des intrigues avec charme et intelligence.', '/public/covers/Leblanc_Arsene_Lupin_gentleman_cambrioleur.png'),

('Le Mystère de la chambre jaune', 'Gaston Leroux', '/public/pdfs/Leroux_mystere.pdf', 'Policier', 280, 'Un crime presque impossible dans une chambre fermée, suivi d’une enquête pleine de suspense.', '/public/covers/Leroux_mystere.png'),

('Dracula', 'Bram Stoker', '/public/pdfs/Stoker_Dracula.pdf', 'Horreur', 400, 'Un vampire redoutable menace l’Angleterre et doit être arrêté avant de détruire davantage de vies.', '/public/covers/Stoker_Dracula.png'),

('L Homme invisible', 'Herbert George Wells', '/public/pdfs/Wells_invisible.pdf', 'Horreur', 400, 'Un scientifique devient invisible, perd le contrôle et sème la terreur autour de lui.', '/public/covers/Wells_invisible.png'),

('Carmilla', 'Sheridan Le Fanu', '/public/pdfs/Lefanu_carmilla.pdf', 'Fantastique', 250, 'Une jeune fille rencontre une mystérieuse vampire, mêlant fascination et danger.', '/public/covers/Lefanu_carmilla.png'),

('Le Horla', 'Guy de Maupassant', '/public/pdfs/Maupassant_Le_Horla.pdf', 'Fantastique', 320, 'Un homme est hanté par une présence invisible, explorant la folie et le surnaturel.', '/public/covers/Maupassant_Le_Horla.png'),

('La Belle et la Bête', 'Jeanne-Marie Leprince de Beaumont', '/public/pdfs/Leprince_de_Beaumont_La_Belle_et_la_Bete.pdf', 'Fantastique', 150, 'Conte classique sur la beauté intérieure, l’amour et la transformation magique.', '/public/covers/Leprince_de_Beaumont_La_Belle_et_la_Bete.png'),

('La Guerre des mondes', 'Herbert George Wells', '/public/pdfs/Wells_La_guerre_des_mondes.pdf', 'Science-fiction', 280, 'Des extraterrestres envahissent la Terre, provoquant panique et destruction.', '/public/covers/Wells_La_guerre_des_mondes.png'),

('Bel-Ami', 'Guy de Maupassant', '/public/pdfs/Maupassant_Bel_Ami.pdf', 'Drame', 250, 'Un homme ambitieux gravit les échelons sociaux à Paris en manipulant ceux qui l’entourent.', '/public/covers/Maupassant_Bel_Ami.png'),

('Une vie', 'Guy de Maupassant', '/public/pdfs/Maupassant_Une_vie.pdf', 'Drame', 320, 'L’histoire d’une femme confrontée à l’amour, à la trahison et aux épreuves de la société du XIXe siècle.', '/public/covers/Maupassant_Une_vie.png'),

('Les Dieux ont soif', 'Anatole France', '/public/pdfs/France_Les_dieux_ont_soif.pdf', 'Drame', 150, 'Pendant la Révolution française, un jeune révolutionnaire voit son idéalisme se transformer en fanatisme destructeur.', '/public/covers/France_Les_dieux_ont_soif.png'),

('La Fortune des Rougon', 'Emile Zola', '/public/pdfs/Zola_La_Fortune_des_Rougon.pdf', 'Drame', 280, 'Première partie de la saga des Rougon-Macquart, montrant les origines d’une famille sous le Second Empire.', '/public/covers/Zola_La_Fortune_des_Rougon.png'),

('Bouvard et Pécuchet', 'Gustave Flaubert', '/public/pdfs/Flaubert_Bouvard_et_Pecuchet.pdf', 'Drame', 400, 'Deux clercs naïfs tentent de maîtriser tous les savoirs du monde avec des résultats souvent absurdes et comiques.', '/public/covers/Flaubert_Bouvard_et_Pecuchet.png'),

('Orgueil et Préjugés', 'Jane Austen', '/public/pdfs/Austen_Orgueil_et_prejuges.pdf', 'Romance', 250, 'Elizabeth Bennet et Mr. Darcy doivent dépasser leurs différences et préjugés pour trouver l’amour véritable.', '/public/covers/Austen_Orgueil_et_prejuges.png'),

('Candide', 'Voltaire', '/public/pdfs/Voltaire_Candide.pdf', 'Philosophie', 320, 'Un jeune homme traverse le monde en gardant foi en l’optimisme malgré les catastrophes et les absurdités de la vie.', '/public/covers/Voltaire_Candide.png'),

('Les Bijoux', 'Guy de Maupassant', '/public/pdfs/maupassant_les_bijoux.pdf', 'Nouvelle', 150, 'Une femme obsédée par les bijoux révèle la vanité et l’illusion dans la société.', '/public/covers/maupassant_les_bijoux.png'),

('Le Joueur d échecs', 'Stefan Zweig', '/public/pdfs/Zweig_Le_joueur_dechecs.pdf', 'Nouvelle', 280, 'Un détenu apprend aux échecs pour résister psychologiquement à l’isolement.', '/public/covers/Zweig_Le_joueur_dechecs.png'),

('Les Fleurs du mal', 'Charles Baudelaire', '/public/pdfs/Baudelaire_Les_Fleurs_du_mal.pdf', 'Poesie', 400, 'Recueil de poèmes explorant la beauté, la mélancolie et le spleen.', '/public/covers/Baudelaire_Les_Fleurs_du_mal.png');