// src/context/UserContext.js
import React, { createContext, useContext, useMemo, useState } from "react";

const Ctx = createContext(null);

export const UserProvider = ({ children }) => {
  // "logged in user" object (null when logged out)
  const [user, setUser] = useState(null);

  // extra profile info used by ProfileInfoScreen
  const [userInfo, setUserInfo] = useState({
    name: "Wajeeha Imran",
    email: "wajeeha@example.com",
    phone: "",
    address: "",
    avatar: null,
  });

  const [loading, setLoading] = useState(false);

  const loginUser = (u) => setUser(u);
  const logoutUser = () => setUser(null);

  const updateUserInfo = async (patch) => {
    setLoading(true);
    try {
      // TODO: send to backend later
      setUserInfo((prev) => ({ ...prev, ...patch }));
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({ user, setUser, loginUser, logoutUser, userInfo, updateUserInfo, loading }),
    [user, userInfo, loading]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useUser = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useUser must be used within <UserProvider>");
  return ctx;
};
