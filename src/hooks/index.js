// src/hooks/index.js
import { useState, useEffect, useRef, useCallback } from "react";

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────────
export function useScrollReveal(threshold = 0.1) {
  const ref = useRef(null);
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
export function useScrolled(offset = 20) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > offset);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [offset]);

  return scrolled;
}

// ─── FORM HANDLER ─────────────────────────────────────────────────────────────
export function useForm(initialValues, validate) {
  const [values, setValues]   = useState(initialValues);
  const [errors, setErrors]   = useState({});
  const [touched, setTouched] = useState({});

  const set = useCallback((field, value) => {
    setValues(prev => {
      const next = { ...prev, [field]: value };
      if (touched[field] && validate) {
        setErrors(e => ({ ...e, [field]: validate(next)[field] }));
      }
      return next;
    });
  }, [touched, validate]);

  const blur = useCallback(field => {
    setTouched(prev => ({ ...prev, [field]: true }));
    if (validate) setErrors(e => ({ ...e, ...validate(values) }));
  }, [validate, values]);

  const submit = useCallback(callback => e => {
    e.preventDefault();
    const errs = validate ? validate(values) : {};
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(values).map(k => [k, true])));
    if (!Object.values(errs).some(Boolean)) callback(values);
  }, [validate, values]);

  return { values, errors, touched, set, blur, submit };
}

// ─── CLICK OUTSIDE ───────────────────────────────────────────────────────────
export function useClickOutside(callback) {
  const ref = useRef(null);

  useEffect(() => {
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) callback();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [callback]);

  return ref;
}

// ─── PWA INSTALL PROMPT ───────────────────────────────────────────────────────
export function useInstallPrompt() {
  const [prompt, setPrompt]       = useState(null);
  const [showAndroid, setShowAndroid] = useState(false);
  const [showIOS, setShowIOS]     = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed (standalone mode)
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone;
    if (standalone) { setIsInstalled(true); return; }

    // Android/Chrome beforeinstallprompt
    const handler = e => {
      e.preventDefault();
      setPrompt(e);
      setShowAndroid(true);
    };
    window.addEventListener("beforeinstallprompt", handler);

    // iOS detection
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (ios && !standalone) {
      const dismissed = sessionStorage.getItem("mh_ios_dismissed");
      if (!dismissed) setTimeout(() => setShowIOS(true), 3000);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const install = async () => {
    if (!prompt) return;
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === "accepted") setShowAndroid(false);
  };

  const dismiss = () => {
    setShowAndroid(false);
    setShowIOS(false);
    sessionStorage.setItem("mh_ios_dismissed", "1");
  };

  return { showAndroid, showIOS, isInstalled, install, dismiss };
}
