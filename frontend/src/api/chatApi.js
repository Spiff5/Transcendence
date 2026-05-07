import { authFetch } from "./authFetch";

export async function getChats(user1, user2)
{
  const res = await authFetch(`/api/chats/${user1}/${user2}`, {
    method: "GET",
    headers: {
    },
  });

  if (!res.ok)
	throw(res.json());

  return res.json();
}

export async function sendMessage(sender_id, received_id, message) {
  const res = await authFetch(`/api/chats`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender_id: String(sender_id),
      received_id: String(received_id),
	  message: String(message)
    }),
  });

  if (!res.ok)
	throw(res.json());

  return res.json();
}
