// src/contexts/index.jsx
import { createContext, useContext, useState, useCallback } from "react";
import T from "../i18n/index.js";

// ─── AUTH CONTEXT ─────────────────────────────────────────────────────────────
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = useCallback(u => setUser(u), []);
  const logout = useCallback(() => setUser(null), []);

  // Switch role/plan without logout
  const switchPlan = useCallback(plan => {
    setUser(prev => {
      if (!prev) return prev;
      const roleMap = { Free: "customer", Premium: "customer", Business: "mechanic", Fleet: "fleet" };
      return { ...prev, plan, role: roleMap[plan] || "customer" };
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, switchPlan }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// ─── LANG CONTEXT ─────────────────────────────────────────────────────────────
export const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem("mh_lang") || navigator.language.slice(0, 2) || "pl"; }
    catch { return "pl"; }
  });

  const setLang = useCallback(l => {
    setLangState(l);
    try { localStorage.setItem("mh_lang", l); } catch {}
  }, []);

  const t = useCallback(key => {
    const dict = T[lang] || T.pl;
    return dict[key] || T.pl[key] || key;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

// ─── TOAST CONTEXT ────────────────────────────────────────────────────────────
export const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);
