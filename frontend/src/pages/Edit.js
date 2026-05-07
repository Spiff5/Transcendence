import { getUser, updateUser } from "../api/usersApi";
import { getAvatars, getAvatar, createAvatar } from "../api/avatarsApi";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import userGlobalData from "../context/GlobalData.js"
import { useNotification } from "../components/Notifications";
import translateError from "../context/ErrorTranslation.js";
import { authFetch } from "../api/authFetch";
import { changePassword } from "../api/usersApi";
import styles from "./Pages.module.css";

// Utilitaire : gère les erreurs qui sont parfois des Promises (throw res.json())
// et parfois de vraies Error (throw new Error(...))
async function resolveError(err) {
  const e = err?.then ? await err : err;
  return e?.message ?? JSON.stringify(e);
}

// ─── Sorti de Edit pour éviter les recréations à chaque render ───
function UploadAvatar({ selectedFile, setSelectedFile, fileUploadHandler }) {
  return (
    <div className={styles.uploadContainer}>
      <div className={styles.uploadChoose}>
        <button
          type="button"
          className={styles.uploadBtn}
          onClick={() => document.getElementById('file-upload').click()}
        >
          Choisir une image
        </button>
        <input
          id="file-upload"
          type="file"
          onChange={(e) => setSelectedFile(e.target.files[0])}
          hidden
        />
      </div>
      <div>
        <button
          type="button"
          className={styles.stdBtn}
          onClick={fileUploadHandler}
          disabled={!selectedFile}
        >
          Enregistrer
        </button>
      </div>
    </div>
  );
}

