import { authFetch } from "./authFetch";

export async function loginUser(credentials) {
  const res = await fetch("/api/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!res.ok)
	throw (res.json());

  return res.json();
}

export async function logoutUser(userId) {
  const res = await authFetch(`/api/users/logout/${userId}`, {
    method: "POST",
  });

  if (!res.ok)
	throw (res.json());

  return res.json();
}
