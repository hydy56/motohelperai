// src/pages/VinDetailPage.tsx
// Deep link do raportu VIN — /vin/:vin
// Automatycznie pobiera raport na podstawie parametru URL
// Można linkować z SMS, emaila, OtoMoto itp.

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLang, useToast, useAuth } from '../contexts/index.tsx';
import { fetchVinReport } from '../data/mock.ts';
import type { VinReport } from '../types/index.ts';

// ── walidacja VIN ─────────────────────────────────────────────────────────────
function isValidVin(vin: string): boolean {
  return /^[A-HJ-NPR-Z0-9]{17}$/i.test(vin);
}

// ── Skeleton loader ────────────────────────────────────────────────────────────
function Skeleton({ w = '100%', h = 18, r = 8 }: { w?: string | number; h?: number; r?: number }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: r,
      background: 'linear-gradient(90deg, var(--bg2) 25%, var(--border) 50%, var(--bg2) 75%)',
      backgroundSize: '200% 100%',
      animation: 'skeletonPulse 1.4s ease infinite',
    }} />
  );
}

// ── Share button ──────────────────────────────────────────────────────────────
function ShareBtn({ vin }: { vin: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: `Raport VIN: ${vin}`, url });
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button className="btn btn-g btn-sm" onClick={share}>
      {copied ? '✅ Skopiowano!' : '🔗 Udostępnij'}
    </button>
  );
}

// ── Badge component ───────────────────────────────────────────────────────────
function Badge({ value, ok }: { value: number; ok: boolean }) {
  return (
    <span style={{
      background: ok ? 'var(--ok-bg)' : 'var(--err-bg)',
      color:      ok ? 'var(--ok)'    : 'var(--err)',
      padding: '2px 9px', borderRadius: 100, fontSize: '.78rem', fontWeight: 700,
    }}>
      {ok ? '✅' : '⚠️'} {value}
    </span>
  );
}

// ── Row in report ─────────────────────────────────────────────────────────────
function ReportRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '11px 16px', borderBottom: '1px solid var(--border)',
    }}>
      <span style={{ fontSize: '.8rem', color: 'var(--muted)', fontWeight: 500 }}>{label}</span>
      <span style={{ fontWeight: 700, fontSize: '.85rem', textAlign: 'right' }}>{children}</span>
    </div>
  );
}

