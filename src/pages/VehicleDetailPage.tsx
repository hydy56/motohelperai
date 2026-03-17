// src/pages/VehicleDetailPage.tsx
// Strona szczegółów pojazdu — /garage/:id
// Zawiera: dane techniczne, historia serwisów, kody OBD, dokumenty, alerty

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLang, useToast } from '../contexts/index.tsx';
import { useLocalStorage } from '../hooks/index.ts';
import { VEHICLES, SERVICE_HISTORY, OBD_CODES } from '../data/mock.ts';
import type { Vehicle } from '../types/index.ts';

// ── pomocnicze kolory ──────────────────────────────────────────────────────────
const STATUS_COLOR: Record<string, string> = {
  ok:      'var(--ok)',
  warning: 'var(--warn)',
  danger:  'var(--err)',
};
const STATUS_BG: Record<string, string> = {
  ok:      'var(--ok-bg)',
  warning: 'var(--warn-bg)',
  danger:  'var(--err-bg)',
};
const STATUS_ICON: Record<string, string> = {
  ok: '✅', warning: '⚠️', danger: '🔴',
};
const ALERT_BG: Record<string, string> = {
  info: 'var(--blue-lt)', warning: 'var(--warn-bg)', danger: 'var(--err-bg)', success: 'var(--ok-bg)',
};
const ALERT_FG: Record<string, string> = {
  info: 'var(--blue)', warning: 'var(--warn)', danger: 'var(--err)', success: 'var(--ok)',
};
const SEV_COLOR: Record<string, string> = {
  low: 'var(--ok)', medium: 'var(--warn)', high: 'var(--err)', critical: 'var(--err)',
};

// ── tabs ──────────────────────────────────────────────────────────────────────
type Tab = 'overview' | 'history' | 'obd' | 'documents';

// ── sub-components ────────────────────────────────────────────────────────────

