// src/pages/AccessDeniedPage.tsx
// Strona "Brak dostępu" — pokazywana gdy rola użytkownika nie pasuje do trasy
// Zastępuje cichy redirect na /dashboard

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/index.tsx';

const ROLE_LABEL: Record<string, string> = {
  customer: 'Kierowca (Customer)',
  mechanic: 'Mechanik (Business)',
  fleet:    'Flota (Fleet)',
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

const UPGRADE_HINT: Record<string, { text: string; plan: string }> = {
  mechanic: { text: 'Panel Warsztatu dostępny w planie Business.', plan: 'Business' },
  fleet:    { text: 'Panel Floty dostępny w planie Fleet.',        plan: 'Fleet' },
  customer: { text: 'Garaż i diagnostyka dostępne w planie Free.', plan: 'Free' },
};

export default function AccessDeniedPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const home  = user ? (ROLE_HOME[user.role] || '/dashboard') : '/login';
  const icon  = user ? (ROLE_ICON[user.role] || '👤') : '🔒';
  const label = user ? ROLE_LABEL[user.role] : null;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '60vh',
      padding: '24px 16px', textAlign: 'center', gap: 0,
    }}>
      {/* Icon */}
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: 'var(--err-bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2.2rem', marginBottom: 20,
        border: '2px solid var(--err)',
      }}>
        🚫
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: 'var(--fd)', fontWeight: 800, fontSize: '1.4rem',
        marginBottom: 10, color: 'var(--text)',
      }}>
        Brak dostępu
      </h1>

      <p style={{ color: 'var(--muted)', fontSize: '.88rem', maxWidth: 340, lineHeight: 1.6, marginBottom: 20 }}>
        Ta sekcja nie jest dostępna dla Twojego planu lub roli.
      </p>

      {/* Current role pill */}
      {user && (
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 100, padding: '6px 16px',
          display: 'inline-flex', alignItems: 'center', gap: 8,
          fontSize: '.8rem', fontWeight: 600, color: 'var(--mid)',
          marginBottom: 24,
        }}>
          <span>{icon}</span>
          <span>Twoja rola: {label}</span>
        </div>
      )}

      {/* Upgrade hint */}
      {user && (
        <div style={{
          background: 'var(--blue-lt)', borderRadius: 'var(--r)',
          padding: '14px 18px', maxWidth: 360, width: '100%',
          marginBottom: 24, border: '1px solid var(--blue-md)',
          textAlign: 'left',
        }}>
          <div style={{ fontWeight: 700, fontSize: '.85rem', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 7 }}>
            💡 Jak uzyskać dostęp?
          </div>
          <div style={{ fontSize: '.8rem', color: 'var(--mid)', lineHeight: 1.5 }}>
            Zmień plan konta, aby odblokować tę sekcję aplikacji.
          </div>
          <button
            className="btn btn-p btn-sm"
            style={{ marginTop: 10 }}
            onClick={() => navigate('/plan')}
          >
            Zmień plan →
          </button>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn btn-p" onClick={() => navigate(home)}>
          {icon} Przejdź do panelu
        </button>
        <button className="btn btn-g" onClick={() => navigate(-1)}>
          ← Wróć
        </button>
      </div>
    </div>
  );
}
