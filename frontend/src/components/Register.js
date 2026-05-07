import { useState } from "react";
import { createUser } from "../api/usersApi";
import translateError from "../context/ErrorTranslation.js"
import { useNotification } from "../components/Notifications";
import styles from "./Components.module.css"

// Permet de créer un nouvel utilisateur.
function Register({setBoolLog})
{
	const	[username, setUsername] = useState("");
	const	[email, setEmail] = useState("");
	const	[password, setPassword] = useState("");
	const	[nameError, setNameError] = useState("");
	const	[emailError, setEmailError] = useState("");
	const	[passwordError, setPasswordError] = useState("");
	const	[backErrors, setBackErrors] = useState([]);
	const	[isSubmitting, setIsSubmitting] = useState(false);
	const	[selectedGenres, setSelectedGenres] = useState([]);
	const	[selectedAuthors, setSelectedAuthors] = useState([]);
	const	genresList = ["Action", "Aventure", "Policier", "Horreur", "Fantastique", "Science-fiction", "Drame", "Romance"];
	const	authorsList = ["Alexandre Dumas", "Jules Verne", "Arthur Conan Doyle", "Guy de Maupassant", "Jane Austen"];
  const { addNotification } = useNotification();
	let	errorList = null;

	//Tries to create an account
	async function handleSubmit(e)
	{
		e.preventDefault();
		try
		{
			setIsSubmitting(true);
			await createUser({
				username,
				email,
				password,
				genre_preference: selectedGenres.join(","),
    			author_preference: selectedAuthors.join(",")
			});
			addNotification("Votre compte a bien été créé", "success");
			setBoolLog(false);
		}
		catch (err)
		{
			err.then(error =>
			{
				if (typeof(error.message) === "string")
					setBackErrors([error.message]);
				else
					setBackErrors(error.message);
			});
		}
		finally
		{
			setIsSubmitting(false);
		}
	}

	//Checks the size of entree + if username is already taken
	//and sets the differents errors accordingly
	function handleErrors(varName, value, error, errorSetter, min, max)
	{
		const len = value.length;

		if (len > max && (error === ""))
			errorSetter("La taille de votre " + varName + "  ne doit pas excéder " + max + " caractères.");
		else if (len < min && (error === ""))
			errorSetter("Votre " + varName + "  doit faire au moins " + min + " caractères.");
		else if (error !== "" && min <= len && len <= max
				&& error !== "Ce nom est déjà pris.")
			errorSetter("");
	}

	function handleSelect(value, list, setter) {
    	if (list.includes(value)) {
        	setter(list.filter(v => v !== value));
    	} else if (list.length < 2) {
        	setter([...list, value]);
    	}
	}

	function createErrorList(error)
	{
		if (error !== "")
		{
			if (errorList)
				errorList = [...errorList, error];
			else
				errorList = [error];
		}
	}

	handleErrors("nom", username, nameError, setNameError, 5, 10);
	handleErrors("email", email, emailError, setEmailError, 6, 100);
	handleErrors("mot de passe", password, passwordError, setPasswordError, 6, 100);
	createErrorList(nameError);
	createErrorList(emailError);
	createErrorList(passwordError);

	if (selectedGenres.length !== 2)
	{
		createErrorList("Veuillez sélectionner 2 genres.");
	}

	if (selectedAuthors.length !== 2)
	{
		createErrorList("Veuillez sélectionner 2 auteurs.");
	}

	if (backErrors.length !== 0)
	{
		const tmp = backErrors.map(error => translateError(error));
		if (errorList)
			errorList = [...errorList, tmp];
		else
			errorList = tmp;
	}
	if (errorList)
	{
		errorList = errorList.map(error =>
		(<li key={error.id}>
			{error}
		</li>)); 
	}

	const	disabled = nameError || emailError || passwordError || selectedGenres.length !== 2 || selectedAuthors.length !== 2;

	return (
	<>
        <div className={styles.registerForm}>
		    <h1>Créer un compte</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    id="username"
                    autocomplete = "on"
                    placeholder="Nom d'utilisateur·ice"
                    value={username}
                    className={styles.registerInput}
                    onChange={e => setUsername(e.target.value)}
                />
                <input
                    type="email"
                    id="email"
                    autocomplete = "on"
                    placeholder="Email"
                    value={email}
                    className={styles.registerInput}
                    onChange={e => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    id="password"
                    autocomplete = "on"
                    placeholder="Mot de passe"
                    value={password}
                    className={styles.registerInput}
                    onChange={e => setPassword(e.target.value)}
                />
				<div>
    				{genresList.map(g => (
        				<label key={g}>
            				<input
                				type="checkbox"
                				checked={selectedGenres.includes(g)}
                                className={styles.registerCheckbox}
                				onChange={() => handleSelect(g, selectedGenres, setSelectedGenres)}
            				/>
            				{g}
        				</label>
    				))}
				</div>
				<div>
					{authorsList.map(a => (
        				<label key={a}>
            				<input
                				type="checkbox"
                				checked={selectedAuthors.includes(a)}
                                className={styles.registerCheckbox}
                				onChange={() => handleSelect(a, selectedAuthors, setSelectedAuthors)}
           					 />
            				{a}
        				</label>
   					 ))}
				</div>
                <button disabled={disabled || isSubmitting} type="submit">Créer un compte</button>
            </form>
			{errorList && <ol className={styles.registerError}>{errorList}</ol>}	
        </div>
	</>);
}

export default Register;
