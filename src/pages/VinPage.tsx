// src/pages/VinPage.tsx
// Wyszukiwarka VIN — po wyszukaniu nawiguje do /vin/:vin (deep link)

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../contexts/index.tsx';
import { useForm } from '../hooks/index.ts';
import { Field } from '../components/ui/index.tsx';

const SAMPLE_VINS = [
  { vin: 'WBA3A5G59DNP26082', label: 'BMW 3 Series 2019' },
  { vin: 'WVWZZZ1KZAM123456', label: 'VW Golf VII 2017'  },
  { vin: 'JTDBU4EE9A9123456', label: 'Toyota Corolla 2021' },
];

export default function VinPage() {
  const { t }    = useLang();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const validate = (v: { vin: string }) => ({
    vin: !v.vin ? t('vin_err1') : v.vin.trim().length !== 17 ? t('vin_err2') : '',
  });

  const form = useForm({ vin: '' }, validate);

  const handleSubmit = form.submit(async values => {
    const vin = values.vin.trim().toUpperCase();
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    setLoading(false);
    navigate('/vin/' + vin);
  });

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t('vin_title')}</h1>
          <p className="pg-sub">{t('vin_hint')}</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 520, marginBottom: 20 }}>
        <div className="card-bd">
          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Field
              label={t('vin_label')}
              name="vin"
              form={form}
              placeholder={t('vin_ph')}
              hint={t('vin_hint')}
              icon="🔍"
            />
            <button type="submit" className="btn btn-p btn-fw btn-lg" disabled={loading}>
              {loading ? t('vin_loading') : t('vin_btn')}
            </button>
          </form>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 520, marginBottom: 16 }}>
        <div className="card-hd"><span className="card-ttl">💡 Wypróbuj przykładowy raport</span></div>
        <div className="card-bd" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SAMPLE_VINS.map(({ vin, label }) => (
            <button
              key={vin}
              onClick={() => navigate('/vin/' + vin)}
              style={{
                background: 'var(--bg)', border: '1px solid var(--border)',
                borderRadius: 10, padding: '10px 14px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                cursor: 'pointer', fontFamily: 'var(--fb)', transition: 'all .15s',
                textAlign: 'left', width: '100%',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--blue)'; e.currentTarget.style.background = 'var(--blue-lt)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg)'; }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '.83rem', marginBottom: 2 }}>{label}</div>
                <code style={{ fontFamily: 'monospace', fontSize: '.74rem', color: 'var(--muted)', letterSpacing: '.06em' }}>{vin}</code>
              </div>
              <span style={{ color: 'var(--blue)', fontSize: '1.1rem' }}>→</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ maxWidth: 520 }}>
        <div className="card-hd"><span className="card-ttl">📍 Gdzie znaleźć VIN?</span></div>
        <div className="card-bd" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { icon: '📄', text: 'Dowód rejestracyjny (pole E)' },
            { icon: '🚗', text: 'Dolny narożnik przedniej szyby' },
            { icon: '🚪', text: 'Słupek drzwi kierowcy' },
            { icon: '🔧', text: 'Komora silnika — tabliczka znamionowa' },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, background: 'var(--blue-lt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>{icon}</span>
              <span style={{ fontSize: '.82rem', color: 'var(--mid)' }}>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
