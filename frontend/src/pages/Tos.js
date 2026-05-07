import styles from "./Pages.module.css";

function Tos() {
    return (
      <div className={styles.tos}>
        <div className={styles.tosCard}>
            <h1>Conditions d'utilisation</h1>
    
            <p>Dernière mise à jour : 29 avril 2026</p>
    
            <h2>1. Acceptation des conditions</h2>
            <p>
            En accédant et en utilisant cette application, vous acceptez les présentes
            conditions d'utilisation.
            </p>
    
            <h2>2. Comptes utilisateurs</h2>
            <p>
            Les utilisateurs doivent fournir des informations exactes lors de l’inscription.
            Ils sont responsables de la confidentialité de leurs identifiants.
            </p>
    
            <h2>3. Fonctionnalités</h2>
            <p>L’application permet :</p>
            <ul>
            <li>La création et gestion de profils utilisateurs</li>
            <li>L’ajout et la gestion d’amis</li>
            <li>L’échange de messages via un système de chat</li>
            <li>La consultation et le suivi de contenus (ex : livres)</li>
            <li>Des recommandations personnalisées</li>
            </ul>
    
            <h2>4. Règles d’utilisation</h2>
            <p>Vous vous engagez à ne pas :</p>
            <ul>
            <li>Utiliser l’application à des fins illégales</li>
            <li>Envoyer du contenu offensant, abusif ou inapproprié</li>
            <li>Tenter de compromettre la sécurité de l’application ou des comptes</li>
            <li>Abuser des API ou contourner les limitations (rate limiting)</li>
            </ul>
    
            <h2>5. Données et contenu</h2>
            <p>
            Les utilisateurs sont responsables du contenu qu’ils publient (messages,
            commentaires, interactions). <br></br>
            L'utilisateur reconnait par ailleurs que ses donnees renseignees seront utilisees 
            pour notre systeme de recommandation automatique.
            </p>
    
            <h2>6. Sécurité</h2>
            <p>
            Des mesures de sécurité sont mises en place (authentification, 2FA, protection
            des API), mais aucune garantie absolue contre les failles ne peut être assurée.
            </p>
    
            <h2>7. Disponibilité du service</h2>
            <p>
            Le service peut être interrompu pour maintenance ou en cas de problème technique.
            </p>
    
            <h2>8. Responsabilité</h2>
            <p>
            L’application est fournie "telle quelle". Nous ne garantissons pas l’absence
            d’erreurs ou de bugs.
            </p>
              
            <h2>10. Droits d'auteurs</h2>
            <p>
            Les oeuvres presentes sur Bibliotheik font partie du domaine public en vertue de 
            l'article L123-1 du Code de la propriété intellectuelle.
            Pour toute soumission d'une oeuvre n'etant pas dans le domaine public dans Bibliotheik,
            merci de vous adresser a notre service juridique a bibliotheik@gmail.com.
            </p>


            <h2>11. Modification des conditions</h2>
            <p>
            Ces conditions peuvent être modifiées à tout moment.
            </p>
    
            <h2>12. Contact</h2>
            <p>Pour toute question : bibliotheik@gmail.com</p>
        </div>
    </div>
    );
  }
  
  export default Tos;