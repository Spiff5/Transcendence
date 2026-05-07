import { authFetch } from "./authFetch";

// Récupère tous les livres de la bibliothèque d'un utilisateur
export async function getUserBooks(userId) {
  const res = await authFetch(`/api/user-book/user/${userId}`, {
  });

  if (!res.ok)
    throw (res.json());

  return res.json();
}

// Ajoute un livre à la bibliothèque d'un utilisateur
export async function addBookToLibrary(userId, bookId) {
  const res = await authFetch("/api/user-book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: String(userId),
      book_id: String(bookId),
      fields: {},
    }),
  });

  if (!res.ok)
    throw (res.json());

  return res.json();
}

// Supprime un livre de la bibliothèque d'un utilisateur
export async function delBookFromLibrary(userId, bookId) {
  const res = await authFetch(`/api/user-book/${userId}/${bookId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok)
    throw (res.json());

  return res.json();
}

// Mettre à jour le statut d’un livre
export async function updateUserBookStatus(userId, bookId, status) {
    const res = await authFetch(`/api/user-book/${userId}/${bookId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });
  
  if (!res.ok)
    throw (res.json());
  
    return res.json();
}
