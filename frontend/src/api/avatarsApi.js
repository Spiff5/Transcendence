import { authFetch } from "./authFetch";

export async function createAvatar(avatarData) { 
  const res = await authFetch(`/api/users/avatars`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(avatarData) 
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(JSON.stringify(error));
  }
	return res.json();
}

export async function getAvatars()
{ 
    const res = await authFetch(`/api/users/avatars`, {
    method: "GET",
    headers: {
        "Content-Type": "application/json",
        }
    });
  
      if (!res.ok)
        throw (res.json());
  
      return (res.json());
}

export async function getAvatar(avatarId)
{
    const res = await authFetch(`/api/users/avatars/${avatarId}`, {
    });

    if (!res.ok)
    	throw (res.json());
  
	return (res.json());
}
