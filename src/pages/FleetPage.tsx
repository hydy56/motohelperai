// src/pages/FleetPage.tsx — Panel Floty Ciezarowek TIR
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.tsx";

const TRUCKS = [
  { id: 1, plate: "PO TIR 001", driver: "Marek Kowalski", model: "Volvo FH 2021", route: "Warszawa → Berlin", status: "driving", lat: 52.1, lng: 16.9, km: 287450, fuel: 72, speed: 84, cargo: "Elektronika — 24t", eta: "3h 20min", alerts: [] },
  { id: 2, plate: "WA TIR 002", driver: "Piotr Nowak", model: "Scania R500 2020", route: "Lodz → Paryż", status: "rest", lat: 51.7, lng: 19.4, km: 412800, fuel: 45, speed: 0, cargo: "Odzież — 18t", eta: "Przerwa obowiazk.", alerts: ["Tachograf: przerwa 45min"] },
  { id: 3, plate: "KR TIR 003", driver: "Tomasz Witek", model: "MAN TGX 2022", route: "Krakow → Wiedeń", status: "loading", lat: 50.0, lng: 19.9, km: 198200, fuel: 91, speed: 0, cargo: "Zaladunek w toku", eta: "Wyjazd za 1h", alerts: [] },
  { id: 4, plate: "GD TIR 004", driver: "Andrzej Lis", model: "Mercedes Actros 2019", route: "Gdansk → Amsterdam", status: "driving", lat: 53.4, lng: 14.5, km: 534100, fuel: 31, speed: 91, cargo: "Mrozonki ADR — 20t", eta: "6h 45min", alerts: ["Paliwo ponizej 35%", "ADR: klasa 9"] },
  { id: 5, plate: "WR TIR 005", driver: "—", model: "DAF XG 2023", route: "Baza — Wroclaw", status: "service", lat: 51.1, lng: 17.0, km: 89400, fuel: 88, speed: 0, cargo: "Brak trasy", eta: "Serwis 2 dni", alerts: ["Planowy przeglad"] },
];

const STATUS_MAP = {
  driving: { label: "W trasie",  bg: "#E8F1FB", color: "#1A6FD4", dot: "#1A6FD4" },
  rest:    { label: "Przerwa",   bg: "#FEF9C3", color: "#CA8A04", dot: "#CA8A04" },
  loading: { label: "Zaladynek", bg: "#EDE9FE", color: "#7C3AED", dot: "#7C3AED" },
  service: { label: "Serwis",    bg: "#FEE2E2", color: "#DC2626", dot: "#DC2626" },
};

