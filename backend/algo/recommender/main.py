import json
import sys

from db import get_connection, get_books, get_user_profile, get_interactions, get_user_preferences, add_recent_swipe, get_recent_swipes
from utils import build_tfidf
from model import Recommender
from feedback import apply_feedback
from swipe_engine import SwipeEngine

_cached = {}

def get_recommendation(user_id):
    global _cached

    conn = get_connection()

    user_books = get_user_profile(conn, user_id)
    user_pref = get_user_preferences(conn, user_id)
    interactions = get_interactions(conn, user_id)
    recent_ids = get_recent_swipes(conn, user_id)

    if "model" not in _cached:
        books = get_books(conn)
        vectorizer, tfidf_matrix = build_tfidf(books)
        rec = Recommender(books, tfidf_matrix)

        _cached["model"] = {
            "books": books,
            "rec": rec
        }
    else:
        books = _cached["model"]["books"]
        rec = _cached["model"]["rec"]

    seen_ids = set([ub["book_id"] for ub in user_books])
    seen_ids.update(recent_ids)

    user_cache_key = f"user_vector_{user_id}"

   
    user_vector = rec.build_user_profile(user_books)

    matrix = rec.matrix
    id_to_index = rec.id_to_index

    for i in interactions:
        seen_ids.add(i["book_id"])

        idx = id_to_index.get(i["book_id"])
        if idx is None:
                continue
        book_vec = rec.matrix[idx]
        user_vector = apply_feedback(user_vector, book_vec, i["type"])

    swipe = SwipeEngine(
        books, 
        rec, 
        user_vector, 
        seen_ids, 
        user_prefs=user_pref,
        interactions=interactions,
        recent_ids=recent_ids
    )

    r = swipe.next_book()
    if not r:
        return {"empty": True}

    book, score, _ = r

    add_recent_swipe(conn, user_id, book["id"])

    return {
            "id": book["id"],
            "title": book["title"],
            "author": book["author"],
            "genres": book["genres"],
            "description": book["description"],
            "cover_url": book["cover_url"],
            "score": float(score)
    }
    

if __name__ == "__main__":
    user_id = sys.argv[1]
    recs = get_recommendation(user_id)
    print(json.dumps(recs))