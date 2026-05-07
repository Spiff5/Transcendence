import { useState, useEffect } from "react";
import { authFetch } from "../api/authFetch";
import { useAuth } from "../context/AuthContext";

function useGlobalData() {
  const { token } = useAuth();
  const [data, setData] = useState({
    books: [],
    users: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function fetchAll() {
      try {
        // Books : public, pas besoin de token
        const booksRes = await fetch("/api/books");
        let books = [];
        if (booksRes.ok) {
          const text = await booksRes.text();
          const json = text ? JSON.parse(text) : [];
          books = json.map((book) => ({
            ...book,
            genres: book.genres, // plus de double tableau
          }));
        } else {
          console.error(`books → ${booksRes.status}`);
        }

        // Users : seulement si connecté
        let users = [];
        if (token) {
          const usersRes = await authFetch("/api/users");
          if (usersRes.ok) {
            const text = await usersRes.text();
            users = text ? JSON.parse(text) : [];
          } else {
            console.error(`users → ${usersRes.status}`);
          }
        }

        setData({ books, users, loading: false, error: null });
      } catch (err) {
        setData((d) => ({ ...d, loading: false, error: err }));
      }
    }

    fetchAll();
  }, [token]);

  return data;
}

export default useGlobalData;
