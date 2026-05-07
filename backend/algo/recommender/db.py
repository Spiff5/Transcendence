import psycopg2
import os

def get_connection():
    return psycopg2.connect(
        host=os.getenv("DB_HOST", "database"),
        database=os.getenv("DB_NAME", "transcendence"),
        user=os.getenv("DB_USER", "transcendence"),
        password=os.getenv("DB_PASSWORD", "passwd")
    )

def get_books(conn):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT id, title, author, description, genres, cover_url
            FROM books
        """)
        rows = cur.fetchall()
    
    return [
        {
            "id": r[0],
            "title": r[1],
            "author": r[2],
            "description": r[3],
            "genres": r[4],
            "cover_url": r[5]
        }
        for r in rows
    ]

def get_user_profile(conn, user_id):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT book_id, status, rating
            FROM user_books
            WHERE user_id = %s
        """, (user_id,))
        user_books = cur.fetchall()
    
    return [
        {
            "book_id": r[0],
            "status": r[1],
            "rating": r[2]
        }
        for r in user_books
    ]

def get_interactions(conn, user_id):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT book_id, type
            FROM interactions
            WHERE user_id = %s
        """, (user_id,))
        rows = cur.fetchall()
    
    return [
        {
            "book_id": r[0],
            "type": r[1]
        }
        for r in rows
    ]


def parse_pref(pref_string):
    if not pref_string:
        return {}
    
    prefs = {}
    for item in pref_string.split(","):
        try:
            key, val = item.split(":")
            prefs[key.strip()] = float(val)
        except:
            prefs[item.strip()] = 1.0 #fallback
    return prefs

def get_user_preferences(conn, user_id):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT genre_preference, author_preference
            FROM users
            WHERE id = %s
        """, (user_id,))
        row = cur.fetchone()
    if row is None:
        return {
            "genres": {},
            "authors": {}
        }
    return {
        "genres": parse_pref(row[0]),
        "authors": parse_pref(row[1])
    }

def get_recent_swipes(conn, user_id, limit=15):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT book_id
            FROM user_recent_swipes
            WHERE user_id = %s
            ORDER BY created_at DESC
            LIMIT %s
        """, (user_id, limit))
        rows = cur.fetchall()

    return [r[0] for r in rows]

def add_recent_swipe(conn, user_id, book_id, max_size=15):
    with conn.cursor() as cur:
        cur.execute("""
            INSERT INTO user_recent_swipes (user_id, book_id)
            VALUES (%s, %s)
        """, (user_id, book_id))

        cur.execute("""
            DELETE FROM user_recent_swipes
            WHERE id NOT IN (
                SELECT id FROM user_recent_swipes
                WHERE user_id = %s
                ORDER BY created_at DESC
                LIMIT %s
            )
            AND user_id = %s
        """, (user_id, max_size, user_id))

    conn.commit()