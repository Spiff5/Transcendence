import styles from "./Pages.module.css";

function Privacy() {
    return (
      <div className={styles.privacy}>
        <div className={styles.privacyCard}>
            <h1>Politique de confidentialité</h1>
    
            <p>Dernière mise à jour : 01 mai 2026</p>
    
            <h2>1. Données collectées</h2>
            <p>
            Dans le cadre de l'utilisation de l'application, nous collectons les données suivantes :
            </p>
            <ul>
            <li>Informations de compte : nom d'utilisateur, email, date de naissance</li>
            <li>Données de profil : avatar, informations publiques</li>
            <li>Données d’interaction : messages envoyés via le chat, liste d’amis</li>
            <li>Données liées à l’utilisation : livres consultés, progression, like, commentaires</li>
            <li>Données techniques : adresse IP, navigateur</li>
            </ul>
    
            <h2>2. Utilisation des données</h2>
            <p>Les données sont utilisées pour :</p>
            <ul>
            <li>Permettre la communication entre utilisateurs (chat)</li>
            <li>Gérer les profils et les relations d’amis</li>
            <li>Proposer des recommandations personnalisées (système de recommandation)</li>
            <li>Améliorer l’expérience utilisateur</li>
            <li>Assurer la sécurité de l’application</li>
            <br></br>
            <p>Les données utilisées dans le cadre de l’entraînement de l’intelligence artificielle 
                sont exclusivement celles préalablement fournies par l’utilisateur.
                Aucune autre donnée n’est collectée sans son consentement explicite.

                Nous garantissons que l’intelligence artificielle présentée est conforme au cadre réglementaire 
                établi par l’AI Act, dans la mesure où elle n’exploite pas de données personnelles sensibles ou 
                biométriques et ne présente pas de risque susceptible de causer un préjudice.
            </p>
            </ul>
    
            <h2>3. Partage des données</h2>
            <p>
            Les données ne sont pas vendues. Certaines informations peuvent être visibles
            par d'autres utilisateurs (profil, statut en ligne, interactions).
            </p>
    
            <h2>4. Sécurité</h2>
            <p>
            Nous mettons en œuvre plusieurs mesures de sécurité :
            </p>
            <ul>
            <li>Mot de passe stocké sous forme hashée (bcrypt)</li>
            <li>Authentification sécurisée avec possibilité de double facteur (2FA)</li>
            <li>Protection des API via clé API et limitation de débit</li>
            <li>Architecture en microservices pour isoler les responsabilités</li>
            </ul>
    
            <h2>5. Conservation des données</h2>
            <p>
            Les données sont conservées tant que le compte utilisateur est actif.
            </p>
    
            <h2>6. Vos droits</h2>
            <p>
            Vous pouvez modifier vos informations de profil ou demander la suppression
            de votre compte et de vos données.
            </p>
    
            <h2>7. Contact</h2>
            <p>Pour toute question : bibliotheik@gmail.com</p>
        </div>
    </div>
    );
  }
  
  export default Privacy;