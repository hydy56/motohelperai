// src/pages/GaragePage.jsx
import { useState } from "react";
import { useLang, useToast } from "../contexts/index.jsx";
import { useForm } from "../hooks/index.js";
import { Rv, Field, VinResult } from "../components/ui/index.jsx";
import { VEHICLES, fetchVinReport } from "../data/mock.js";

const BADGE_CLS = { warning: "b-yellow", danger: "b-red", info: "b-blue" };

export default function GaragePage() {
  const toast = useToast();
  const { t }  = useLang();

  const [vinModal, setVinModal]   = useState(false);
  const [addModal, setAddModal]   = useState(false);
  const [selV,     setSelV]       = useState(null);
  const [vinLoading, setVinLoading] = useState(false);
  const [vinResult,  setVinResult]  = useState(null);

  const vinValidate = v => ({
    vin: !v.vin ? t("vin_err1") : v.vin.length !== 17 ? t("vin_err2") : "",
  });
  const vinForm = useForm({ vin: "" }, vinValidate);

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
        {VEHICLES.map((v, i) => (
          <Rv key={v.id} delay={Math.min(i + 1, 4)}>
            <div
              className="vc"
              onClick={() => setSelV(v)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === "Enter" && setSelV(v)}
              aria-label={`${v.make} ${v.model} ${v.year}`}
            >
              <div className="vc-hd">
                <div className="vm">{v.make}</div>
                <div className="vn">{v.model}</div>
                <div className="vy">{v.year} · {v.fuel}</div>
                <div className="vp">{v.plate}</div>
              </div>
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
                      <div key={j} className="va-r">
                        <span style={{ fontSize: ".78rem", color: "var(--mid)" }}>{a.msg}</span>
                        <span className={`badge ${BADGE_CLS[a.type] || "b-blue"}`} style={{ fontSize: ".62rem" }}>
                          {a.type}
                        </span>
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
                <button className="btn btn-p" onClick={() => { toast(t("vin_added"), "success"); setVinModal(false); }}>
                  {t("vin_add")}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── VEHICLE DETAIL MODAL ── */}
      {selV && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setSelV(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">{selV.make} {selV.model} {selV.year}</span>
              <button className="modal-x" onClick={() => setSelV(null)}>×</button>
            </div>
            <div className="modal-bd">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                {[[t("vd_plate"), selV.plate], [t("vd_km"), selV.km], [t("vd_fuel"), selV.fuel], ["VIN", selV.vin.slice(0, 10) + "..."]].map(([k, v]) => (
                  <div key={k} style={{ background: "var(--bg)", borderRadius: "var(--r)", padding: "10px 12px" }}>
                    <div style={{ fontSize: ".66rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontWeight: 700, fontSize: ".88rem" }}>{v}</div>
                  </div>
                ))}
              </div>
              {selV.alerts.length > 0 ? (
                <div>
                  <div style={{ fontWeight: 600, fontSize: ".82rem", marginBottom: 8 }}>{t("vd_alerts")}</div>
                  {selV.alerts.map((a, i) => (
                    <div key={i} style={{ padding: "9px 12px", background: a.type === "danger" ? "var(--err-bg)" : "var(--warn-bg)", borderRadius: 8, marginBottom: 6, fontSize: ".82rem" }}>
                      {a.msg}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: "center", padding: 18, color: "var(--ok)", fontWeight: 600 }}>
                  {t("vd_ok")}
                </div>
              )}
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setSelV(null)}>{t("vd_close")}</button>
              <button className="btn btn-s" onClick={() => toast(t("vd_hist_toast"), "info")}>{t("vd_history")}</button>
              <button className="btn btn-p" onClick={() => toast(t("vd_book_toast"), "info")}>{t("vd_book")}</button>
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
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div className="fr">
                  <div className="fg"><label className="fl">{t("av_make")}</label><input className="fi" placeholder={t("av_make_ph")} /></div>
                  <div className="fg"><label className="fl">{t("av_model")}</label><input className="fi" placeholder={t("av_model_ph")} /></div>
                </div>
                <div className="fr">
                  <div className="fg"><label className="fl">{t("av_year")}</label><input className="fi" placeholder={t("av_year_ph")} /></div>
                  <div className="fg"><label className="fl">{t("av_plate")}</label><input className="fi" placeholder={t("av_plate_ph")} /></div>
                </div>
                <div className="fg"><label className="fl">{t("av_vin")}</label><input className="fi" placeholder={t("av_vin_ph")} /></div>
              </div>
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setAddModal(false)}>{t("av_cancel")}</button>
              <button className="btn btn-p" onClick={() => { toast(t("av_added"), "success"); setAddModal(false); }}>
                {t("av_add")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
