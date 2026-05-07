import numpy as np

def normalize(v):
    return v / (np.linalg.norm(v) + 1e-8)

def apply_feedback(user_vector, book_vector, action):
    if action == "like":
        return normalize(user_vector + 0.3 * book_vector)
    elif action in ["drop", "skip"]:
        return normalize(user_vector - 0.5 * book_vector)
    return user_vector