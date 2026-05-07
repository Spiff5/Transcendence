import { useAuth } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { logoutUser } from "../api/authApi";
import { getUserBooks, updateUserBookStatus, delBookFromLibrary } from "../api/userBookApi";
import { getUser } from "../api/usersApi";
import { useEffect, useState } from "react";
import FriendWindow from "../components/FriendWindow.js"
import { useNotification } from "../components/Notifications";
import translateError from "../context/ErrorTranslation.js";
import styles from "./Pages.module.css";

function ProfileCard({ displayedUser }) {
	const { user, logout } = useAuth();
	const navigate = useNavigate();
    const { addNotification } = useNotification();

	async function handleLogout() {
		if (!user)
			return;
		try {
			await logoutUser(user.id);
			logout();
			navigate("/authentification");
		} catch (err) {
			err.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
		}
	}

	if (!displayedUser)
		return <p>Chargement du profil...</p>;

	return (
		<div className={styles.profileCard}>
			<div className={styles.profileHeaderRow}>
				<h1>Profil</h1>
				{(displayedUser.id === user.id) && 
				<button
					className={styles.editBtn}
					onClick={() => navigate("/edit")}
				>
					Éditer le profil
				</button>}
			</div>
			<div className={styles.profileInfo}>
				<p><strong>Nom :</strong> {displayedUser.username}</p>
				<p><strong>Statut :</strong> {displayedUser.is_on_line ? "En ligne" : "Hors ligne"}</p>
				<p>
					<strong>Créé le :</strong>{" "}
					{new Date(displayedUser.create_at).toLocaleDateString("fr-FR")}
				</p>
			</div>
			<div className={styles.profileActions}>
				{(displayedUser.id === user.id) &&
				<button className="logoutBtn" onClick={handleLogout}>
					Se déconnecter
				</button>}
			</div>
		</div>
	);
}

