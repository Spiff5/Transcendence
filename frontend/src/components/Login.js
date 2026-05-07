import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { getUser } from "../api/usersApi.js";
import { useAuth } from "../context/AuthContext";
import TwoFA from "../components/TwoFA";
import translateError from "../context/ErrorTranslation.js";
import styles from "./Components.module.css"

function Login() {
	const navigate = useNavigate();
	const { login } = useAuth();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const [errors, setErrors] = useState("");

	const [show2FA, setShow2FA] = useState(false);
	const [pendingUserId, setPendingUserId] = useState(null);

	const disabled =
		!email || !password ||
		email.length > 100 || password.length > 100;

	async function handleSubmit(e) {
		e.preventDefault();

		try {
			const result = await loginUser({ email, password });

			// CAS 2FA
			if (result.message === "2FA required") {
				setPendingUserId(result.userId);
				setShow2FA(true);
				return;
			}

			const user = await getUser(result.userId);
			login(user, result.token);
			navigate("/discover");

		} catch (err) {
			err.then(e => {
				if (typeof e.message === "string") {
					setErrors([<li>{translateError(e.message)}</li>]);
				} else {
					setErrors(
						e.message.map(error => (
							<li key={error.id}>
								{translateError(error)}
							</li>
						))
					);
				}
			});
		}
	}

	function handle2FASuccess(user, token) {
		login(user, token);
		setShow2FA(false);
		navigate("/discover");
	}

	return (
        <div className={styles.auth}>
          <form onSubmit={handleSubmit} className={styles.connexionForm}>
            <h1>Connexion</h1>
      
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              className={styles.connexionInput}
              onChange={(e) => setEmail(e.target.value)}
            />
      
            <input
              type="password"
              placeholder="Votre mot de passe"
              value={password}
              className={styles.connexionInput}
              onChange={(e) => setPassword(e.target.value)}
            />
      
            <button disabled={disabled} type="submit">
              Se connecter
            </button>
      
            {errors.length !== 0 && <ol className={styles.registerError}>{errors}</ol>}
          </form>
      
          {show2FA && (
            <TwoFA
              userId={pendingUserId}
              onSuccess={handle2FASuccess}
              onClose={() => setShow2FA(false)}
            />
          )}
        </div>
    );
}

export default Login;
