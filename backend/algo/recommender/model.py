import numpy as np
from utils import cosine_sim
from feedback import normalize
from utils import social_boost, genre_score

class Recommender:
    def __init__(self, books, tfidf_matrix):
        self.books = books
        self.matrix = tfidf_matrix.toarray()
        self.id_to_index = {b["id"]: i for i, b in enumerate(books)}


    def score(self, user_vector, book_idx, user_prefs, interactions):
        book_vec = self.matrix[book_idx]
        sim = cosine_sim(user_vector, book_vec)

        book = self.books[book_idx]

        genre_bonus = genre_score(book["genres"], user_prefs["genres"]) * 0.3
        author_bonus = user_prefs["authors"].get(book["author"], 0) * 0.4

        social = social_boost(book["id"], interactions)

        return sim + genre_bonus + author_bonus + social

    def build_user_profile(self, user_books):
        vectors = []

        for ub in user_books:
            idx = self.id_to_index.get(ub["book_id"])
            if idx is None:
                continue
            vec = self.matrix[idx]
            weight = 0
            if ub["rating"]:
                weight += ub["rating"] / 5
            if ub["status"] == "completed":
                weight += 1
            elif ub["status"] == "dropped":
                weight -= 1
            vectors.append(vec * weight)
        
        if not vectors:
            return np.zeros(self.matrix.shape[1])
        return normalize(np.sum(vectors, axis=0))