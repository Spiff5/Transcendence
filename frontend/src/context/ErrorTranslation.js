//Translation for errors supposed to be seen by users
function translateError(backError)
{
	const translation = {
		back: ["Receiver not found",
			"Friendship already exists",
			"Friend request already sent",
			"Interaction could not be created",
			"User already exists",
			"Old password is incorrect",
			"Password could not be updated",
			"User not found",
			"Invalid password"],
		front: ["Nom de compte introuvable.",
			"Cette personne est déjà dans votre liste d'ami·es.",
			"Demande déjà envoyée.",
			"Une erreur inattendue est survenue.",
			"Adresse mail déjà utilisée.",
			"Ancien mot de passe incorrect.",
			"Votre mot de passe n'a pas pu être mis à jour.",
			"Compte non trouvé.",
			"Mot de passe incorrect."]}

	let tmp = translation.back.indexOf(backError, 0);
	if (tmp !== -1)
		return (translation.front[tmp]);
	else
		return ("Erreur inattendue.")
}

export default translateError;
