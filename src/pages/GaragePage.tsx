// src/pages/GaragePage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang, useToast } from '../contexts/index.tsx';
import { useForm, useLocalStorage } from '../hooks/index.ts';
import { Rv, Field, VinResult } from '../components/ui/index.tsx';
import { getMockVehicles, fetchVinReport } from '../data/mock.ts';
import type { Vehicle, VinReport } from '../types/index.ts';

const BADGE_CLS = { warning: 'b-yellow', danger: 'b-red', info: 'b-blue' };

export default function GaragePage() {
  const toast    = useToast();
  const { t }    = useLang();
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useLocalStorage<Vehicle[]>("mh_vehicles", getMockVehicles());

  const [vinModal, setVinModal]     = useState(false);
  const [addModal, setAddModal]     = useState(false);
  const [vinLoading, setVinLoading] = useState(false);
  const [vinResult,  setVinResult]  = useState(null);

  const vinValidate = (v: { vin: string }) => ({
    vin: !v.vin ? t("vin_err1") : v.vin.trim().length !== 17 ? t("vin_err2") : "",
  });
  const vinForm = useForm({ vin: "" }, vinValidate);

  const addForm = useForm({ make: "", model: "", year: "", plate: "", vin: "" }, () => ({}));

  const addVehicle = (data: { make: string; model: string; year: string; plate: string; vin?: string }) => {
    setVehicles(prev => [
      ...prev,
      {
        id: Date.now(),
        make: data.make,
        model: data.model,
        year: Number(data.year) || 0,
        plate: data.plate,
        km: "0",
        vin: data.vin || "",
        status: "ok",
        fuel: "Benzyna",
        alerts: [],
      },
    ]);
    setAddModal(false);
    toast.success(t("av_added"));
  };

  const addExistingVehicle = (vinData: VinReport) => {
    setVehicles(prev => {
      const already = prev.some(v => v.vin === vinData.vin);
      if (already) {
        toast.error(t("garage_add_duplicate"));
        return prev;
      }
      return [
        ...prev,
        {
          id: Date.now(),
          make: vinData.make,
          model: vinData.model,
          year: vinData.year,
          plate: "",
          km: vinData.km || "0",
          vin: vinData.vin,
          status: "ok",
          fuel: "Benzyna",
          alerts: [],
        },
      ];
    });
    setVinResult(null);
    setVinModal(false);
    toast.success(t("av_added"));
  };

  const handleVin = vinForm.submit(async values => {
    setVinLoading(true);
    setVinResult(null);
    const result = await fetchVinReport(values.vin);
    setVinLoading(false);
    setVinResult({ ...result, status: t("vin_clean") });
  });

  const openVinModal = () => {
    setVinResult(null);
    vinForm.set("vin", "");
    setVinModal(true);
  };

  return (
    <div className="inner">
      {/* HEADER */}
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("gar_title")}</h1>
          <p className="pg-sub">{t("gar_sub")}</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-s btn-sm" onClick={openVinModal}>{t("gar_vin")}</button>
          <button className="btn btn-p btn-sm" onClick={() => setAddModal(true)}>{t("gar_add")}</button>
        </div>
      </div>

      {/* VEHICLE CARDS */}
      <div className="garage-grid">
        {vehicles.map((v, i) => (
          <Rv key={v.id} delay={Math.min(i + 1, 4)}>
            <div
              className="vc"
              onClick={() => navigate(`/garage/${v.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && navigate(`/garage/${v.id}`)}
              aria-label={`${v.make} ${v.model} ${v.year} — ${t("garage_open_details")}`}
              style={{ cursor: 'pointer', position: 'relative' }}
            >
              <div className="vc-hd">
                <div className="vm">{v.make}</div>
                <div className="vn">{v.model}</div>
                <div className="vy">{v.year} · {v.fuel}</div>
                <div className="vp">{v.plate}</div>
              </div>
              {/* chevron — wskazuje że karta jest klikalna */}
              <div style={{
                position: 'absolute', top: 14, right: 14,
                color: 'var(--muted)', fontSize: '.9rem', opacity: .5,
              }}>›</div>
              <div className="vc-bd">
                <div className="v-stats">
                  <div>
                    <div className="vs-val">{v.km}</div>
                    <div className="vs-lbl">{t("gar_km")}</div>
                  </div>
                  <div>
                    <div className="vs-val">{v.year}</div>
                    <div className="vs-lbl">{t("gar_year")}</div>
                  </div>
                  <div>
                    <div className="vs-val">
                      <span className={`badge ${v.status === "ok" ? "b-green" : "b-yellow"}`}>
                        {v.status === "ok" ? t("gar_ok") : t("gar_alert")}
                      </span>
                    </div>
                    <div className="vs-lbl">status</div>
                  </div>
                </div>

                {v.alerts.length > 0 ? (
                  <div className="v-al">
                    {v.alerts.map((a, j) => (
                      <div
                        key={j}
                        className="va-r"
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 14,
                          background: "#f9fafb",
                          borderRadius: 10,
                          boxShadow: "0 1px 6px 0 rgba(0,0,0,0.04)",
                          border: `1.5px solid ${a.type === 'danger' ? 'var(--err-bg)' : a.type === 'warning' ? 'var(--warn-bg)' : a.type === 'info' ? 'var(--blue-lt)' : 'var(--ok-bg)'}`,
                          marginBottom: 10,
                          padding: "10px 14px",
                          minHeight: 44,
                        }}
                      >
                        <div
                          style={{
                            background: a.type === 'danger' ? 'var(--err-bg)' : a.type === 'warning' ? 'var(--warn-bg)' : a.type === 'info' ? 'var(--blue-lt)' : 'var(--ok-bg)',
                            color: a.type === 'danger' ? '#fff' : '#222',
                            fontSize: '1.2rem',
                            borderRadius: '50%',
                            width: 32,
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 1px 4px 0 rgba(0,0,0,0.07)',
                            flexShrink: 0,
                            marginRight: 4
                          }}
                        >
                          {a.icon || '⚠️'}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: ".93rem", color: "#222", marginBottom: 2, display: "flex", alignItems: "center", gap: 8 }}>
                            {a.title || t('gar_alert')}
                            {a.type === "danger" && <span style={{ background: "#ef4444", color: "#fff", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Critical</span>}
                            {a.type === "warning" && <span style={{ background: "#facc15", color: "#222", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Warning</span>}
                            {a.type === "info" && <span style={{ background: "#38bdf8", color: "#fff", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Info</span>}
                            {a.type === "success" && <span style={{ background: "#22c55e", color: "#fff", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Success</span>}
                          </div>
                          <div style={{ fontSize: ".89rem", color: "#444", marginBottom: 2, wordBreak: "break-word" }}>{a.msg}</div>
                          {a.time && <div style={{ fontSize: ".75rem", color: "#888" }}>{a.time}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontSize: ".78rem", color: "var(--ok)", fontWeight: 600 }}>
                    {t("gar_no_alerts")}
                  </span>
                )}
              </div>
            </div>
          </Rv>
        ))}
      </div>

      {/* ── VIN MODAL ── */}
      {vinModal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setVinModal(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="vin-modal-title">
            <div className="modal-hd">
              <span id="vin-modal-title" className="modal-ttl">{t("vin_title")}</span>
              <button className="modal-x" onClick={() => setVinModal(false)} aria-label={t("close")}>×</button>
            </div>
            <div className="modal-bd">
              <form onSubmit={handleVin} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <Field label={t("vin_label")} name="vin" form={vinForm} placeholder={t("vin_ph")} hint={t("vin_hint")} />
                <button type="submit" className="btn btn-p btn-fw" disabled={vinLoading}>
                  {vinLoading ? t("vin_loading") : t("vin_btn")}
                </button>
              </form>
              {vinResult && <VinResult result={vinResult} statusLabel={vinResult.status} />}
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setVinModal(false)}>{t("vin_close")}</button>
              {vinResult && (
                <button className="btn btn-p" onClick={() => addExistingVehicle(vinResult)}>
                  {t("vin_add")}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── ADD VEHICLE MODAL ── */}
      {addModal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setAddModal(false)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">{t("av_title")}</span>
              <button className="modal-x" onClick={() => setAddModal(false)}>×</button>
            </div>
            <div className="modal-bd">
              <form onSubmit={addForm.submit(values => addVehicle(values))} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div className="fr">
                  <Field label={t("av_make")} name="make" form={addForm} placeholder={t("av_make_ph")} />
                  <Field label={t("av_model")} name="model" form={addForm} placeholder={t("av_model_ph")} />
                </div>
                <div className="fr">
                  <Field label={t("av_year")} name="year" form={addForm} placeholder={t("av_year_ph")} />
                  <Field label={t("av_plate")} name="plate" form={addForm} placeholder={t("av_plate_ph")} />
                </div>
                <Field label={t("av_vin")} name="vin" form={addForm} placeholder={t("av_vin_ph")} />
                <div className="modal-ft">
                  <button className="btn btn-g" type="button" onClick={() => setAddModal(false)}>{t("av_cancel")}</button>
                  <button className="btn btn-p" type="submit">{t("av_add")}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
