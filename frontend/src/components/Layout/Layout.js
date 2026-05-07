import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Chat from "./Chat";
import styles from "./Layout.module.css";

// structure toute l'application (Header + contenu + Footer).
function Layout() {

  return (
    <div className={styles.appLayout}>
      <Header/>
      <main className={styles.mainContent}>
       {/* Outlet affiche la page actuelle (Home, Profile, etc.)*/}
       <Outlet/> 
      </main>
	  <Chat />
      <Footer />
    </div>
  );
}

export default Layout;