function StatBox({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div style={{
      background: 'var(--white)', borderRadius: 'var(--r)',
      padding: '14px 16px', border: '1px solid var(--border)',
      flex: 1, minWidth: 100,
    }}>
      <div style={{ fontSize: '.68rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text)', lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function TabBtn({ id, active, label, icon, onClick }: {
  id: Tab; active: Tab; label: string; icon: string; onClick: (t: Tab) => void;
}) {
  const isActive = id === active;
  return (
    <button
      onClick={() => onClick(id)}
      style={{
        background: isActive ? 'var(--blue)' : 'transparent',
        color: isActive ? 'white' : 'var(--muted)',
        border: isActive ? 'none' : '1px solid var(--border)',
        borderRadius: 9, padding: '7px 14px',
        fontSize: '.78rem', fontWeight: 700,
        cursor: 'pointer', fontFamily: 'var(--fb)',
        display: 'flex', alignItems: 'center', gap: 5,
        transition: 'all .15s',
        whiteSpace: 'nowrap',
      }}
    >
      <span>{icon}</span> {label}
    </button>
  );
}

// ── 404 inside page ────────────────────────────────────────────────────────────
function NotFoundVehicle({ navigate }: { navigate: ReturnType<typeof useNavigate> }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '40vh', gap: 16, textAlign: 'center',
    }}>
      <div style={{ fontSize: '3.5rem' }}>🚗</div>
      <h2 style={{ fontFamily: 'var(--fd)', fontWeight: 800, fontSize: '1.3rem' }}>
        Pojazd nie istnieje
      </h2>
      <p style={{ color: 'var(--muted)', fontSize: '.88rem' }}>
        Nie znaleziono pojazdu o tym identyfikatorze w Twoim garażu.
      </p>
      <button className="btn btn-p" onClick={() => navigate('/garage')}>
        ← Wróć do garażu
      </button>
    </div>
  );
}

// ── OVERVIEW TAB ──────────────────────────────────────────────────────────────
function OverviewTab({ vehicle, toast, navigate }: { vehicle: Vehicle; toast: (msg: string, t?: string) => void; navigate: (to: string) => void }) {
  const { t } = useLang();

  const specs = [
    { label: 'Marka',    value: vehicle.make },
    { label: 'Model',    value: vehicle.model },
    { label: 'Rok',      value: String(vehicle.year) },
    { label: 'Tablica',  value: vehicle.plate },
    { label: 'Paliwo',   value: vehicle.fuel },
    { label: 'Przebieg', value: vehicle.km + ' km' },
    { label: 'VIN',      value: vehicle.vin, mono: true },
    { label: 'Status',   value: vehicle.status },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Alerty */}
      {vehicle.alerts.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '.82rem', color: 'var(--mid)', marginBottom: 2 }}>
            ⚠️ Aktywne alerty ({vehicle.alerts.length})
          </div>
          {vehicle.alerts.map((a, i) => (
            <div key={i} style={{
              background: ALERT_BG[a.type] || 'var(--bg2)',
              borderRadius: 10, padding: '11px 14px',
              display: 'flex', alignItems: 'flex-start', gap: 10,
              borderLeft: `3px solid ${ALERT_FG[a.type] || 'var(--blue)'}`,
            }}>
              <span style={{ fontSize: '1rem' }}>
                {a.type === 'danger' ? '🔴' : a.type === 'warning' ? '⚠️' : 'ℹ️'}
              </span>
              <span style={{ fontSize: '.83rem', fontWeight: 500, color: 'var(--text)' }}>{a.msg}</span>
            </div>
          ))}
        </div>
      )}
      {vehicle.alerts.length === 0 && (
        <div style={{
          background: 'var(--ok-bg)', borderRadius: 10, padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 10,
          borderLeft: '3px solid var(--ok)',
        }}>
          <span>✅</span>
          <span style={{ fontSize: '.83rem', fontWeight: 600, color: 'var(--ok)' }}>
            Wszystko sprawne — brak aktywnych alertów
          </span>
        </div>
      )}

      {/* Dane techniczne */}
      <div className="card">
        <div className="card-hd"><span className="card-ttl">🔧 Dane techniczne</span></div>
        <div className="card-bd" style={{ padding: 0 }}>
          {specs.map(({ label, value, mono }) => (
            <div key={label} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 16px', borderBottom: '1px solid var(--border)',
            }}>
              <span style={{ fontSize: '.8rem', color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
              <span style={{
                fontSize: '.83rem', fontWeight: 700, color: 'var(--text)',
                fontFamily: mono ? 'monospace' : 'var(--fb)',
                letterSpacing: mono ? '.04em' : 0,
              }}>
                {label === 'Status'
                  ? <span style={{
                      background: STATUS_BG[value] || 'var(--bg2)',
                      color: STATUS_COLOR[value] || 'var(--muted)',
                      padding: '2px 9px', borderRadius: 100, fontSize: '.74rem', fontWeight: 700,
                    }}>
                      {STATUS_ICON[value]} {value}
                    </span>
                  : value
                }
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Szybkie akcje */}
      <div className="card">
        <div className="card-hd"><span className="card-ttl">⚡ Szybkie akcje</span></div>
        <div className="card-bd" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { icon: '🔍', label: 'Sprawdź VIN',     action: () => navigate(vehicle.vin ? `/vin/${vehicle.vin}` : '/vin') },
            { icon: '📅', label: 'Zarezerwuj serwis', action: () => navigate('/history') },
            { icon: '📋', label: 'Historia serwisów', action: () => navigate('/history') },
            { icon: '🔌', label: 'Diagnostyka OBD',  action: () => toast('Łączę z OBD...', 'info') },
            { icon: '🛡️', label: 'Ubezpieczenie',   action: () => toast('Sprawdzam polisy...', 'info') },
            { icon: '💰', label: 'Wycena AI',        action: () => toast('Analizuję rynek...', 'info') },
          ].map(({ icon, label, action }) => (
            <button
              key={label}
              onClick={action}
              style={{
                background: 'var(--bg)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '11px 12px',
                display: 'flex', alignItems: 'center', gap: 9,
                cursor: 'pointer', fontFamily: 'var(--fb)',
                fontSize: '.8rem', fontWeight: 600, color: 'var(--mid)',
                transition: 'all .15s', textAlign: 'left',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--blue-lt)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--blue)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--blue)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--bg)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--mid)'; }}
            >
              <span style={{ fontSize: '1.1rem' }}>{icon}</span> {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── HISTORY TAB ───────────────────────────────────────────────────────────────
function HistoryTab({ toast }: { toast: (msg: string, t?: string) => void }) {
  const totalCost = SERVICE_HISTORY.reduce((s, r) => s + r.price, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Podsumowanie */}
      <div style={{ display: 'flex', gap: 10 }}>
        <StatBox label="Łączny koszt" value={`${totalCost.toLocaleString('pl')} zł`} />
        <StatBox label="Serwisów" value={String(SERVICE_HISTORY.length)} />
        <StatBox label="Ostatni" value={SERVICE_HISTORY[0]?.date || '—'} />
      </div>

      {SERVICE_HISTORY.map(record => (
        <div key={record.id} className="card" style={{ padding: 0 }}>
          <div style={{ padding: '13px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '.88rem', marginBottom: 3 }}>{record.service}</div>
                <div style={{ fontSize: '.76rem', color: 'var(--muted)' }}>
                  🏪 {record.workshop} · 📍 {record.km} km
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontWeight: 800, fontSize: '.95rem', color: 'var(--blue)' }}>
                  {record.price} zł
                </div>
                <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>{record.date}</div>
              </div>
            </div>
            {record.parts.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10 }}>
                {record.parts.map((p, i) => (
                  <span key={i} style={{
                    background: 'var(--bg2)', borderRadius: 100,
                    padding: '2px 9px', fontSize: '.72rem', color: 'var(--mid)', fontWeight: 500,
                  }}>{p}</span>
                ))}
              </div>
            )}
          </div>
          <div style={{ borderTop: '1px solid var(--border)', padding: '8px 16px', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-g btn-sm" onClick={() => toast('Pobieranie dokumentu...', 'info')}>
              📄 Pobierz dok.
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── OBD TAB ───────────────────────────────────────────────────────────────────
function OBDTab({ vehicle, toast }: { vehicle: Vehicle; toast: (msg: string, t?: string) => void }) {
  const vehicleCodes = OBD_CODES.filter(c => c.vehicle === `${vehicle.make} ${vehicle.model}`)
    .concat(OBD_CODES.filter(c => c.vehicle !== `${vehicle.make} ${vehicle.model}`).slice(0, 1));

  if (vehicleCodes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--ok)', fontWeight: 600 }}>
        ✅ Brak aktywnych kodów błędów OBD dla tego pojazdu
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        background: 'var(--warn-bg)', borderRadius: 10, padding: '11px 14px',
        fontSize: '.82rem', color: 'var(--warn)', fontWeight: 600,
        borderLeft: '3px solid var(--warn)',
      }}>
        ⚠️ Znaleziono {vehicleCodes.length} {vehicleCodes.length === 1 ? 'kod błędu' : 'kody błędów'} — zalecana diagnostyka w warsztacie
      </div>

      {vehicleCodes.map(code => (
        <div key={code.code} className="card" style={{ padding: 0 }}>
          <div style={{ padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{
                background: 'var(--text)', color: 'white',
                borderRadius: 6, padding: '3px 10px',
                fontFamily: 'monospace', fontWeight: 700, fontSize: '.85rem',
                letterSpacing: '.04em',
              }}>{code.code}</span>
              <span style={{
                fontSize: '.72rem', fontWeight: 700, color: SEV_COLOR[code.severity],
                background: code.severity === 'high' ? 'var(--err-bg)' : code.severity === 'medium' ? 'var(--warn-bg)' : 'var(--ok-bg)',
                padding: '2px 8px', borderRadius: 100,
              }}>
                {code.severity === 'high' ? '🔴 Krytyczny' : code.severity === 'medium' ? '🟡 Średni' : '🟢 Niski'}
              </span>
              <span style={{ fontSize: '.74rem', color: 'var(--muted)', marginLeft: 'auto' }}>{code.system}</span>
            </div>
            <div style={{ fontSize: '.83rem', color: 'var(--text)', marginBottom: 8 }}>{code.desc}</div>
            <div style={{
              background: 'var(--bg)', borderRadius: 8, padding: '9px 12px',
              fontSize: '.78rem', color: 'var(--mid)',
            }}>
              <strong>Zalecana akcja:</strong> {code.action}
            </div>
            <div style={{ marginTop: 8, fontSize: '.76rem', color: 'var(--muted)' }}>
              💰 Szacowany koszt naprawy: <strong style={{ color: 'var(--text)' }}>{code.cost}</strong>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', padding: '8px 16px', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button className="btn btn-g btn-sm" onClick={() => toast(`Kod ${code.code} usunięty — wykonaj jazdę testową`, 'success')}>
              🗑️ Usuń kod
            </button>
            <button className="btn btn-p btn-sm" onClick={() => toast('Szukam warsztatu w pobliżu...', 'info')}>
              🔧 Zarezerwuj naprawę
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── DOCUMENTS TAB ─────────────────────────────────────────────────────────────
function DocumentsTab({ toast }: { toast: (msg: string, t?: string) => void }) {
  const docs = [
    { icon: '📋', name: 'Dowód rejestracyjny',          date: '2019-05-12', expires: '2026-05-12', status: 'ok'      as const },
    { icon: '🛡️', name: 'Polisa OC (PZU)',              date: '2025-01-01', expires: '2026-01-01', status: 'warning' as const },
    { icon: '🔍', name: 'Badanie techniczne (przegląd)', date: '2024-06-15', expires: '2025-06-15', status: 'danger'  as const },
    { icon: '📄', name: 'Raport VIN',                   date: '2024-11-03', expires: null,         status: 'ok'      as const },
    { icon: '🔧', name: 'Faktura — Wymiana oleju',       date: '2025-03-15', expires: null,         status: 'ok'      as const },
    { icon: '🔧', name: 'Faktura — Klocki hamulcowe',   date: '2025-01-10', expires: null,         status: 'ok'      as const },
  ];

  const expiring = docs.filter(d => d.status !== 'ok');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {expiring.length > 0 && (
        <div style={{
          background: 'var(--err-bg)', borderRadius: 10, padding: '11px 14px',
          fontSize: '.82rem', color: 'var(--err)', fontWeight: 600,
          borderLeft: '3px solid var(--err)',
        }}>
          🔴 {expiring.length} {expiring.length === 1 ? 'dokument wymaga' : 'dokumenty wymagają'} uwagi — sprawdź ważność
        </div>
      )}

      {docs.map(doc => (
        <div key={doc.name} style={{
          background: 'var(--white)', borderRadius: 'var(--r)', border: '1px solid var(--border)',
          padding: '13px 16px', display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10, flexShrink: 0,
            background: STATUS_BG[doc.status], display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.3rem',
          }}>
            {doc.icon}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: '.85rem', marginBottom: 2 }}>{doc.name}</div>
            <div style={{ fontSize: '.74rem', color: 'var(--muted)' }}>
              Wystawiony: {doc.date}
              {doc.expires && (
                <span style={{ color: doc.status === 'ok' ? 'var(--muted)' : STATUS_COLOR[doc.status], fontWeight: doc.status !== 'ok' ? 700 : 400 }}>
                  {' '}· Ważny do: {doc.expires}
                </span>
              )}
            </div>
          </div>
          {doc.status !== 'ok' && (
            <span style={{
              background: STATUS_BG[doc.status], color: STATUS_COLOR[doc.status],
              padding: '3px 8px', borderRadius: 100, fontSize: '.68rem', fontWeight: 700, flexShrink: 0,
            }}>
              {doc.status === 'danger' ? '🔴 Wygasł' : '⚠️ Wygasa'}
            </span>
          )}
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
            <button className="btn btn-g btn-sm" onClick={() => toast(`Pobieranie: ${doc.name}`, 'info')}>
              📥 Pobierz
            </button>
          </div>
        </div>
      ))}

      {/* Upload */}
      <button
        style={{
          background: 'var(--bg)', border: '2px dashed var(--border)',
          borderRadius: 'var(--r)', padding: '20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          cursor: 'pointer', color: 'var(--muted)', width: '100%',
          fontFamily: 'var(--fb)', transition: 'all .15s',
        }}
        onClick={() => toast('Upload dokumentów — wkrótce', 'info')}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--blue)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--blue)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--muted)'; }}
      >
        <span style={{ fontSize: '1.8rem' }}>📁</span>
        <span style={{ fontSize: '.82rem', fontWeight: 600 }}>Dodaj dokument</span>
        <span style={{ fontSize: '.74rem' }}>PDF, JPG, PNG — do 10 MB</span>
      </button>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function VehicleDetailPage() {
  const { id }    = useParams<{ id: string }>();
  const navigate  = useNavigate();
  const toast     = useToast();
  const { t }     = useLang();
  const [tab, setTab] = useState<Tab>('overview');

  const [vehicles, setVehicles] = useLocalStorage<Vehicle[]>("mh_vehicles", VEHICLES);
  const vehicle = vehicles.find(v => String(v.id) === id);

  const removeVehicle = () => {
    if (!vehicle) return;
    setVehicles(prev => prev.filter(v => v.id !== vehicle.id));
    navigate('/garage');
    toast(t("vehicle_removed"), "success");
  };

  if (!vehicle) return (
    <div className="inner"><NotFoundVehicle navigate={navigate} /></div>
  );

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview',  label: 'Przegląd',  icon: '🚗' },
    { id: 'history',   label: 'Historia',  icon: '📋' },
    { id: 'obd',       label: 'OBD',       icon: '🔌' },
    { id: 'documents', label: 'Dokumenty', icon: '📁' },
  ];

  return (
    <div className="inner">
      {/* ── NAGŁÓWEK ────────────────────────────────────────────────────────── */}
      <div className="pg-hd">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Hero avatar pojazdu */}
          <div style={{
            width: 58, height: 58, borderRadius: 16, flexShrink: 0,
            background: `linear-gradient(135deg, ${STATUS_COLOR[vehicle.status]}22, ${STATUS_COLOR[vehicle.status]}44)`,
            border: `2px solid ${STATUS_COLOR[vehicle.status]}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem',
          }}>
            🚗
          </div>
          <div>
            <h1 className="pg-ttl" style={{ marginBottom: 2 }}>
              {vehicle.make} {vehicle.model}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '.78rem', color: 'var(--muted)' }}>
                {vehicle.year} · {vehicle.fuel} · {vehicle.plate}
              </span>
              <span style={{
                background: STATUS_BG[vehicle.status],
                color: STATUS_COLOR[vehicle.status],
                padding: '2px 8px', borderRadius: 100, fontSize: '.72rem', fontWeight: 700,
              }}>
                {STATUS_ICON[vehicle.status]} {vehicle.status === 'ok' ? 'Sprawny' : vehicle.status === 'warning' ? 'Ostrzeżenie' : 'Awaria'}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-g btn-sm" onClick={() => navigate('/garage')}>
            ← Garaż
          </button>
          <button className="btn btn-s btn-sm" onClick={removeVehicle}>
            Usuń pojazd
          </button>
        </div>
      </div>

      {/* ── STATYSTYKI TOP ──────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
        <StatBox label="Przebieg"  value={vehicle.km} sub="km" />
        <StatBox label="Alerty"    value={String(vehicle.alerts.length)} sub={vehicle.alerts.length === 0 ? 'brak' : 'aktywne'} />
        <StatBox label="Serwisów"  value={String(SERVICE_HISTORY.length)} sub="łącznie" />
        <StatBox label="Dokumenty" value="6" sub="w schowku" />
      </div>

      {/* ── TABS ────────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
        {tabs.map(tb => (
          <TabBtn key={tb.id} id={tb.id} active={tab} label={tb.label} icon={tb.icon} onClick={setTab} />
        ))}
      </div>

      {/* ── CONTENT ─────────────────────────────────────────────────────────── */}
      {tab === 'overview'  && <OverviewTab  vehicle={vehicle} toast={toast} navigate={navigate} />}
      {tab === 'history'   && <HistoryTab   toast={toast} />}
      {tab === 'obd'       && <OBDTab       vehicle={vehicle} toast={toast} />}
      {tab === 'documents' && <DocumentsTab toast={toast} />}
    </div>
  );
}
