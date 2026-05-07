import random

class SwipeEngine:
    def __init__(self, books, recommender, user_vector, seen_ids, user_prefs, interactions, recent_ids=None):
        self.books = books
        self.rec = recommender
        self.user_vector = user_vector
        self.seen_ids = set(seen_ids)
        self.user_prefs = user_prefs
        self.interactions = interactions
        self.recent_ids = set(recent_ids or [])

    def next_book(self):
        candidates = []

        for i, book in enumerate(self.books):
            if book["id"] in self.seen_ids:
                continue
            if book["id"] in self.recent_ids:
                continue
            bscore = self.rec.score(
                self.user_vector, 
                i, 
                self.user_prefs,
                self.interactions
            )

            candidates.append((book, bscore, i))

        if not candidates:
            return None
        
        candidates = sorted(candidates, key=lambda x: x[1], reverse=True)

        top_k = max(5, len(candidates)//10)

        if random.random() < 0.7:
                return candidates[0]
        else:
             return random.choice(candidates[:top_k])