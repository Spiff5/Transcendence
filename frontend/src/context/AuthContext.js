import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

function safeParseUser() {
  try {
    const item = localStorage.getItem("user");
    return item ? JSON.parse(item) : null;
  } catch (e) {
    localStorage.removeItem("user");
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => safeParseUser());
  const [notif, setNotif] = useState(false);

  const [token, setToken] = useState(() => localStorage.getItem("token"));

  function login(userData, jwt) {
    setUser(userData);
    setToken(jwt);
    if (jwt) localStorage.setItem("token", jwt);
    else localStorage.removeItem("token");
    if (userData) localStorage.setItem("user", JSON.stringify(userData));
    else localStorage.removeItem("user");
  }
  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

    return (
        <AuthContext.Provider value={{ user, token, login, logout, notif, setNotif }}>
        {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
  return useContext(AuthContext);
}
