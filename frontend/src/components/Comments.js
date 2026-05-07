import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {getBookComments, postComment} from '../api/interactionsApi.js';
import useWebSocket from "react-use-websocket";
import { useNotification } from "../components/Notifications";
import translateError from "../context/ErrorTranslation.js";
import styles from "./Components.module.css"

//Comment section that is inside BookWindow
function Comments({user, book})
{
	const	[comment, setComment] = useState("");
	const	[isSubmitting, setIsSubmitting] = useState(false);
	const	[needUpdate, setNeedUpdate] = useState(true);
	const	[commentsList, setCommentsList] = useState();
	const	navigate = useNavigate();
    const { addNotification } = useNotification();
	const	wsURL = "https://localhost:8443/wss";

	const	{ sendJsonMessage, lastJsonMessage } = useWebSocket(wsURL, {
		queryParams: { id: (user ? user.id : -1) },
		share: true,
	})

	async function handleSubmit(e)
	{
		e.preventDefault();
		if (!user)
		{
            addNotification("Vous devez être connecté.e pour ajouter un commentaire.", "error");
			return ;
		}
		if (comment.trim() !== "")
		{
			try
			{
				setIsSubmitting(true);
				await postComment(user.id, book.id, comment.trim());
				sendJsonMessage({id: book.id, type: "comment"});
				setComment("");
				setNeedUpdate(true);
			}
			catch (err)
			{
				err.then(error =>
				{
					addNotification(translateError(error.message), "error");
				})
			}
			finally
			{
				setIsSubmitting(false);
			}
		}
	}

	useEffect(() =>
	{
		async function getComments()
		{
			try
			{
				let ans = await getBookComments(book.id);
				ans = ans.filter(comment => {return (comment.type === "comment")});
				ans.sort((a,b) => ((a.id < b.id) ? 1:-1)); 
				setCommentsList(ans.map((comment, id) =>
						(<li key={id}>
							<h4	style={{margin: "0px", cursor:"pointer"}}
								onClick={() => navigate(`/profile/${comment.user_id}`)}
							>
								{comment.username}:
							</h4>
							<p style={{margin: "0px", "margin-left": "5%"}}>
								{comment.comment}
							</p> 
							<br/>
						</li>)));
			}
			catch (err)
			{
				err.then(e => {
					addNotification(translateError(e.message), "error");
				})
			}
		}

		if (needUpdate)
		{
			setNeedUpdate(false);
			getComments();
		}

	}, [book.id, needUpdate, navigate]);

	if (lastJsonMessage && (lastJsonMessage.type === "comment") && (lastJsonMessage.id !== -1))
	{
		if (Number(lastJsonMessage.id) === book.id)
			setNeedUpdate(true);
		lastJsonMessage.id = -1;
	}


	return (
		<div className={styles.comments}>
			<form 
				style={{display: "flex", "flex-direction": "column"}}
				onSubmit={handleSubmit}>
				<textarea
                    className={styles.commentBox}
					type="text"
					name="comment"
					rows="2"
					placeholder="Votre commentaire"
					value={comment}
					onChange={(e) => setComment(e.target.value)}
					maxLength={250}
				/>
				<button
					disabled={isSubmitting}
					type="submit"
				>
					Commenter
				</button>
			</form>
			<ol className={styles.commentsList}>
				{commentsList}
			</ol>
		</div>
	);
}

export default Comments;
