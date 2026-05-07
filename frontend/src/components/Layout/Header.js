import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getAvatar } from "../../api/avatarsApi.js";
import { useState, useEffect } from "react";
import { getFriendRequests } from "../../api/friendsApi";
import useWebSocket from "react-use-websocket";
import translateError from "../../context/ErrorTranslation.js";
import { useNotification } from "../Notifications";
import styles from "./Layout.module.css";

function Header() {
  const { user, notif, setNotif } = useAuth();
    const { addNotification } = useNotification();
  const navigate = useNavigate();
  const [imgSrc, setImgSrc] = useState("");
  const [notificationsCount, setNotificationsCount] = useState(0);
  const	[needUpdate, setNeedUpdate] = useState(true);
  const	wsURL = "https://localhost:8443/wss";
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenuAndNavigate = (path) => {
    setMenuOpen(false);
    navigate(path);
  };
	
	const	{ lastJsonMessage } = useWebSocket(wsURL, {
		queryParams: { id: (user ? user.id : -1) },
		share: true,
	})

  useEffect(() => {
    async function loadAvatar() {
      if (!user?.avatar_id) return;

    try {
      const avatar = await getAvatar(user.avatar_id);

      if (avatar?.url) {
        if(avatar.url.startsWith("http")) {
                    setImgSrc(avatar.url);
                }
                else {
                    setImgSrc("https://localhost:8443" + avatar.url);
                }
      }
    } catch (err) {
      err.then(e => {
        addNotification(translateError(e.message), "error");
      })
    }
  }
    loadAvatar();
  }, [user]);

  useEffect(() => {
    async function loadFriendNotifications() {
      if (!user?.id) {
        setNotificationsCount(0);
        return;
      }

      try {
        const requests = await getFriendRequests(user.id); 
        setNotificationsCount(requests.length);
      } catch (err) {
        setNotificationsCount(0);
      }
    }
		loadFriendNotifications();
		if (needUpdate)
			setNeedUpdate(false);
		if (notif)
			setNotif(false);

  }, [user, notif, setNotif, needUpdate]);

	if (lastJsonMessage && (lastJsonMessage.type === "notif") && (lastJsonMessage.id !== -1))
	{
		setNeedUpdate(true);
		lastJsonMessage.id = -1;
	}

  return (
    <header className={styles.header}>
      <div className={styles.flexCenter}>
        <h1 className={styles.clickable} onClick={() => navigate("/")}>
          Bibliothéik
        </h1>
      </div>

      <div className={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      <div className={styles.headerCenter}>
        <p className={styles.clickable} onClick={() => navigate("/research")}>
          Recherchez
        </p>

        {user && (
          <p className={styles.clickable} onClick={() => navigate("/Discover")}>
            Découvrir
          </p>
        )}
      </div>

      <div className={styles.headerRight}>
        {user && (
          <div
            className={styles.profileAvatarWrapper}
            onClick={() => navigate("/profile")}
          >
            <img
              src={imgSrc}
              alt="profile pic"
              className={styles.roundedImage}
            />
            {notificationsCount > 0 && (
              <span className={styles.profileNotificationBadge}>
                {notificationsCount}
              </span>
            )}
          </div>
        )}

        {!user && (
          <p className={styles.clickable} onClick={() => navigate("/authentification")}>
            Connexion
          </p>
        )}
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <p onClick={() => closeMenuAndNavigate("/research")}>
            Rechercher
          </p>

          {user && (
            <p onClick={() => closeMenuAndNavigate("/Discover")}>
              Découvrir
            </p>
          )}

          {user ? (
            <p onClick={() => closeMenuAndNavigate("/profile")}>
              Profil
            </p>
          ) : (
            <p onClick={() => closeMenuAndNavigate("/authentification")}>
              Connexion
            </p>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
