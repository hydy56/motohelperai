// src/components/ui/index.jsx
// Reużywalne prymitywy UI: Rv, Toggle, Field, Toast, LangSwitcher

import { useState, useCallback } from "react";
import { useScrollReveal } from "../../hooks/index.js";
import { ToastContext, useLang } from "../../contexts/index.jsx";

// ─── SCROLL REVEAL WRAPPER ────────────────────────────────────────────────────
export function Rv({ children, delay, className = "" }) {
  const [ref, vis] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`rv${vis ? " vis" : ""}${delay ? ` rv-d${delay}` : ""} ${className}`}
    >
      {children}
    </div>
  );
}

// ─── TOGGLE ───────────────────────────────────────────────────────────────────
export function Toggle({ checked, onChange, label }) {
  return (
    <label className="toggle" aria-label={label}>
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
      />
      <span className="ttrack" />
    </label>
  );
}

// ─── FORM FIELD ───────────────────────────────────────────────────────────────
export function Field({ label, name, type = "text", form, placeholder, hint, icon, rows }) {
  const err = form.touched[name] && form.errors[name];
  const Tag = rows ? "textarea" : "input";

  return (
    <div className="fg">
      {label && <label className="fl" htmlFor={name}>{label}</label>}
      <div className="iw">
        {icon && <span className="ii">{icon}</span>}
        <Tag
          id={name}
          name={name}
          type={type}
          className={`fi${err ? " err" : ""}`}
          style={icon ? { paddingLeft: 40 } : {}}
          value={form.values[name]}
          onChange={e => form.set(name, e.target.value)}
          onBlur={() => form.blur(name)}
          placeholder={placeholder}
          rows={rows}
          aria-invalid={!!err}
          aria-describedby={err ? `${name}-err` : hint ? `${name}-hint` : undefined}
        />
      </div>
      {err  && <span id={`${name}-err`}  className="fe">⚠ {err}</span>}
      {hint && !err && <span id={`${name}-hint`} className="fh">{hint}</span>}
    </div>
  );
}

// ─── TOAST PROVIDER ──────────────────────────────────────────────────────────
const ICONS = { success: "✅", error: "❌", warning: "⚠️", info: "ℹ️" };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((msg, type = "info") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  }, []);

  const remove = useCallback(id => setToasts(t => t.filter(x => x.id !== id)), []);

  return (
    <ToastContext.Provider value={add}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span className="t-icon">{ICONS[toast.type]}</span>
            <span className="t-msg">{toast.msg}</span>
            <button className="t-x" onClick={() => remove(toast.id)} aria-label="Zamknij">×</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ─── LANG SWITCHER ────────────────────────────────────────────────────────────
const LANGS = [["pl", "🇵🇱"], ["en", "🇬🇧"], ["it", "🇮🇹"]];

export function LangSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-sw" role="group" aria-label="Wybór języka">
      {LANGS.map(([code, flag]) => (
        <button
          key={code}
          className={`lang-btn${lang === code ? " on" : ""}`}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
        >
          {flag} {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

// ─── VIN RESULT TABLE ─────────────────────────────────────────────────────────
export function VinResult({ result, statusLabel }) {
  const { t } = useLang();
  const rows = [
    [t("vin_rvin"),    result.vin],
    [t("vin_rmodel"),  `${result.make} ${result.model}`],
    [t("vin_ryear"),   result.year],
    [t("vin_rengine"), result.engine],
    [t("vin_rkm"),     result.km],
    [t("vin_rowns"),   result.owners],
    [t("vin_racc"),    result.accidents],
    [t("vin_rval"),    result.valuation],
  ];
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", background: "var(--ok-bg)", borderRadius: "var(--r)", marginBottom: 8 }}>
        <span>✅</span>
        <span style={{ fontWeight: 700, color: "var(--ok)", fontSize: ".85rem" }}>{statusLabel}</span>
      </div>
      {rows.map(([k, v]) => (
        <div key={k} className="vr-row">
          <span className="vr-k">{k}</span>
          <span className="vr-v">{v}</span>
        </div>
      ))}
    </div>
  );
}
