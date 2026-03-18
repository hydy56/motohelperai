// src/pages/ServiceHistoryPage.tsx — Historia serwisowa pojazdu
import { useState, useEffect } from "react";
import { useToast, useLang } from "../contexts/index.tsx";
import { useForm, useLocalStorage } from "../hooks/index.ts";
import { SERVICE_HISTORY } from "../data/mock.ts";
import type { ServiceRecord } from "../types/index.ts";

export default function ServiceHistoryPage() {
  const toast = useToast();
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const [selEntry, setSelEntry] = useState<ServiceRecord | null>(null);
  const [addModal, setAddModal] = useState(false);

  const [history, setHistory] = useLocalStorage<ServiceRecord[]>("mh_history", SERVICE_HISTORY);
  const form = useForm(
    { date: "", car: "", workshop: "", type: "", cost: "", mileage: "", docs: false, warranty: "" },
    () => ({})
  );

  // Ensure every entry has a stable key (id) to avoid React key warnings.
  // This runs once at mount and fixes legacy history entries lacking `id`.
  useEffect(() => {
    setHistory(prev => {
      const needsFix = prev.some(e => typeof e.id !== 'number');
      if (!needsFix) return prev;
      return prev.map((entry, idx) => ({
        ...entry,
        id: typeof entry.id === 'number' ? entry.id : Date.now() + idx,
      }));
    });
  }, [setHistory]);

  const resetForm = () => {
    form.set("date", "");
    form.set("car", "");
    form.set("workshop", "");
    form.set("type", "");
    form.set("cost", "");
    form.set("mileage", "");
    form.set("docs", false);
    form.set("warranty", "");
  };

  const openAddModal = () => {
    resetForm();
    setAddModal(true);
  };

  const addEntry = (values: { date: string; car: string; workshop: string; type: string; cost: string; mileage: string; docs: boolean; warranty: string }) => {
    const next: ServiceRecord = {
      id: Date.now(),
      date: values.date || new Date().toISOString().slice(0, 10),
      car: values.car,
      workshop: values.workshop,
      type: values.type,
      cost: Number(values.cost) || 0,
      mileage: Number(values.mileage) || 0,
      parts: [],
      docs: Boolean(values.docs),
      warranty: values.warranty || "",
    };
    setHistory(prev => [next, ...prev]);
    setAddModal(false);
    resetForm();
    toast(t("hist_added"), "success");
  };

  const cars = ["all", ...new Set(history.map(h => h.car))];
  const filtered = filter === "all" ? history : history.filter(h => h.car === filter);
  const totalCost = filtered.reduce((s, h) => s + (typeof h.cost === 'number' ? h.cost : (typeof h.price === 'number' ? h.price : 0)), 0);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("hist_title")}</h1>
          <p className="pg-sub">{t("hist_sub")}</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={openAddModal}>{t("hist_add")}</button>
      </div>

      {/* SUMMARY */}
      <div className="stats-grid" style={{ marginBottom: 16 }}>
        {[
          { icon: "🔧", label: t("hist_repairs"), value: history.length },
          { icon: "💰", label: t("hist_total_cost"), value: history.reduce((s, h) => s + (typeof h.cost === 'number' ? h.cost : (typeof h.price === 'number' ? h.price : 0)), 0).toLocaleString() + " €" },
          { icon: "📄", label: t("hist_doc"), value: history.filter(h => h.docs).length },
          { icon: "🛡️", label: t("hist_last_service"), value: history.filter(h => h.warranty).length },
        ].map((s, i) => (
          <div key={i} className="sc">
            <div className="sc-top"><span className="sc-lbl">{s.label}</span><div className="sc-ic">{s.icon}</div></div>
            <div className="sc-val">{s.value}</div>
          </div>
        ))}
      </div>

      {/* FILTER */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {cars.map((car, idx) => (
          <button key={`${car}-${idx}`} onClick={() => setFilter(car)}
            style={{ border: "1.5px solid " + (filter === car ? "var(--blue)" : "var(--border)"), background: filter === car ? "var(--blue-lt)" : "white", color: filter === car ? "var(--blue)" : "var(--muted)", borderRadius: 100, padding: "5px 14px", fontSize: ".78rem", fontWeight: 600, cursor: "pointer", fontFamily: "var(--fb)", transition: "all .2s" }}>
            {car === "all" ? t("hist_all") : car}
          </button>
        ))}
        {filter !== "all" && (
          <span style={{ fontSize: ".78rem", color: "var(--muted)", alignSelf: "center", marginLeft: 4 }}>
            {t("hist_total_cost")}: <strong style={{ color: "var(--blue)" }}>{totalCost.toLocaleString()} €</strong>
          </span>
        )}
      </div>

      {/* TIMELINE */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((entry, i) => (
          <div key={`${entry.id ?? "noid"}-${i}`} style={{ display: "flex", gap: 12 }}>
            {/* TIMELINE LINE */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 32, flexShrink: 0 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--blue)", border: "2px solid white", boxShadow: "0 0 0 2px var(--blue)", flexShrink: 0, marginTop: 16 }} />
              {i < filtered.length - 1 && <div style={{ width: 2, flex: 1, background: "var(--border)", marginTop: 4 }} />}
            </div>

            {/* CARD */}
            <div className="card" style={{ flex: 1, marginBottom: 0, cursor: "pointer" }} onClick={() => setSelEntry(entry)}>
              <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                    <span style={{ fontSize: ".72rem", color: "var(--muted)" }}>{entry.date}</span>
                    <span style={{ background: "var(--blue-lt)", color: "var(--blue)", fontSize: ".64rem", fontWeight: 600, padding: "1px 7px", borderRadius: 100 }}>{entry.car}</span>
                    {entry.docs && <span style={{ background: "var(--ok-bg)", color: "var(--ok)", fontSize: ".64rem", fontWeight: 600, padding: "1px 7px", borderRadius: 100 }}>📄 {t("hist_doc")}</span>}
                    {entry.warranty && <span style={{ background: "#EDE9FE", color: "#7C3AED", fontSize: ".64rem", fontWeight: 600, padding: "1px 7px", borderRadius: 100 }}>🛡️ {entry.warranty}</span>}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: ".88rem", marginBottom: 2 }}>{entry.type}</div>
                  <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>
                    {entry.workshop} · {(entry.mileage ?? 0).toLocaleString()} {t("hist_km_label")}
                  </div>
                </div>
                <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--blue)", flexShrink: 0 }}>{typeof entry.cost === 'number' ? entry.cost : (typeof entry.price === 'number' ? entry.price : 0)} €</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DETAIL */}
      {selEntry && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setSelEntry(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">{t("hist_detail_title")}</span>
              <button className="modal-x" onClick={() => setSelEntry(null)}>×</button>
            </div>
            <div className="modal-bd">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_date")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{selEntry.date}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_car")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{selEntry.car}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_workshop")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{selEntry.workshop}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_type")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{selEntry.type}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_cost")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{typeof selEntry.cost === 'number' ? selEntry.cost : (typeof selEntry.price === 'number' ? selEntry.price : 0)} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_mileage")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{(selEntry.mileage ?? selEntry.km ?? 0).toLocaleString()} {t("hist_km_label")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_warranty")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{selEntry.warranty || t("detail_none")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("detail_docs")}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{selEntry.docs ? t("detail_docs_yes") : t("detail_docs_no")}</span>
                </div>
              </div>
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setSelEntry(null)}>{t("close")}</button>
              {selEntry.docs && <button className="btn btn-s" onClick={() => window.print()}>{t("hist_doc")}</button>}
            </div>
          </div>
        </div>
      )}

      {addModal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setAddModal(false)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">{t("hist_add")}</span>
              <button className="modal-x" onClick={() => setAddModal(false)}>×</button>
            </div>
            <div className="modal-bd">
              <form onSubmit={form.submit(addEntry)} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <div style={{ flex: 1 }}>
                    <label className="fl">{t("hist_detail_date")}</label>
                    <input type="date" className="fi" value={form.values.date} onChange={e => form.set("date", e.target.value)} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="fl">{t("hist_detail_car")}</label>
                    <input className="fi" value={form.values.car} onChange={e => form.set("car", e.target.value)} placeholder={t("hist_detail_car_ph") || "BMW 3 Series"} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <div style={{ flex: 1 }}>
                    <label className="fl">{t("hist_detail_workshop")}</label>
                    <input className="fi" value={form.values.workshop} onChange={e => form.set("workshop", e.target.value)} placeholder={t("hist_detail_workshop_ph") || "AutoPro"} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="fl">{t("hist_detail_cost")}</label>
                    <input className="fi" value={form.values.cost} onChange={e => form.set("cost", e.target.value)} placeholder={t("hist_detail_cost_ph") || "320"} />
                  </div>
                </div>
                <div>
                  <label className="fl">{t("hist_detail_type")}</label>
                  <input className="fi" value={form.values.type} onChange={e => form.set("type", e.target.value)} placeholder={t("hist_detail_type_ph") || "Oil Change"}/>
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <div style={{ flex: 1 }}>
                    <label className="fl">{t("hist_detail_mileage")}</label>
                    <input className="fi" value={form.values.mileage} onChange={e => form.set("mileage", e.target.value)} placeholder={t("hist_detail_mileage_ph") || "142300"} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="fl">{t("hist_detail_warranty")}</label>
                    <input className="fi" value={form.values.warranty} onChange={e => form.set("warranty", e.target.value)} placeholder={t("hist_detail_warranty_ph") || "12 months"}/>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <input id="docs" type="checkbox" checked={form.values.docs} onChange={e => form.set("docs", e.target.checked)} />
                  <label htmlFor="docs">{t("hist_detail_docs")}</label>
                </div>
                <div className="modal-ft">
                  <button className="btn btn-s" type="button" onClick={() => window.print()}>{t("hist_detail_pdf") || "Export PDF"}</button>
                  <button className="btn btn-g" type="button" onClick={() => setAddModal(false)}>{t("av_cancel")}</button>
                  <button className="btn btn-p" type="submit">{t("hist_add")}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
