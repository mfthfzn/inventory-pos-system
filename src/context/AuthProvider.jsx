import { useEffect, useState } from "react";

import * as authService from "../features/auth/services/authService.js";
import { AuthContext } from "./AuthContext.js";

export default function AuthProvider({ children }) {
  const [status, setStatus] = useState("checking"); // checking | authenticated | guest
  const [user, setUser] = useState(null);
  const [checkFailed, setCheckFailed] = useState(false);
  const [checkCount, setCheckCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function checkSession() {
      try {
        const sessionUser = await authService.getSession();
        if (ignore) return;
        setUser(sessionUser);
        setStatus("authenticated");
      } catch (error) {
        if (ignore) return;
        if (error.status === 401) {
          setStatus("guest");
        } else {
          setCheckFailed(true);
        }
      }
    }

    checkSession();
    return () => {
      ignore = true;
    };
  }, [checkCount]);

  function retryCheck() {
    setCheckFailed(false);
    setCheckCount((count) => count + 1);
  }

  async function login(credentials) {
    await authService.login(credentials);
    // Respons login hanya berisi role, jadi data lengkap diambil dari session.
    setUser(await authService.getSession());
    setStatus("authenticated");
  }

  async function logout() {
    await authService.logout();
    setUser(null);
    setStatus("guest");
  }

  return (
    <AuthContext.Provider value={{ status, user, checkFailed, retryCheck, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
