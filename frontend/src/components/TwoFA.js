import { useState } from "react";
import { getUser } from "../api/usersApi";
import { useNotification } from "../components/Notifications";
import styles from "./Components.module.css"

function TwoFA({ userId, onSuccess, onClose }) {
	const [code, setCode] = useState("");
    const { addNotification } = useNotification();

	async function handleVerify() {
		const res = await fetch("/api/users/verify-2fa", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ userId, code })
		});

		if (res.ok) {
            const data = await res.json();
            localStorage.setItem("token", data.token);
            const user = await getUser(userId);
            onSuccess(user, data.token);
		} else {
            addNotification("Code invalide", "error");
		}
	}

	return (
		<>
			<div className={styles.modalOverlay} onClick={onClose} />

			<div className={styles.modalBox}>
				<button className={styles.modalClose} onClick={onClose}>
					✕
				</button>

				<h2>Vérification 2FA</h2>

				<p>Entrez le code reçu</p>

				<input
					className={styles.modalInput}
					value={code}
					onChange={(e) => setCode(e.target.value)}
					placeholder="123456"
				/>

				<div className={styles.modalActions}>
					<button onClick={handleVerify}>
						Valider
					</button>
				</div>
			</div>
		</>
	);
}

export default TwoFA;
