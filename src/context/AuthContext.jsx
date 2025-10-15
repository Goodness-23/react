import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("auth_user");
    return stored ? JSON.parse(stored) : null;
  });

  // helper to get saved users (array) from localStorage
  const getSavedUsers = () => {
    const s = localStorage.getItem("users");
    return s ? JSON.parse(s) : [];
  };

  const signup = ({ name, email, password }) => {
    const users = getSavedUsers();
    const exists = users.find((u) => u.email === email);
    if (exists) {
      return { ok: false, message: "Email already registered." };
    }
    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("auth_user", JSON.stringify(newUser));
    setUser(newUser);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = getSavedUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { ok: false, message: "Invalid credentials." };
    localStorage.setItem("auth_user", JSON.stringify(found));
    setUser(found);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem("auth_user");
    setUser(null);
  };

  useEffect(() => {
    // keep user in sync if changed in another tab
    const handler = () => {
      const s = localStorage.getItem("auth_user");
      setUser(s ? JSON.parse(s) : null);
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
