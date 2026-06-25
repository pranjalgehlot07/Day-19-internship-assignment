import React, { createContext, useContext, useState } from "react";
import API from "../api/axios.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const savedToken = localStorage.getItem("adminToken");

  let savedUser = null;

  try {
    savedUser = JSON.parse(localStorage.getItem("adminUser"));
  } catch {
    savedUser = null;
    localStorage.removeItem("adminUser");
  }

  const [token, setToken] = useState(savedToken || null);
  const [user, setUser] = useState(savedUser || null);

  const login = async (email, password) => {
    const { data } = await API.post("/auth/login", {
      email,
      password
    });

    localStorage.setItem("adminToken", data.token);
    localStorage.setItem("adminUser", JSON.stringify(data.user));

    setToken(data.token);
    setUser(data.user);

    return data;
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};