// src/components/ui/index.tsx
import { useState, useCallback, ReactNode, memo } from 'react';
import { useScrollReveal } from '../../hooks/index';
import { ToastContext, useLang } from '../../contexts/index';
import type { ToastType, VinReport, FormResult } from '../../types/index';

// ─── SCROLL REVEAL WRAPPER ────────────────────────────────────────────────────
interface RvProps {
  children:   ReactNode;
  delay?:     number;
  className?: string;
}

const RvComp = ({ children, delay, className = '' }: RvProps) => {
  const [ref, vis] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`rv${vis ? ' vis' : ''}${delay ? ` rv-d${delay}` : ''} ${className}`}
    >
      {children}
    </div>
  );
};
export const Rv = memo(RvComp);

// ─── TOGGLE ───────────────────────────────────────────────────────────────────
interface ToggleProps {
  checked:  boolean;
  onChange: (checked: boolean) => void;
  label?:   string;
}

const ToggleComp = ({ checked, onChange, label }: ToggleProps) => {
  const handleChange = useCallback((e) => onChange(e.target.checked), [onChange]);
  return (
    <label className="toggle" aria-label={label}>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
      />
      <span className="ttrack" />
    </label>
  );
};
export const Toggle = memo(ToggleComp);

// ─── FORM FIELD ───────────────────────────────────────────────────────────────
interface FieldProps {
  label?:      string;
  name:        string;
  type?:       string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form:        FormResult<any>;
  placeholder?: string;
  hint?:       string;
  icon?:       string;
  rows?:       number;
}

const FieldComp = ({ label, name, type = 'text', form, placeholder, hint, icon, rows }: FieldProps) => {
  const err = form.touched[name] && form.errors[name];
  const Tag = rows ? 'textarea' : 'input';
  const handleChange = useCallback((e) => form.set(name, e.target.value), [form, name]);
  const handleBlur = useCallback(() => form.blur(name), [form, name]);
  return (
    <div className="fg">
      {label && <label className="fl" htmlFor={name}>{label}</label>}
      <div className="iw">
        {icon && <span className="ii">{icon}</span>}
        <Tag
          id={name}
          name={name}
          type={type}
          className={`fi${err ? ' err' : ''}`}
          style={icon ? { paddingLeft: 40 } : {}}
          value={form.values[name] as string}
          onChange={handleChange}
          onBlur={handleBlur}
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
};
export const Field = memo(FieldComp);

// ─── TOAST PROVIDER ──────────────────────────────────────────────────────────
interface Toast {
  id:   number;
  msg:  string;
  type: ToastType;
}

const ICONS: Record<ToastType, string> = {
  success: '✅',
  error:   '❌',
  warning: '⚠️',
  info:    'ℹ️',
};

const ToastProviderComp = ({ children }: { children: ReactNode }) => {
  const { t } = useLang();
  const [toasts, setToasts] = useState<Toast[]>([]);

  const add = useCallback((msg: string, type: ToastType = 'info') => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  }, []);

  const remove = useCallback((id: number) => setToasts(t => t.filter(x => x.id !== id)), []);

  return (
    <ToastContext.Provider value={add}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span className="t-icon">{ICONS[toast.type]}</span>
            <span className="t-msg">{toast.msg}</span>
            <button className="t-x" onClick={() => remove(toast.id)} aria-label={t("toast_close")}>×</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
export const ToastProvider = memo(ToastProviderComp);

// ─── LANG SWITCHER ────────────────────────────────────────────────────────────
import type { Lang } from '../../types/index';

const LANGS: [Lang, string][] = [['en', '🇬🇧'], ['it', '🇮🇹']];

const LangSwitcherComp = () => {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-sw" role="group" aria-label={t("lang_switcher")}
      title={t("lang_switcher")}
    >
      {LANGS.map(([code, flag]) => (
        <button
          key={code}
          className={`lang-btn${lang === code ? ' on' : ''}`}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
        >
          {flag} {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
export const LangSwitcher = memo(LangSwitcherComp);

// ─── VIN RESULT TABLE ─────────────────────────────────────────────────────────
interface VinResultProps {
  result:      VinReport;
  statusLabel: string;
}

export function VinResult({ result, statusLabel }: VinResultProps) {
  const { t } = useLang();
  const rows: [string, string | number][] = [
    [t('vin_rvin'),    result.vin],
    [t('vin_rmodel'),  `${result.make} ${result.model}`],
    [t('vin_ryear'),   result.year],
    [t('vin_rengine'), result.engine],
    [t('vin_rkm'),     result.km],
    [t('vin_rowns'),   result.owners],
    [t('vin_racc'),    result.accidents],
    [t('vin_rval'),    result.valuation],
  ];
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px', background: 'var(--ok-bg)', borderRadius: 'var(--r)', marginBottom: 8 }}>
        <span>✅</span>
        <span style={{ fontWeight: 700, color: 'var(--ok)', fontSize: '.85rem' }}>{statusLabel}</span>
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
