import { authFetch } from "./authFetch";

// Recherche des utilisateurs par pseudo
export async function searchUsers(username)
{
  const res = await authFetch(`/api/users/search/${encodeURIComponent(username)}`, {
  });

  if (!res.ok)
	throw(res.json());

  return res.json();
}
