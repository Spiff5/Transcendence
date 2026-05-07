import Comments from './Comments';
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { addBookToLibrary, delBookFromLibrary, getUserBooks } from "../api/userBookApi";
import { useNotification } from "../components/Notifications";
import  translateError  from "../context/ErrorTranslation.js";
import styles from "./Components.module.css"

// BookWindow is the window opening when clicking on a book
function BookWindow({ book, setOpenedBook })
{
	const [isSubmitting, setIsSubmitting] = useState(false);
	const { user } = useAuth();
	const [inLibrary, setInLibrary] = useState(false);
	const { addNotification } = useNotification();

	async function isInLibrary()
	{
		if (!user)
			return;
		try
		{
			let library = await getUserBooks(user.id);
			const found = library.some((content) => content.id === book.id);
			setInLibrary(found);
		}
		catch (err)
		{
			err.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
		}
	}

	// Adds or deletes book from user's library
	async function toggleFav()
	{
		if (!user)
		{
			addNotification("Vous devez être connecté.e pour ajouter un livre à votre bibliothèque.", "error");
			return;
		}
		try
		{
			setIsSubmitting(true);

			if (inLibrary)
				await delBookFromLibrary(user.id, book.id);
			else
				await addBookToLibrary(user.id, book.id);

			setInLibrary(!inLibrary);
		}
		catch (err)
		{
			err.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
		}
		finally
		{
			setIsSubmitting(false);
		}
	}

	useEffect(() => {
		isInLibrary();
	});

	return (
		<>
			<div
				className={styles.hidingBackground}
				id={"hidingBackground" + book.id}
				onClick={() => setOpenedBook(-1)}
			/>
			<div className={styles.bookWindow} id={book.id}>
				<div className={styles.bookHeader}>
					<button
						className="favButton"
						onClick={toggleFav}
						disabled={isSubmitting}
					>
						{isSubmitting ? "..." : (inLibrary ? "❤️" : "🤍")}
					</button>
                    <button
						className={styles.closeButton}
						onClick={() => setOpenedBook(-1)}
					>
						X
					</button>
				</div>

				<div className={styles.coverDiv}>
					<img
						src={`${window.location.origin}${book.cover_url}`}
						alt="Cover"
						className={styles.coverImagePopup}
					/>
				</div>

				<div className={styles.rightColumn}>
					<a
						href={`${window.location.origin}${book.pdf_url}`}
						target="_blank"
						className={styles.bookInfos}
						rel="noreferrer"
					>
						<i>{book.title}</i> - {book.author}
						<br />
						<p>Cliquez ici pour lire le pdf</p>
					</a>
					<div className={styles.synopsis}>
						{!book.description && (
							<p>Ce livre parle de choses diverses et variées.</p>
						)}
						{book.description && (
							<p>{book.description}</p>
						)}
					</div>
				</div>

				<Comments user={user} book={book} />

			</div>
		</>
	);
}

export default BookWindow;
