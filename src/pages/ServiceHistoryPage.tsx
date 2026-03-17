// src/pages/ServiceHistoryPage.tsx — Historia serwisowa pojazdu
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.tsx";

const HISTORY = [
  { id: 1, date: "10.03.2025", car: "BMW 3 Series", workshop: "AutoPro Serwis", type: "Wymiana oleju + filtry", cost: 320, mileage: 142300, status: "done", docs: true, warranty: "6 mies." },
  { id: 2, date: "15.01.2025", car: "BMW 3 Series", workshop: "AutoPro Serwis", type: "Wymiana klocków hamulcowych — przód", cost: 680, mileage: 139800, status: "done", docs: true, warranty: "12 mies." },
  { id: 3, date: "22.11.2024", car: "VW Golf VII", workshop: "MotoMaster", type: "Diagnoza OBD + czyszczenie EGR", cost: 420, mileage: 197200, status: "done", docs: false, warranty: null },
  { id: 4, date: "05.09.2024", car: "BMW 3 Series", workshop: "TurboFix", type: "Serwis klimatyzacji + uzupelnienie czynnika", cost: 280, mileage: 136100, status: "done", docs: true, warranty: "24 mies." },
  { id: 5, date: "18.07.2024", car: "Toyota Corolla", workshop: "Toyota ASO", type: "Przeglad roczny + wymiana oleju", cost: 450, mileage: 41200, status: "done", docs: true, warranty: "ASO" },
  { id: 6, date: "12.04.2024", car: "VW Golf VII", workshop: "MotoMaster", type: "Wymiana rozrzadu + pompa wody", cost: 1850, mileage: 190000, status: "done", docs: true, warranty: "24 mies." },
];

export default function ServiceHistoryPage() {
  const toast = useToast();
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const [selEntry, setSelEntry] = useState(null);

  const cars = ["all", ...new Set(HISTORY.map(h => h.car))];
  const filtered = filter === "all" ? HISTORY : HISTORY.filter(h => h.car === filter);
  const totalCost = filtered.reduce((s, h) => s + h.cost, 0);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Historia serwisowa 📋</h1>
          <p className="pg-sub">Wszystkie naprawy i przeglady</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => toast(t("hist_add_soon"), "info")}>{t("hist_add")}</button>
      </div>

      {/* SUMMARY */}
      <div className="stats-grid" style={{ marginBottom: 16 }}>
        {[
          { icon: "🔧", label: "Wszystkich napraw", value: HISTORY.length },
          { icon: "💰", label: "Lacznie wydane", value: HISTORY.reduce((s, h) => s + h.cost, 0).toLocaleString() + " zl" },
          { icon: "📄", label: "Dokumenty", value: HISTORY.filter(h => h.docs).length },
          { icon: "🛡️", label: "Aktywne gwarancje", value: HISTORY.filter(h => h.warranty).length },
        ].map((s, i) => (
          <div key={i} className="sc">
            <div className="sc-top"><span className="sc-lbl">{s.label}</span><div className="sc-ic">{s.icon}</div></div>
            <div className="sc-val">{s.value}</div>
          </div>
        ))}
      </div>

      {/* FILTER */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {cars.map(car => (
          <button key={car} onClick={() => setFilter(car)}
            style={{ border: "1.5px solid " + (filter === car ? "var(--blue)" : "var(--border)"), background: filter === car ? "var(--blue-lt)" : "white", color: filter === car ? "var(--blue)" : "var(--muted)", borderRadius: 100, padding: "5px 14px", fontSize: ".78rem", fontWeight: 600, cursor: "pointer", fontFamily: "var(--fb)", transition: "all .2s" }}>
            {car === "all" ? "Wszystkie" : car}
          </button>
        ))}
        {filter !== "all" && (
          <span style={{ fontSize: ".78rem", color: "var(--muted)", alignSelf: "center", marginLeft: 4 }}>
            Lacznie: <strong style={{ color: "var(--blue)" }}>{totalCost.toLocaleString()} zl</strong>
          </span>
        )}
      </div>

      {/* TIMELINE */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((entry, i) => (
          <div key={entry.id} style={{ display: "flex", gap: 12 }}>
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
                    {entry.docs && <span style={{ background: "var(--ok-bg)", color: "var(--ok)", fontSize: ".64rem", fontWeight: 600, padding: "1px 7px", borderRadius: 100 }}>📄 Dok.</span>}
                    {entry.warranty && <span style={{ background: "#EDE9FE", color: "#7C3AED", fontSize: ".64rem", fontWeight: 600, padding: "1px 7px", borderRadius: 100 }}>🛡️ {entry.warranty}</span>}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: ".88rem", marginBottom: 2 }}>{entry.type}</div>
                  <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>{entry.workshop} · {entry.mileage.toLocaleString()} km</div>
                </div>
                <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--blue)", flexShrink: 0 }}>{entry.cost} zl</div>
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
              <span className="modal-ttl">Szczegoly naprawy</span>
              <button className="modal-x" onClick={() => setSelEntry(null)}>×</button>
            </div>
            <div className="modal-bd">
              {[["Data", selEntry.date], ["Pojazd", selEntry.car], ["Warsztat", selEntry.workshop], ["Usluga", selEntry.type], ["Koszt", selEntry.cost + " zl"], ["Przebieg", selEntry.mileage.toLocaleString() + " km"], ["Gwarancja", selEntry.warranty || "brak"], ["Dokumenty", selEntry.docs ? "Tak — w archiwum" : "Brak"]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{k}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setSelEntry(null)}>Zamknij</button>
              {selEntry.docs && <button className="btn btn-s" onClick={() => toast(t("hist_doc_msg"), "info")}>{t("hist_doc")}</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
