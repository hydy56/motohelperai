// src/pages/AccessDeniedPage.tsx
// Shown when the current user role is not allowed to access a route.

import { useNavigate } from 'react-router-dom';
import { useAuth, useLang } from '../contexts/index.tsx';

const ROLE_LABEL_KEY: Record<string, string> = {
  customer: 'role_driver',
  mechanic: 'role_mechanic',
  fleet:    'role_fleet',
};

const ROLE_ICON: Record<string, string> = {
  customer: '🚗',
  mechanic: '🔧',
  fleet:    '🚛',
};

const ROLE_HOME: Record<string, string> = {
  customer: '/dashboard',
  mechanic: '/dashboard',
  fleet:    '/dashboard',
};

export default function AccessDeniedPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLang();

  const home  = user ? (ROLE_HOME[user.role] || '/dashboard') : '/login';
  const icon  = user ? (ROLE_ICON[user.role] || '👤') : '🔒';
  const label = user ? t(ROLE_LABEL_KEY[user.role]) : null;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '60vh',
      padding: '24px 16px', textAlign: 'center', gap: 0,
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: 'var(--err-bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2.2rem', marginBottom: 20,
        border: '2px solid var(--err)',
      }}>
        🚫
      </div>

      <h1 style={{
        fontFamily: 'var(--fd)', fontWeight: 800, fontSize: '1.4rem',
        marginBottom: 10, color: 'var(--text)',
      }}>
        {t('access_denied_title')}
      </h1>

      <p style={{ color: 'var(--muted)', fontSize: '.88rem', maxWidth: 340, lineHeight: 1.6, marginBottom: 20 }}>
        {t('access_denied_sub')}
      </p>

      {user && (
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 100, padding: '6px 16px',
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontSize: '.8rem', fontWeight: 600, color: 'var(--mid)',
          marginBottom: 24,
        }}>
          <span>{icon}</span>
          <span>{t('access_denied_role')}: {label}</span>
        </div>
      )}

      {user && (
        <div style={{
          background: 'var(--blue-lt)', borderRadius: 'var(--r)',
          padding: '14px 18px', maxWidth: 360, width: '100%',
          marginBottom: 24, border: '1px solid var(--blue-md)',
          textAlign: 'left',
        }}>
          <div style={{ fontWeight: 700, fontSize: '.85rem', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 7 }}>
            💡 {t('access_denied_hint_title')}
          </div>
          <div style={{ fontSize: '.8rem', color: 'var(--mid)', lineHeight: 1.5 }}>
            {t('access_denied_hint')}
          </div>
          <button
            className="btn btn-p btn-sm"
            style={{ marginTop: 10 }}
            onClick={() => navigate('/plan')}
          >
            {t('plan_change')} →
          </button>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-p" onClick={() => navigate(home)}>
          {icon} {t('access_denied_back')}
        </button>
        <button className="btn btn-g" onClick={() => navigate(-1)}>
          ← {t('nav_back')}
        </button>
      </div>
    </div>
  );
}
