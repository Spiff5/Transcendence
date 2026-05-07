import { authFetch } from "./authFetch";

// CREATE USER (public normalement)
export async function createUser(userData) { 
  const res = await fetch("/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData)
  });

	if (!res.ok)
		throw(res.json());
	return res.json();
}

// GET USER (protégé -> authFetch)
export async function getUser(userId) {
  
    const res = await authFetch(`/api/users/${userId}`, {
    });

	if (!res.ok)
		throw(res.json());
	return res.json();
}

export async function updateUser(userId, data) {
  const res= await authFetch(`/api/users/${userId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data)
  });

  if (!res.ok)
	throw (res.json()); 

  return res.json();
}

export async function changePassword(userId, old_password, new_password) {
    const res = await authFetch(`/api/users/${userId}/password`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ old_password, new_password })
    });
  
    if (!res.ok)
      throw res.json();
  
    return res.json();
}