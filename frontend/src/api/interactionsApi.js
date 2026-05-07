import { authFetch } from "./authFetch";

export async function getBookComments(bookId)
{
	const res = await fetch(`/api/interactions/book/${bookId}`,
		{
			method: "GET",
		});

	if (!res.ok)
		throw (res.json());

	return res.json();
}

export async function postComment(user_id, book_id, comment)
{
	const res = await authFetch(`/api/interactions/`,
		{
			method: "POST",
			headers:
				{
					"Content-Type": "application/json",
				},
			 body: JSON.stringify(
				{
					"user_id": user_id,
					"book_id": book_id,
					type: "comment",
					"comment": comment
				})
		});

	if (!res.ok)
		throw (res.json());

	return res.json();
}
