import {useLocation} from 'react-router-dom';
import {useState} from 'react';
import Login from '../components/Login.js'
import Register from '../components/Register.js'
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../api/authApi";
import { useNotification } from "../components/Notifications";
import translateError from "../context/ErrorTranslation.js";
import styles from "./Pages.module.css";

function Authentification()
{
	const { user, logout } = useAuth();
	const location = useLocation();
	const [boolLog, setBoolLog] = useState(location.state);
    const { addNotification } = useNotification();
	let buttonText;

	async function handleLogout()
	{
		try
		{
			await logoutUser(user.id);
			logout();
		}
		catch (err)
		{
			err.then(e =>
			{
				addNotification(translateError(e.message), "error");
                addNotification("Erreur lors de la déconnexion", "error");
			})
		}
	}

	if (!boolLog)
		buttonText = "Créer un compte";
	else
		buttonText = "Connexion";
	return(
		<div className={styles.authentification}>
			{(!user && !boolLog) && <Login />} 
			{(!user && boolLog) && <Register setBoolLog={setBoolLog}/>} 
			{!user &&
			<button onClick={() => setBoolLog(!boolLog)}>
				{buttonText}
			</button>} 
			{user &&
				<button onClick={handleLogout}>
					Vous êtes déjà connecté·e.
					<br/>
					Cliquez ici pour vous déconnecter.
				</button>
			}
		</div>
	);
}

export default Authentification;