// ── MAIN ─────────────────────────────────────────────────────────────────────
export default function VinDetailPage() {
  const { vin }   = useParams<{ vin: string }>();
  const navigate  = useNavigate();
  const toast     = useToast();
  const { t }     = useLang();
  const { user }  = useAuth();

  const [report,  setReport]  = useState<VinReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const vinUpper = (vin || '').toUpperCase();

  useEffect(() => {
    if (!vinUpper) return;
    if (!isValidVin(vinUpper)) {
      setError(`"${vinUpper}" nie jest poprawnym numerem VIN (wymagane 17 znaków alfanumerycznych).`);
      return;
    }

    setLoading(true);
    setError(null);

    fetchVinReport(vinUpper)
      .then(data => { setReport(data); setLoading(false); })
      .catch(() => { setError('Błąd połączenia. Spróbuj ponownie.'); setLoading(false); });
  }, [vinUpper]);

  // ── Invalid / missing VIN ──────────────────────────────────────────────────
  if (!vin) {
    return (
      <div className="inner" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '40vh', gap: 16, textAlign: 'center' }}>
        <div style={{ fontSize: '3rem' }}>🔍</div>
        <h2 style={{ fontFamily: 'var(--fd)', fontWeight: 800 }}>Brak numeru VIN</h2>
        <p style={{ color: 'var(--muted)', fontSize: '.88rem' }}>Przejdź do wyszukiwarki VIN.</p>
        <button className="btn btn-p" onClick={() => navigate('/vin')}>Sprawdź VIN →</button>
      </div>
    );
  }

  return (
    <div className="inner" style={{ maxWidth: 600 }}>
      {/* ── HEADER ────────────────────────────────────────────────────────── */}
      <div className="pg-hd" style={{ marginBottom: 16 }}>
        <div>
          <h1 className="pg-ttl" style={{ marginBottom: 2 }}>
            🔍 Raport VIN
          </h1>
          <code style={{
            fontFamily: 'monospace', fontSize: '.88rem',
            background: 'var(--bg2)', padding: '3px 9px', borderRadius: 6,
            letterSpacing: '.1em', color: 'var(--mid)', fontWeight: 700,
          }}>
            {vinUpper}
          </code>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {!loading && report && <ShareBtn vin={vinUpper} />}
          <button className="btn btn-g btn-sm" onClick={() => navigate(-1)}>← Wróć</button>
        </div>
      </div>

      {/* ── SKELETON / LOADING ───────────────────────────────────────────── */}
      {loading && (
        <div className="card">
          <div className="card-hd">
            <span className="card-ttl">⏳ Pobieranie raportu...</span>
          </div>
          <div className="card-bd" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                <Skeleton w="35%" h={14} />
                <Skeleton w="45%" h={14} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── ERROR ────────────────────────────────────────────────────────── */}
      {error && (
        <div style={{
          background: 'var(--err-bg)', borderRadius: 'var(--r)',
          padding: '20px', textAlign: 'center',
          border: '1px solid var(--err)',
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 10 }}>⚠️</div>
          <div style={{ fontWeight: 700, color: 'var(--err)', marginBottom: 6 }}>{error}</div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14 }}>
            <button className="btn btn-g btn-sm" onClick={() => navigate('/vin')}>
              ← Wyszukaj inny VIN
            </button>
            {isValidVin(vinUpper) && (
              <button className="btn btn-p btn-sm" onClick={() => {
                setError(null);
                setLoading(true);
                fetchVinReport(vinUpper)
                  .then(data => { setReport(data); setLoading(false); })
                  .catch(() => { setError('Błąd połączenia. Spróbuj ponownie.'); setLoading(false); });
              }}>
                🔄 Spróbuj ponownie
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── REPORT ───────────────────────────────────────────────────────── */}
      {report && !loading && (
        <>
          {/* Status bar */}
          <div style={{
            background: 'var(--ok-bg)', borderRadius: 'var(--r)',
            padding: '12px 16px', marginBottom: 14,
            display: 'flex', alignItems: 'center', gap: 10,
            border: '1px solid var(--ok)',
          }}>
            <span style={{ fontSize: '1.3rem' }}>✅</span>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--ok)', fontSize: '.88rem' }}>Czysta historia pojazdu</div>
              <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: 1 }}>
                Dane z ogólnoeuropejskiej bazy — {new Date().toLocaleDateString('pl')}
              </div>
            </div>
          </div>

          {/* Report table */}
          <div className="card" style={{ marginBottom: 14 }}>
            <div className="card-hd"><span className="card-ttl">📋 Dane pojazdu</span></div>
            <div className="card-bd" style={{ padding: 0 }}>
              <ReportRow label="VIN">
                <code style={{ fontFamily: 'monospace', fontSize: '.82rem', letterSpacing: '.06em' }}>
                  {report.vin}
                </code>
              </ReportRow>
              <ReportRow label="Marka / Model">{report.make} {report.model}</ReportRow>
              <ReportRow label="Rok produkcji">{report.year}</ReportRow>
              <ReportRow label="Silnik">{report.engine}</ReportRow>
              <ReportRow label="Przebieg">{report.km} km</ReportRow>
              <ReportRow label="Liczba właścicieli">
                <Badge value={report.owners} ok={report.owners <= 2} />
              </ReportRow>
              <ReportRow label="Wypadki / szkody">
                <Badge value={report.accidents} ok={report.accidents === 0} />
              </ReportRow>
              <ReportRow label="Wycena AI">
                <span style={{ fontWeight: 800, color: 'var(--blue)', fontSize: '.95rem' }}>
                  {report.valuation}
                </span>
              </ReportRow>
            </div>
          </div>

          {/* AI Valuation card */}
          <div className="card" style={{ marginBottom: 14, background: 'linear-gradient(135deg, var(--blue-dp), var(--blue-dk))', border: 'none' }}>
            <div className="card-bd" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: '2.2rem', flexShrink: 0 }}>🤖</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, color: 'white', fontSize: '1rem', marginBottom: 2 }}>
                  Wycena AI: {report.valuation}
                </div>
                <div style={{ fontSize: '.76rem', color: 'rgba(255,255,255,.75)' }}>
                  Na podstawie 1 240 podobnych ofert z rynku wtórnego — aktualizacja dzienna
                </div>
              </div>
              <button
                className="btn"
                style={{ background: 'white', color: 'var(--blue)', fontWeight: 700, fontSize: '.78rem', whiteSpace: 'nowrap', flexShrink: 0 }}
                onClick={() => toast('Szczegółowa wycena — wkrótce', 'info')}
              >
                Szczegóły →
              </button>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {user ? (
              <button
                className="btn btn-p btn-fw btn-lg"
                onClick={() => { toast('Pojazd dodany do garażu!', 'success'); navigate('/garage'); }}
              >
                🚗 Dodaj do garażu
              </button>
            ) : (
              <div style={{
                background: 'var(--blue-lt)', borderRadius: 'var(--r)',
                padding: '16px', textAlign: 'center', border: '1px solid var(--blue-md)',
              }}>
                <div style={{ fontWeight: 700, fontSize: '.88rem', marginBottom: 6 }}>
                  💡 Zaloguj się, aby zapisać pojazd
                </div>
                <div style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: 12 }}>
                  Premium: nielimitowane VIN, historia serwisów, alerty OBD
                </div>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <Link to="/login" className="btn btn-p btn-sm">Zaloguj się</Link>
                  <Link to="/register" className="btn btn-g btn-sm">Utwórz konto</Link>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button className="btn btn-s" onClick={() => { toast('Rezerwacja serwisu — wkrótce', 'info'); }}>
                🔧 Zarezerwuj serwis
              </button>
              <button className="btn btn-g" onClick={() => navigate('/vin')}>
                🔍 Sprawdź inny VIN
              </button>
            </div>
          </div>

          {/* CSS for skeleton */}
          <style>{`
            @keyframes skeletonPulse {
              0%   { background-position: 200% 0; }
              100% { background-position: -200% 0; }
            }
          `}</style>
        </>
      )}
    </div>
  );
}
