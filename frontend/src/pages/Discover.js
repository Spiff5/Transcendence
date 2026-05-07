import { useState, useEffect } from "react";
import  useGlobalData  from "../context/GlobalData";
import { useAuth } from "../context/AuthContext";
import { authFetch } from "../api/authFetch.js";
import { addBookToLibrary } from "../api/userBookApi";
import { useNotification } from "../components/Notifications";
import styles from "./Pages.module.css";


// Cette page affiche les livres un par un.
// L'utilisateur peut passer un livre ou l'ajouter à sa bibliothèque.
function BookCard({currentBook, showTooltip, setShowTooltip})
{
	return (
		<div
			className={styles.bookCard}
			onMouseEnter={() => setShowTooltip(true)}
			onMouseLeave={() => setShowTooltip(false)}
		>
			<h2 style={{ marginTop: 0 }}><i>{currentBook.title}</i></h2>
			<p>{currentBook.author}</p>
                {currentBook.cover_url && <img
                    src={`${window.location.origin}${currentBook.cover_url}`}
                    alt={"Cover"}
                />}
			{showTooltip && <Tooltip currentBook={currentBook}/>}
		</div>
	);
}
	
function Tooltip({currentBook})
{
	return (
		<div className={styles.toolTip}>
			<strong>{currentBook.title}</strong>
			<br />
			<strong>Auteur: </strong> {currentBook.author}
			<br />
			<strong>Genre: </strong>{currentBook.genres}
			<br />
			<strong>Description: </strong> {currentBook.description || "Non disponible."}
		</div>);
}

function SwipeButtons({handleSkip, handleLike, isSubmitting})
{
	if (isSubmitting)
		return (<p>Chargement..</p>);
	return (
		<div className={styles.buttonDiscover}>
			<button
				onClick={handleSkip}
				disabled={isSubmitting}
				className={styles.passButton}
			>
				⬅ Passer
			</button>
			<button
				onClick={handleLike}
				disabled={isSubmitting}
				className={styles.addButton}
			>
				➡ Ajouter à ma bibliothèque
			</button>
		</div>
	);
}

function Discover() {
  const { loading, error } = useGlobalData();
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingRecs, setLoadingRecs] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);
  const [currentBook, setCurrentBook] = useState(null);

  async function fetchNextBook() {
	try {
		setIsSubmitting(true);
		const res = await authFetch(`/api/recommendations/${user.id}`);

		if (!res.ok) {
			throw new Error("Erreur API - Recommender");
		}
		const data = await res.json();
		setCurrentBook(data);
		setIsSubmitting(false);
	} catch (e) {
		addNotification("Erreur recommandation", "error");
	}
  }

	useEffect(() => {
		async function fetchRecs() {
			if (!user) return;
		
			try {
				await fetchNextBook();
			} catch (e) {
				addNotification("Erreur lors du chargement des recommandations", "error");
			} finally {
				setLoadingRecs(false);
			}
		}
		fetchRecs();
  	}, [user]);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error.message}</p>;
  if (loadingRecs) return <p>Chargement des recommandations...</p>;

  if (currentBook?.empty) return <p>Aucun livre disponible.</p>;

  async function handleSkip() {
	if (isSubmitting)
		return;
	if (user) {
		setIsSubmitting(true);
		await authFetch("/api/interactions", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				user_id: user.id,
				book_id: currentBook.id,
				type: "skip"
			})
		});
		setIsSubmitting(false);
	}
	await fetchNextBook()
  }

  async function handleLike() {
	if (!user) {
      addNotification("Vous devez être connecté.e pour ajouter un livre à votre bibliothèque.", "error");
      return;
    }

	if (isSubmitting) return;
	setIsSubmitting(true);

	await authFetch("/api/interactions/like", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			user_id: user.id,
			book_id: currentBook.id,
		})
	})

    try {
      await addBookToLibrary(user.id, currentBook.id);

      await fetchNextBook();
      setShowTooltip(false);
    } catch (err) {
        addNotification("Erreur lors de l'ajout à la bibliothèque.", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

	return (
		<div className={styles.discover}>
			<h1>Découverte</h1>
			<BookCard
				currentBook={currentBook}
				showTooltip={showTooltip}
				setShowTooltip={setShowTooltip}
			/>
			<SwipeButtons
				handleSkip={handleSkip}
				handleLike={handleLike}
				isSubmitting={isSubmitting}
			/>
		</div>
	);
}

export default Discover;
