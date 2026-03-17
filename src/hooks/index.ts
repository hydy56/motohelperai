// src/hooks/index.ts
import { useState, useEffect, useRef, useCallback, RefObject, FormEvent } from 'react';
import { useLocalStorage } from './useLocalStorage';
export { useLocalStorage };

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
export function useScrollReveal(threshold = 0.1): [RefObject<HTMLDivElement | null>, boolean] {
  const ref     = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

// ─── SCROLL POSITION ─────────────────────────────────────────────────────────
export function useScrolled(offset = 20): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > offset);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, [offset]);

  return scrolled;
}

// ─── FORM HANDLER ─────────────────────────────────────────────────────────────
export interface FormResult<T extends Record<string, unknown>> {
  values:  T;
  errors:  Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  set:     (field: keyof T, value: unknown) => void;
  blur:    (field: keyof T) => void;
  submit:  (cb: (values: T) => void) => (e: FormEvent) => void;
}

type ValidateFn<T> = (values: T) => Partial<Record<keyof T, string>>;

export function useForm<T extends Record<string, unknown>>(
  initialValues: T,
  validate?: ValidateFn<T>,
): FormResult<T> {
  const [values,  setValues]  = useState<T>(initialValues);
  const [errors,  setErrors]  = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const set = useCallback((field: keyof T, value: unknown) => {
    setValues(prev => {
      const next = { ...prev, [field]: value };
      if (touched[field] && validate) {
        setErrors(e => ({ ...e, [field]: validate(next)[field] }));
      }
      return next;
    });
  }, [touched, validate]);

  const blur = useCallback((field: keyof T) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    if (validate) setErrors(e => ({ ...e, ...validate(values) }));
  }, [validate, values]);

  const submit = useCallback((callback: (values: T) => void) => (e: FormEvent) => {
    e.preventDefault();
    const errs = validate ? validate(values) : {};
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(values).map(k => [k, true])) as Partial<Record<keyof T, boolean>>);
    if (!Object.values(errs).some(Boolean)) callback(values);
  }, [validate, values]);

  return { values, errors, touched, set, blur, submit };
}

// ─── CLICK OUTSIDE ───────────────────────────────────────────────────────────
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  callback: () => void,
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) callback();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [callback]);

  return ref;
}

// ─── PWA INSTALL PROMPT ───────────────────────────────────────────────────────
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallPromptResult {
  showAndroid:  boolean;
  showIOS:      boolean;
  isInstalled:  boolean;
  install:      () => Promise<void>;
  dismiss:      () => void;
}

export function useInstallPrompt(): InstallPromptResult {
  const [prompt,      setPrompt]      = useState<BeforeInstallPromptEvent | null>(null);
  const [showAndroid, setShowAndroid] = useState(false);
  const [showIOS,     setShowIOS]     = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone;
    if (standalone) { setIsInstalled(true); return; }

    const handler = (e: Event) => {
      e.preventDefault();
      setPrompt(e as BeforeInstallPromptEvent);
      setShowAndroid(true);
    };
    window.addEventListener('beforeinstallprompt', handler);

    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (ios && !standalone) {
      const dismissed = sessionStorage.getItem('mh_ios_dismissed');
      if (!dismissed) setTimeout(() => setShowIOS(true), 3000);
    }

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!prompt) return;
    await prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === 'accepted') setShowAndroid(false);
  };

  const dismiss = () => {
    setShowAndroid(false);
    setShowIOS(false);
    sessionStorage.setItem('mh_ios_dismissed', '1');
  };

  return { showAndroid, showIOS, isInstalled, install, dismiss };
}
