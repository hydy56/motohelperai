// src/contexts/index.tsx
import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { User, UserPlan, Lang, AuthContextValue, LangContextValue, ToastFn } from '../types/index';
import T from '../i18n/index';

// ─── AUTH CONTEXT ─────────────────────────────────────────────────────────────
export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('mh_user');
      if (stored) return JSON.parse(stored);
      return null;
    } catch {
      return null;
    }
  });

  const login = useCallback((u: User) => {
    setUser(u);
    try { localStorage.setItem('mh_user', JSON.stringify(u)); } catch {}
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try { localStorage.removeItem('mh_user'); } catch {}
  }, []);

  const switchPlan = useCallback((plan: UserPlan) => {
    setUser(prev => {
      if (!prev) return prev;
      const roleMap: Record<UserPlan, User['role']> = {
        Free: 'customer', Premium: 'customer', Business: 'mechanic', Fleet: 'fleet',
      };
      const updated = { ...prev, plan, role: roleMap[plan] };
      try { localStorage.setItem('mh_user', JSON.stringify(updated)); } catch {}
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, switchPlan }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

// ─── LANG CONTEXT ─────────────────────────────────────────────────────────────
export const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem('mh_lang');
      if (stored === 'it') return 'it';
      return 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = useCallback((l: Lang) => {
    if (l === 'it' || l === 'en') {
      setLangState(l);
      try { localStorage.setItem('mh_lang', l); } catch { /* ignore */ }
    }
  }, []);

  const t = useCallback((key: string): string => {
    const dict = T[lang] || T['en'];
    return dict[key] ?? T['en'][key] ?? key;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

// ─── TOAST CONTEXT ────────────────────────────────────────────────────────────
export const ToastContext = createContext<ToastFn | null>(null);

export function useToast(): ToastFn {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
