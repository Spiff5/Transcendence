import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer

def build_tfidf(books):
    corpus = [
        f"{b['title']} {b['author']} {b['genres']} {b.get('description','')}"
        for b in books
    ]
    vectorizer = TfidfVectorizer()
    matrix = vectorizer.fit_transform(corpus)
    return vectorizer, matrix

def cosine_sim(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-8)

def social_boost(book_id, interactions):
        bscore = 0
        for i in interactions:
            if i["book_id"] == book_id:
                if i["type"] == "like":
                    bscore += 0.2
                elif i["type"] == "share":
                    bscore += 0.3
                elif i["type"] == "comment":
                    bscore += 0.1
        return bscore

def genre_score(book_genre, prefs):
    if not book_genre:
         return 0
    score = 0
    for g in book_genre.split(","):
          score += prefs.get(g.strip(), 0)
    return score
