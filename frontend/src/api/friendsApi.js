import { authFetch } from "./authFetch";

// Récupère la liste des amis acceptés d'un utilisateur
export async function getUserFriends(userId) {
  const res = await authFetch(`/api/friends/user/${userId}`, {
    headers: {
    },
  });

  if (res.status === 404) {
    return [];
  }

  if (!res.ok)
	throw(res.json());

  return res.json();
}

// Envoie une demande d'ami
export async function addFriend(userId, friendId) {
  const res = await authFetch(`/api/friends`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      user_id: String(userId),
      friend_id: String(friendId),
    }),
  });

  if (!res.ok)
	throw(res.json());

  return res.json();
}

// Récupère les demandes d'amis reçues
export async function getFriendRequests(userId) {
  const res = await authFetch(`/api/friends/requests/${userId}`, {
  });

  if (res.status === 404) {
    return [];
  }

  if (!res.ok)
	throw(res.json());

  return res.json();
}

// Accepte une demande d'ami
export async function acceptFriendRequest(senderId, receiverId) {
  const res = await authFetch(`/api/friends/accept/${senderId}/${receiverId}`, {
    method: "PATCH",
  });

  if (!res.ok)
	throw(res.json());

  return res.json();
}

// Retire un ami
export async function removeFriend(userId, friendId) {
  const res = await authFetch(`/api/friends/${userId}/${friendId}`, {
    method: "DELETE",
  });

  if (!res.ok)
	throw(res.json());

  return res.json();
}