function Edit() {
  const { user, login } = useAuth();
  const [Curuser, setCuruser] = useState(null);
  const navigate = useNavigate();

  const [Avatars, setAvatars] = useState([]);
  const [imgSrc, setImgSrc] = useState("");
  const [mode, setMode] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [birthdateError, setBirthdateError] = useState("");
  const { users } = userGlobalData();
  const { addNotification } = useNotification();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  function handleClick(path) {
    navigate(path);
  }

  useEffect(() => {
    async function fetchUser() {
      if (!user?.id) return;
      try {
        const curuser = await getUser(user.id);
        setCuruser(curuser);
      } catch (err) {
        const message = await resolveError(err);
        addNotification(translateError(message), "error");
        setCuruser(null);
      }
    }
    fetchUser();
  }, [user]);

  useEffect(() => {
    async function fetchAvatars() {
      try {
        const avatars = await getAvatars();
        setAvatars(avatars);
      } catch (err) {
        const message = await resolveError(err);
        addNotification(translateError(message), "error");
        setAvatars(null);
      }
    }
    fetchAvatars();
  }, []);

  useEffect(() => {
    async function userAvatar() {
      if (!Curuser?.avatar_id) return;
      try {
        const tmp = await getAvatar(Curuser.avatar_id);
        if (tmp?.url) {
            if(tmp.url.startsWith("http")) {
                setImgSrc(tmp.url);
            }
            else
                setImgSrc("https://localhost:8443" + tmp.url);
        }
      } catch (err) {
        const message = await resolveError(err);
        addNotification(translateError(message), "error");
      }
    }
    userAvatar();
  }, [Curuser?.avatar_id]);

  function validateField(varName, value, users, min, max) {
    const len = value.length;
    if (len > max) return `La taille de votre ${varName} ne doit pas excéder ${max} caractères.`;
    if (len < min) return `Votre ${varName} doit faire au moins ${min} caractères.`;
    if (varName === "nom") {
      const exists = users.some(u => u.username === value);
      if (exists) return "Ce nom est déjà pris.";
    }
    return "";
  }

  function ValidDate(date) {
    if (!date) return "Veuillez entrer une date.";
    const [year, month, day] = date.split('-').map(Number);
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0)) daysInMonth[1] = 29;
    if (month < 1 || month > 12) return "Mois invalide.";
    if (day < 1 || day > daysInMonth[month - 1]) return "Jour invalide.";
    return "";
  }

  function handleUsernameChange(e) {
    const value = e.target.value;
    setCuruser(prev => ({ ...prev, username: value }));
    setNameError(validateField("nom", value, users, 5, 10));
  }

  function handleEmailChange(e) {
    const value = e.target.value;
    setCuruser(prev => ({ ...prev, email: value }));
    setEmailError(validateField("email", value, users, 6, 100));
  }

  function handleBirthdateChange(e) {
    const value = e.target.value;
    setCuruser(prev => ({ ...prev, date_of_birth: value }));
    setBirthdateError(ValidDate(value));
  }

  function handleAvatarChange(value) {
    setCuruser(prev => ({ ...prev, avatar_id: value }));
  }

  async function handleSave() {
    if (wrongInput) return;
    try {
      setIsSubmitting(true);
      const UpdatedUser = await updateUser(user.id, {
        username: Curuser.username,
        email: Curuser.email,
        password: Curuser.password,
        date_of_birth: Curuser.date_of_birth,
        avatar_id: Curuser.avatar_id,
      });
      if (!UpdatedUser) throw new Error("Une erreur est survenue lors de la mise à jour...");
      const currentToken = localStorage.getItem("token");
      login({
        ...user,
        username: Curuser.username,
        email: Curuser.email,
        date_of_birth: Curuser.date_of_birth,
        avatar_id: Curuser.avatar_id,
      }, currentToken);
      setCuruser(UpdatedUser);
      addNotification("Votre profil a bien été mis à jour", "success");
    } catch (err) {
      const message = await resolveError(err);
      addNotification(translateError(message), "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleChangePassword() {
    if (!oldPassword || !newPassword) {
      setPasswordError("Tous les champs sont requis");
      return;
    }
    if (oldPassword === newPassword) {
        setPasswordError("Le nouveau mot de passe doit être différent de l'ancien");
        return;
    }
  
    try {
      setIsChangingPassword(true);
  
      await changePassword(user.id, oldPassword, newPassword);
  
      addNotification("Mot de passe modifié avec succès", "success");
  
      setOldPassword("");
      setNewPassword("");
      setPasswordError("");
  
    } catch (err) {
      err.then(e => {
        setPasswordError(translateError(e.message));
      });
    } finally {
      setIsChangingPassword(false);
    }
  }

  function ListAvatars() {
    const listItems = Avatars.filter(avatar => avatar.is_default).map(avatar => (
      <li key={avatar.id} onClick={() => handleAvatarChange(avatar.id)} className={styles.avatarItem}>
        <img src={avatar.url} alt={avatar.name} className={styles.roundedImage} />
      </li>
    ));
    return (
      <>
        <p>Choisissez un avatar dans la liste suivante :</p>
        <ul className={styles.horizontal}>{listItems}</ul>
      </>
    );
  }

    async function fileUploadHandler() {
        try{
            if (!selectedFile) return;
            const formData = new FormData();
            formData.append("file", selectedFile)

            const res = await authFetch("/api/users/upload", {
                method: "POST",
                body: formData
            });
            if (!res.ok)
				throw (res.json());
            const data = await res.json();
            const newAvatar = await createAvatar({
                    name: selectedFile.name,
                    url: `https://localhost:8443${data.url}`,
                    is_default: false
                });
            handleAvatarChange(newAvatar.id);
        } catch (err) {
			err.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
        }
    }


    if (!user) {
        return <p>Vous n'êtes pas connecté</p>;
    }
    if (!Curuser) {
        return <p>Chargement du profil...</p>;
    }
    if (!Avatars) {
        return <p>Problème avec les avatars...</p>
    }

    const errorEditList = [nameError, emailError, birthdateError].filter(err => err !== "");
    const wrongInput = nameError !== "" || emailError !== "";

  return (
    <div className={styles.editLayout}>
      <div className={styles.editEntries}>
        <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>Édition du profil</h1>

        <div className={styles.formGroup}>
          <label className={styles.subtitle}>Nom d'utilisateur :</label>
          <input
            placeholder="Mettre à jour votre nom d'utilisateur"
            value={Curuser.username}
            className={styles.editInput}
            onChange={handleUsernameChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.subtitle}>Email :</label>
          <input
            type="email"
            placeholder="Mettre à jour votre email"
            value={Curuser.email}
            className={styles.editInput}
            onChange={handleEmailChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.subtitle}>Date de naissance :</label>
          <input
            type="date"
            value={Curuser.date_of_birth?.slice(0, 10)}
            className={styles.editInput}
            onChange={handleBirthdateChange}
          />
        </div>

        {errorEditList.length > 0 && (
          <ol className={styles.editError}>
            {errorEditList.map((err, i) => <li key={i}>{err}</li>)}
          </ol>
        )}

        <div className={styles.formGroup}>
          <label className={styles.subtitle}>Avatar :</label>
          <button type="button" className={styles.stdBtn} onClick={() => setMode("list")}>
            Choisir un avatar dans la liste
          </button>
          {mode === "list" && <ListAvatars />}

          <button type="button" className={styles.stdBtn} onClick={() => setMode("upload")}>
            Télécharger votre avatar
          </button>
          {mode === "upload" && (
            <UploadAvatar
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              fileUploadHandler={fileUploadHandler}
            />
          )}
        </div>
        <div className={styles.formGroup}>

          <label className={styles.subtitle}>Changer le mot de passe :</label>
              <input
                  type="password"
                  placeholder="Ancien mot de passe"
                  value={oldPassword}
                  className={styles.editInput}
                  onChange={(e) => setOldPassword(e.target.value)}
              />

              <input
                  type="password"
                  placeholder="Nouveau mot de passe"
                  value={newPassword}
                  className={styles.editInput}
                  onChange={(e) => setNewPassword(e.target.value)}
              />

              {passwordError && (
                  <p className={styles.editError}>{passwordError}</p>
              )}

              <button
                  type="button"
                  className={styles.stdBtn}
                  onClick={handleChangePassword}
                  disabled={isChangingPassword}
              >
                  Modifier le mot de passe
              </button>
        </div>

        <div className={styles.editActions}>
          <p>
            <button className={styles.editBtn} onClick={() => handleClick("/profile")}>
              Retourner au profil
            </button>
          </p>
          <p>
            <button disabled={wrongInput || isSubmitting} className={styles.saveBtn} onClick={handleSave}>
              Sauvegarder
            </button>
          </p>
          </div>
      </div>

      <div className={styles.currentProfile}>
        <p>
          Mon avatar :
          <img src={imgSrc} alt="photo de profil" className={styles.roundedImage} />
        </p>
      </div>
    </div>
  );
}

export default Edit;
