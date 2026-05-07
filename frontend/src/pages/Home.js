import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { useAuth } from "../context/AuthContext";
import styles from "./Pages.module.css";

// Page d'accueil du site.
// Il y a le nom du site, une barre de recherche  et des liens vers la connexion et la création de compte.
function Home()
{
	const	navigate = useNavigate();
	const	input = useRef();	
	const { user } = useAuth();

	function handleChange(e)
	{
		e.preventDefault();
		input.current = e.target.value;
	}

	return (
		<div className={styles.homePage}>
			<h1 style={{ fontSize: "3rem", marginBottom: "10px", color: "white" }}>
				Bibliothéik
			</h1>
			<div className={styles.homeResearch}>
				<input
					id="search"
					type="search"
					autocomplete = "on"
					className={styles.searchBar}
					placeholder="Rechercher un livre ou un·e auteur·ice"
					value={input.current}
					onChange={handleChange}
					maxLenght ={250}
				/>
				<button onClick={() =>
					navigate("/research", {state: {input: input.current}})}>
					Chercher
				</button>
			</div>
			{!user &&
				<div className={styles.buttons}>
					<button onClick={() =>
					  navigate("/authentification", {state: false} )}>
					  Connexion
					</button>
					<button onClick={() =>
					  navigate("/authentification", {state: true} )}>
					  Créer un compte
					</button>
				</div>
			}
		</div>
	);
}

export default Home;