export default function FleetPage() {
  const toast = useToast();
  const { t } = useLang();
  const [selTruck, setSelTruck] = useState(null);
  const [tab, setTab] = useState("fleet");

  const stats = [
    { icon: "🚛", label: "Pojazdy w flocie", value: TRUCKS.length },
    { icon: "🛣️", label: "Aktywne trasy", value: TRUCKS.filter(t => t.status === "driving").length },
    { icon: "⚠️", label: "Alerty", value: TRUCKS.flatMap(t => t.alerts).length },
    { icon: "⛽", label: "Sr. paliwo", value: Math.round(TRUCKS.reduce((s, t) => s + t.fuel, 0) / TRUCKS.length) + "%" },
  ];

  const TABS = [
    ["fleet", "🚛", "Flota"],
    ["routes", "🗺️", "Trasy"],
    ["tachograph", "⏱️", "Tachograf"],
    ["costs", "💰", "Koszty"],
    ["alerts", "🚨", "Alerty"],
  ];

  return (
    <div className="inner">
      {/* HEADER */}
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Flota TIR 🚛</h1>
          <p className="pg-sub">Zarzadzanie pojazdami ciezarowymi i kierowcami</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => toast("Dodawanie pojazdu — formularz wkrotce", "info")}>
          + Dodaj pojazd
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} className="sc">
            <div className="sc-top"><span className="sc-lbl">{s.label}</span><div className="sc-ic">{s.icon}</div></div>
            <div className="sc-val">{s.value}</div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16, background: "var(--bg2)", padding: 4, borderRadius: 12, width: "fit-content", flexWrap: "wrap" }}>
        {TABS.map(([id, ic, lb]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ background: tab === id ? "white" : "transparent", border: "none", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontWeight: 600, fontSize: ".82rem", color: tab === id ? "var(--blue)" : "var(--muted)", fontFamily: "var(--fb)", boxShadow: tab === id ? "var(--sh-sm)" : "none", transition: "all .2s", display: "flex", alignItems: "center", gap: 5 }}>
            {ic} {lb}
          </button>
        ))}
      </div>

      {/* ── FLOTA ── */}
      {tab === "fleet" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {TRUCKS.map(truck => {
            const s = STATUS_MAP[truck.status];
            return (
              <div key={truck.id} className="card" style={{ cursor: "pointer" }} onClick={() => setSelTruck(truck)}>
                <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  {/* STATUS DOT + INFO */}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
                      <span style={{ fontWeight: 700, fontSize: ".9rem" }}>{truck.plate}</span>
                      <span style={{ background: s.bg, color: s.color, fontSize: ".64rem", fontWeight: 700, padding: "2px 8px", borderRadius: 100 }}>{s.label}</span>
                      {truck.alerts.length > 0 && <span style={{ background: "#FEE2E2", color: "#DC2626", fontSize: ".64rem", fontWeight: 700, padding: "2px 8px", borderRadius: 100 }}>⚠ {truck.alerts.length}</span>}
                    </div>
                    <div style={{ fontSize: ".85rem", fontWeight: 600, marginBottom: 2 }}>{truck.driver}</div>
                    <div style={{ fontSize: ".78rem", color: "var(--muted)" }}>{truck.model}</div>
                    <div style={{ fontSize: ".78rem", color: "var(--mid)", marginTop: 4, display: "flex", gap: 10 }}>
                      <span>🛣️ {truck.route}</span>
                    </div>
                  </div>

                  {/* VITALS */}
                  <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: 800, fontSize: ".95rem", color: truck.fuel < 35 ? "#DC2626" : "var(--text)" }}>{truck.fuel}%</div>
                      <div style={{ fontSize: ".62rem", color: "var(--muted)" }}>paliwo</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: 800, fontSize: ".95rem" }}>{truck.speed > 0 ? truck.speed + " km/h" : "—"}</div>
                      <div style={{ fontSize: ".62rem", color: "var(--muted)" }}>predkosc</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: 800, fontSize: ".95rem", color: "var(--blue)" }}>{truck.eta}</div>
                      <div style={{ fontSize: ".62rem", color: "var(--muted)" }}>ETA</div>
                    </div>
                  </div>

                  <button className="btn btn-s btn-sm" onClick={e => { e.stopPropagation(); setSelTruck(truck); }}>Szczegoly →</button>
                </div>

                {/* FUEL BAR */}
                <div style={{ height: 3, background: "var(--border)" }}>
                  <div style={{ height: "100%", width: truck.fuel + "%", background: truck.fuel < 35 ? "#DC2626" : truck.fuel < 60 ? "#CA8A04" : "#16A34A", borderRadius: 2, transition: "width .3s" }} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── TRASY ── */}
      {tab === "routes" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Aktywne trasy GPS</span></div>
            <div className="card-bd">
              <div style={{ background: "linear-gradient(135deg,#0D1B2E,#1A3E7C)", borderRadius: 12, height: 200, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <div style={{ textAlign: "center", color: "white" }}>
                  <div style={{ fontSize: "2rem", marginBottom: 8 }}>🗺️</div>
                  <div style={{ fontWeight: 600, fontSize: ".9rem" }}>Mapa GPS</div>
                  <div style={{ fontSize: ".75rem", color: "rgba(255,255,255,.5)", marginTop: 4 }}>Integracja Google Maps — wymaga klucza API</div>
                </div>
              </div>
              {TRUCKS.filter(t => t.status === "driving").map(t => (
                <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: ".85rem" }}>{t.plate} — {t.driver}</div>
                    <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>{t.route}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 700, color: "var(--blue)", fontSize: ".85rem" }}>{t.speed} km/h</div>
                    <div style={{ fontSize: ".72rem", color: "var(--muted)" }}>ETA: {t.eta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TACHOGRAF ── */}
      {tab === "tachograph" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {TRUCKS.map(t => (
            <div key={t.id} className="card">
              <div style={{ padding: "14px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: ".9rem" }}>{t.driver !== "—" ? t.driver : "Brak kierowcy"}</div>
                    <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>{t.plate} · {t.model}</div>
                  </div>
                  <span style={{ background: STATUS_MAP[t.status].bg, color: STATUS_MAP[t.status].color, fontSize: ".72rem", fontWeight: 700, padding: "4px 10px", borderRadius: 100, alignSelf: "flex-start" }}>
                    {STATUS_MAP[t.status].label}
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
                  {[
                    ["Jazda dzis", t.status === "driving" ? "6h 20min" : "—", t.status === "driving" ? "#1A6FD4" : "var(--muted)"],
                    ["Przerwa", t.status === "rest" ? "45min" : "0min", t.status === "rest" ? "#CA8A04" : "var(--muted)"],
                    ["Pozostalo", "2h 10min", "#16A34A"],
                    ["Tyg. suma", "38h 45min", "#0F4FA0"],
                  ].map(([lb, val, col]) => (
                    <div key={lb} style={{ background: "var(--bg)", borderRadius: 8, padding: "8px 10px", textAlign: "center" }}>
                      <div style={{ fontWeight: 700, fontSize: ".88rem", color: col }}>{val}</div>
                      <div style={{ fontSize: ".62rem", color: "var(--muted)", marginTop: 2 }}>{lb}</div>
                    </div>
                  ))}
                </div>
                {t.alerts.filter(a => a.includes("Tachograf") || a.includes("przerwa")).map(a => (
                  <div key={a} style={{ marginTop: 8, padding: "7px 10px", background: "#FEF9C3", borderRadius: 8, fontSize: ".78rem", color: "#CA8A04", fontWeight: 600 }}>
                    ⚠️ {a}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── KOSZTY ── */}
      {tab === "costs" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 14 }}>
          {[
            { icon: "⛽", title: "Paliwo — marzec", value: "12 840 zl", sub: "avg 2.57 zl/km", color: "var(--err)" },
            { icon: "🛣️", title: "Winiety miesiac", value: "3 200 zl", sub: "PL+DE+AT+CZ", color: "var(--warn)" },
            { icon: "🔧", title: "Serwis floty", value: "5 600 zl", sub: "2 pojazdy w serwisie", color: "var(--blue)" },
            { icon: "🏨", title: "Noclegi kierowcow", value: "2 100 zl", sub: "14 noclegow", color: "var(--mid)" },
            { icon: "📦", title: "Ubezpieczenie OC/AC", value: "4 800 zl", sub: "5 pojazdow rocznie", color: "var(--blue-dk)" },
            { icon: "💰", title: "Lacznie miesiac", value: "28 540 zl", sub: "budzet: 30 000 zl", color: "var(--ok)" },
          ].map((r, i) => (
            <div key={i} className="card">
              <div style={{ padding: "16px 18px" }}>
                <div style={{ fontSize: "1.4rem", marginBottom: 8 }}>{r.icon}</div>
                <div style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.4rem", color: r.color }}>{r.value}</div>
                <div style={{ fontSize: ".88rem", fontWeight: 600, marginTop: 4 }}>{r.title}</div>
                <div style={{ fontSize: ".75rem", color: "var(--muted)", marginTop: 2 }}>{r.sub}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── ALERTY ── */}
      {tab === "alerts" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {TRUCKS.flatMap(t => t.alerts.map(a => ({ truck: t.plate, driver: t.driver, alert: a }))).concat([
            { truck: "WA TIR 002", driver: "Piotr Nowak", alert: "Badanie lekarskie wygas za 14 dni" },
            { truck: "KR TIR 003", driver: "Tomasz Witek", alert: "OC wygasa za 30 dni" },
            { truck: "PO TIR 001", driver: "Marek Kowalski", alert: "Wymiana opon — przebieg 50 000 km" },
          ]).map((item, i) => (
            <div key={i} className="card">
              <div style={{ padding: "12px 18px", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: "#FEE2E2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>⚠️</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: ".85rem" }}>{item.alert}</div>
                  <div style={{ fontSize: ".75rem", color: "var(--muted)", marginTop: 2 }}>{item.truck} · {item.driver}</div>
                </div>
                <button className="btn btn-s btn-sm" onClick={() => toast("Alert rozwiazany: " + item.alert, "success")}>Rozwiaz</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── MODAL: SZCZEGOŁY POJAZDU ── */}
      {selTruck && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setSelTruck(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">{selTruck.plate} — {selTruck.model}</span>
              <button className="modal-x" onClick={() => setSelTruck(null)}>×</button>
            </div>
            <div className="modal-bd">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
                {[["Kierowca", selTruck.driver], ["Trasa", selTruck.route], ["Ladyunek", selTruck.cargo], ["Predkosc", selTruck.speed > 0 ? selTruck.speed + " km/h" : "Stoi"], ["Paliwo", selTruck.fuel + "%"], ["ETA", selTruck.eta], ["Przebieg", selTruck.km.toLocaleString() + " km"], ["Status", STATUS_MAP[selTruck.status].label]].map(([k, v]) => (
                  <div key={k} style={{ background: "var(--bg)", borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: ".66rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontWeight: 700, fontSize: ".88rem" }}>{v}</div>
                  </div>
                ))}
              </div>
              {selTruck.alerts.length > 0 && (
                <div>
                  <div style={{ fontWeight: 600, fontSize: ".82rem", marginBottom: 8 }}>Alerty:</div>
                  {selTruck.alerts.map(a => (
                    <div key={a} style={{ padding: "8px 12px", background: "#FEE2E2", borderRadius: 8, marginBottom: 6, fontSize: ".82rem", color: "#DC2626", fontWeight: 600 }}>
                      ⚠️ {a}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setSelTruck(null)}>Zamknij</button>
              <button className="btn btn-s" onClick={() => toast("Kontakt z kierowca: " + selTruck.driver, "info")}>📞 Kontakt</button>
              <button className="btn btn-p" onClick={() => toast("Nowa dyspozycja dla: " + selTruck.plate, "info")}>Dyspozycja →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