function Library({ user, id, displayedUser }) {
	const [myBooks, setMyBooks] = useState([]);
	const [loadingBooks, setLoadingBooks] = useState(true);
	const [booksError, setBooksError] = useState(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const targetUserId = id ? Number(id) : user?.id;
	const isOwnProfile = !id || Number(id) === Number(user?.id);
    const { addNotification } = useNotification();

	useEffect(() => {
		async function fetchMyBooks() {
			if (!user || !targetUserId) {
				setLoadingBooks(false);
				return;
			}

			try {
				setLoadingBooks(true);
				setBooksError(null);

				const books = await getUserBooks(targetUserId);
				setMyBooks(books);
			} catch (err) {
				err.then(e =>
				{
					addNotification(translateError(e.message), "error");
					setBooksError(translateError(e.message));
				})
			} finally {
				setLoadingBooks(false);
			}
		}

		fetchMyBooks();
	}, [user, targetUserId]);

	async function handleMarkCompleted(book) {
		await updateUserBookStatus(user.id, book.id, "completed");
		setMyBooks(prev =>
			prev.map(b =>
				b.id === book.id ? { ...b, status: "completed" } : b
			)
		);
	}

	async function handleReadBook(book) {
		try {
			if (!user) return;

			let newStatus = book.status ?? "not started";

			if (!book.status || book.status === "not started") {
				newStatus = "reading";
			} else if (book.status === "completed") {
				newStatus = "reading";
			} else if (book.status === "reading") {
				newStatus = "reading";
			} else if (book.status === "dropped") {
				newStatus = "reading";
			}

			await updateUserBookStatus(user.id, book.id, newStatus);

			setMyBooks(prev =>
				prev.map(b =>
					b.id === book.id
						? {
							...b,
							status: newStatus,
							last_opened_at: new Date().toISOString(),
						}
						: b
				)
			);

			window.open(
				`${window.location.origin}${book.pdf_url}`,
				"_blank",
				"noopener,noreferrer"
			);
		} catch (err) {
			err.then (e =>
			{
				addNotification(translateError(e.message), "error");
			})
            addNotification("Impossible d'ouvrir le livre", "error");
		}
	}

	async function handleDeleteBook(bookId) {
		try {
			setIsSubmitting(true);
			await delBookFromLibrary(user.id, bookId);
			setMyBooks(prev => prev.filter(book => book.id !== bookId));
            addNotification("Le livre a été supprimé", "success");
		} catch (err) {
			err.then (e =>
			{
				addNotification(translateError(e.message), "error");
			})
            addNotification("Impossible de supprimer le livre", "error");
		} finally {
			setIsSubmitting(false);
		}
	}

	if (loadingBooks) return <p>Chargement de votre bibliothèque...</p>;
	if (booksError) return <p>Erreur</p>;

	return (
		<div className={styles.profileCard}>
			<h2>
				{isOwnProfile
					? "Ma bibliothèque"
					: `Bibliothèque de ${displayedUser?.username || "cet utilisateur"}`}
			</h2>

			{myBooks.length === 0 ? (
				<p>
					{isOwnProfile
						? "Vous n'avez encore ajouté aucun livre."
						: "Cet utilisateur n'a encore ajouté aucun livre."}
				</p>
			) : (
				myBooks.map((book) => {
					const isInactive =
						book.status === "reading" &&
						book.last_opened_at &&
						(Date.now() - new Date(book.last_opened_at).getTime()) >
						1000 * 60 * 60 * 24 * 7;

					return (
						<div key={book.id} className={styles.bookRow}>
							<div className={styles.bookItem}>
                                <div className={styles.bookContent}>
                                    {book.cover_url && <img
                                        src={`${window.location.origin}${book.cover_url}`}
                                        alt={"Cover"}
                                        className={styles.coverInProfile}
                                    />}
                                    <div className={styles.bookInfos}>
                                        <div className={styles.bookHeader}>
                                            <strong>{book.title}</strong>
                                            <span className={styles.bookStatus}>
                                                Status :{" "}
                                                {(!book.status || book.status === "not started") && "À commencer"}
                                                {book.status === "reading" && !isInactive && "En cours"}
                                                {book.status === "reading" && isInactive && "Abandonné (inactif)"}
                                                {book.status === "completed" && "Terminé"}
                                                {book.status === "dropped" && "Abandonné"}
                                            </span>
                                        </div>
								        <p>{book.author}</p>
			
                                        {isOwnProfile && <div className={styles.bookActions}>
                                            <button onClick={() => handleReadBook(book)}>
                                                {(!book.status || book.status === "not started") && "Lire"}
                                                {book.status === "reading" && !isInactive && "Continuer"}
                                                {book.status === "reading" && isInactive && "Reprendre"}
                                                {book.status === "completed" && "Recommencer"}
                                                {book.status === "dropped" && "Reprendre"}
                                            </button>

                                            {book.status === "reading" && !isInactive && (
                                                <button onClick={() => handleMarkCompleted(book)}>
                                                    Terminer
                                                </button>
                                            )}
                                        </div>}
                                    </div>
                                </div>
							</div>

							{isOwnProfile && <div className="trashButton">
								<button
									onClick={() => handleDeleteBook(book.id)}
									disabled={isSubmitting}
									title="Supprimer de la bibliothéque"
								>
									🗑️
								</button>
							</div>}
						</div>
					);
				})
			)}
		</div>
	);
}

function Profile() {
	const { user } = useAuth();
    const { addNotification } = useNotification();
	const { id } = useParams();

	const [Curuser, setCuruser] = useState(null);
	const [displayedUser, setDisplayedUser] = useState(null);

	useEffect(() => {
		async function fetchUsers() {
			if (!user) {
				setCuruser(null);
				setDisplayedUser(null);
				return;
			}

			try {
				const current = await getUser(user.id);
				setCuruser(current);

				if (id && Number(id) !== Number(user.id)) {
					const other = await getUser(id);
					setDisplayedUser(other);
				} else {
					setDisplayedUser(current);
				}
			} catch (err) {
				err.then (e =>
				{
					addNotification(translateError(e.message), "error");
				})
				setCuruser(null);
				setDisplayedUser(null);
			}
		}

		fetchUsers();
	}, [user, id]);

	if (!user) return <p>Vous n'êtes pas connecté</p>;

	return (
		<div className={styles.profileLayout}>
			<div className={styles.profileMain}>
				<ProfileCard displayedUser={displayedUser} />
				<Library user={user} id={id} displayedUser={displayedUser} />
			</div>

			<FriendWindow user={user} Curuser={Curuser} />
		</div>
	);
}

export default Profile;
