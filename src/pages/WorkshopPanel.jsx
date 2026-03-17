// src/pages/WorkshopPanel.jsx — Panel Mechanika / Warsztatu
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.jsx";

const ORDERS = [
  { id: "ZL-2024-001", client: "Jan Kowalski", car: "BMW 3 Series 2019", plate: "KR 12345", status: "inprogress", desc: "Wymiana klocków hamulcowych + tarcze przód", eta: "Dzis 15:00", price: 890, priority: "high" },
  { id: "ZL-2024-002", client: "Anna Nowak", car: "VW Golf VII 2017", plate: "WA 98765", status: "waiting", desc: "Diagnoza OBD — blad P0401 EGR", eta: "Jutro 10:00", price: 150, priority: "medium" },
  { id: "ZL-2024-003", client: "Piotr Wisniewski", car: "Toyota Corolla 2021", plate: "GD 55432", status: "done", desc: "Wymiana oleju + filtr + przeglad roczny", eta: "Wczoraj", price: 320, priority: "low" },
  { id: "ZL-2024-004", client: "Maria Witek", car: "Audi A4 2018", plate: "PO 11223", status: "waiting", desc: "Wymiana rozrzadu", eta: "Pojutrze 9:00", price: 2200, priority: "high" },
  { id: "ZL-2024-005", client: "Tomasz Lis", car: "Ford Focus 2016", plate: "KA 44556", status: "inprogress", desc: "Geometria kol + wymiana amortyzatorow", eta: "Dzis 17:30", price: 1100, priority: "medium" },
];

const CLIENTS = [
  { name: "Jan Kowalski", phone: "+48 600 111 222", cars: 2, visits: 8, lastVisit: "12.03.2025", value: "4 200 zl" },
  { name: "Anna Nowak", phone: "+48 601 333 444", cars: 1, visits: 3, lastVisit: "05.03.2025", value: "890 zl" },
  { name: "Piotr Wisniewski", phone: "+48 602 555 666", cars: 3, visits: 12, lastVisit: "10.03.2025", value: "7 650 zl" },
  { name: "Maria Witek", phone: "+48 603 777 888", cars: 1, visits: 1, lastVisit: "dzisiaj", value: "2 200 zl" },
];

const STATUS = {
  waiting:    { label: "Oczekuje",     bg: "#FEF9C3", color: "#CA8A04" },
  inprogress: { label: "W realizacji", bg: "#E8F1FB", color: "#1A6FD4" },
  done:       { label: "Gotowe",       bg: "#DCFCE7", color: "#16A34A" },
};
const PRI = {
  high:   { label: "Pilne",  bg: "#FEE2E2", color: "#DC2626" },
  medium: { label: "Sredni", bg: "#FEF9C3", color: "#CA8A04" },
  low:    { label: "Niski",  bg: "#DCFCE7", color: "#16A34A" },
};

export default function WorkshopPanel() {
  const toast = useToast();
  const { t } = useLang();
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState(ORDERS);
  const [selOrder, setSelOrder] = useState(null);
  const [photoModal, setPhotoModal] = useState(null);

  const updateStatus = (id, status) => {
    setOrders(o => o.map(x => x.id === id ? { ...x, status } : x));
    toast("Status zlecenia zaktualizowany", "success");
    setSelOrder(null);
  };

  const sendPhoto = (order) => {
    setPhotoModal(order);
  };

  const stats = [
    { icon: "📋", label: "Zlecenia", value: orders.length, sub: "aktywne" },
    { icon: "⚙️", label: "W realizacji", value: orders.filter(o => o.status === "inprogress").length, sub: "pojazdy" },
    { icon: "✅", label: "Gotowe dzis", value: orders.filter(o => o.status === "done").length, sub: "zlecenia" },
    { icon: "💰", label: "Przychod", value: orders.filter(o => o.status === "done").reduce((s, o) => s + o.price, 0) + " zl", sub: "dzisiaj" },
  ];

  const TABS = [
    ["orders", "📋", "Zlecenia"],
    ["clients", "👥", "Klienci"],
    ["calendar", "📅", "Terminarz"],
    ["reports", "📊", "Raporty"],
  ];

  return (
    <div className="inner">
      {/* HEADER */}
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Panel Warsztatu 🔧</h1>
          <p className="pg-sub">Zarzadzaj zleceniami, klientami i harmonogramem</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => toast("Nowe zlecenie — formularz wkrotce", "info")}>
          + Nowe zlecenie
        </button>
      </div>

      {/* STATS */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} className="sc">
            <div className="sc-top">
              <span className="sc-lbl">{s.label}</span>
              <div className="sc-ic">{s.icon}</div>
            </div>
            <div className="sc-val">{s.value}</div>
            <div className="sc-chg">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display: "flex", gap: 4, marginBottom: 16, background: "var(--bg2)", padding: 4, borderRadius: 12, width: "fit-content" }}>
        {TABS.map(([id, ic, lb]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ background: tab === id ? "white" : "transparent", border: "none", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontWeight: 600, fontSize: ".82rem", color: tab === id ? "var(--blue)" : "var(--muted)", fontFamily: "var(--fb)", boxShadow: tab === id ? "var(--sh-sm)" : "none", transition: "all .2s", display: "flex", alignItems: "center", gap: 5 }}>
            {ic} {lb}
          </button>
        ))}
      </div>

      {/* ── TAB: ZLECENIA ── */}
      {tab === "orders" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {orders.map(order => (
            <div key={order.id} className="card" style={{ cursor: "pointer" }} onClick={() => setSelOrder(order)}>
              <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: ".88rem" }}>{order.id}</span>
                    <span style={{ background: STATUS[order.status].bg, color: STATUS[order.status].color, fontSize: ".64rem", fontWeight: 700, padding: "2px 8px", borderRadius: 100 }}>
                      {STATUS[order.status].label}
                    </span>
                    <span style={{ background: PRI[order.priority].bg, color: PRI[order.priority].color, fontSize: ".64rem", fontWeight: 700, padding: "2px 8px", borderRadius: 100 }}>
                      {PRI[order.priority].label}
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: ".9rem", marginBottom: 2 }}>{order.client}</div>
                  <div style={{ fontSize: ".78rem", color: "var(--muted)" }}>{order.car} · {order.plate}</div>
                  <div style={{ fontSize: ".78rem", color: "var(--mid)", marginTop: 4 }}>{order.desc}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--blue)" }}>{order.price} zl</div>
                  <div style={{ fontSize: ".72rem", color: "var(--muted)", marginTop: 2 }}>ETA: {order.eta}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 8, justifyContent: "flex-end" }}>
                    <button className="btn btn-s btn-sm" onClick={e => { e.stopPropagation(); sendPhoto(order); }}>📷 Foto</button>
                    {order.status !== "done" && (
                      <button className="btn btn-p btn-sm" onClick={e => { e.stopPropagation(); updateStatus(order.id, order.status === "waiting" ? "inprogress" : "done"); }}>
                        {order.status === "waiting" ? "Rozpocznij" : "Gotowe ✓"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── TAB: KLIENCI ── */}
      {tab === "clients" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {CLIENTS.map(c => (
            <div key={c.name} className="card">
              <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,var(--blue),var(--blue-dp))", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: ".9rem", flexShrink: 0 }}>
                  {c.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: ".9rem", marginBottom: 2 }}>{c.name}</div>
                  <div style={{ fontSize: ".78rem", color: "var(--muted)" }}>{c.phone}</div>
                  <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                    <span style={{ fontSize: ".72rem", color: "var(--mid)" }}>🚗 {c.cars} pojazdy</span>
                    <span style={{ fontSize: ".72rem", color: "var(--mid)" }}>🔧 {c.visits} wizyt</span>
                    <span style={{ fontSize: ".72rem", color: "var(--mid)" }}>📅 {c.lastVisit}</span>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 800, color: "var(--ok)", fontSize: ".95rem" }}>{c.value}</div>
                  <div style={{ fontSize: ".68rem", color: "var(--muted)", marginTop: 2 }}>wartosc klienta</div>
                  <button className="btn btn-g btn-sm" style={{ marginTop: 6 }} onClick={() => toast("Otwieranie historii " + c.name, "info")}>Historia →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── TAB: TERMINARZ ── */}
      {tab === "calendar" && (
        <div className="card">
          <div className="card-hd"><span className="card-ttl">Harmonogram — Marzec 2025</span></div>
          <div className="card-bd">
            {[
              { time: "08:00", client: "Jan Kowalski", car: "BMW 3", type: "Hamulce", dur: "3h" },
              { time: "11:00", client: "Anna Nowak", car: "VW Golf", type: "Diagnoza OBD", dur: "1h" },
              { time: "13:00", client: "—", car: "—", type: "Przerwa", dur: "1h" },
              { time: "14:00", client: "Tomasz Lis", car: "Ford Focus", type: "Amortyzatory", dur: "4h" },
            ].map((slot, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none", alignItems: "center" }}>
                <div style={{ width: 55, fontFamily: "var(--fd)", fontWeight: 700, fontSize: ".85rem", color: "var(--blue)", flexShrink: 0 }}>{slot.time}</div>
                <div style={{ width: 4, background: slot.type === "Przerwa" ? "var(--border)" : "var(--blue)", borderRadius: 2, alignSelf: "stretch", flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: ".85rem" }}>{slot.type}</div>
                  <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>{slot.client} · {slot.car}</div>
                </div>
                <div style={{ fontSize: ".72rem", color: "var(--muted)", flexShrink: 0 }}>{slot.dur}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB: RAPORTY ── */}
      {tab === "reports" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
          {[
            { icon: "💰", title: "Przychod miesiac", value: "18 450 zl", change: "+12% vs luty", color: "var(--ok)" },
            { icon: "🔧", title: "Zlecenia miesiac", value: "47", change: "+5 vs luty", color: "var(--blue)" },
            { icon: "⭐", title: "Ocena klientow", value: "4.8/5", change: "156 opinii", color: "var(--warn)" },
            { icon: "⏱️", title: "Sr. czas realizacji", value: "2.4h", change: "-18min vs luty", color: "var(--blue-dk)" },
            { icon: "👥", title: "Nowi klienci", value: "12", change: "w tym miesiacu", color: "var(--ok)" },
            { icon: "📦", title: "Czesci — koszt", value: "6 320 zl", change: "margines 38%", color: "var(--mid)" },
          ].map((r, i) => (
            <div key={i} className="card">
              <div style={{ padding: "16px 18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div style={{ fontSize: "1.4rem" }}>{r.icon}</div>
                  <span style={{ fontSize: ".68rem", fontWeight: 600, color: r.color, background: r.color + "18", padding: "2px 8px", borderRadius: 100 }}>{r.change}</span>
                </div>
                <div style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.5rem", color: r.color }}>{r.value}</div>
                <div style={{ fontSize: ".78rem", color: "var(--muted)", marginTop: 3 }}>{r.title}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── MODAL: SZCZEGOLY ZLECENIA ── */}
      {selOrder && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setSelOrder(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">{selOrder.id} — Szczegoly</span>
              <button className="modal-x" onClick={() => setSelOrder(null)}>×</button>
            </div>
            <div className="modal-bd">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                {[["Klient", selOrder.client], ["Pojazd", selOrder.car], ["Tablica", selOrder.plate], ["Cena", selOrder.price + " zl"], ["ETA", selOrder.eta], ["Status", STATUS[selOrder.status].label]].map(([k, v]) => (
                  <div key={k} style={{ background: "var(--bg)", borderRadius: 8, padding: "10px 12px" }}>
                    <div style={{ fontSize: ".66rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontWeight: 700, fontSize: ".88rem" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "var(--bg)", borderRadius: 8, padding: "12px 14px", marginBottom: 16 }}>
                <div style={{ fontSize: ".72rem", color: "var(--muted)", marginBottom: 4 }}>OPIS PRACY</div>
                <div style={{ fontSize: ".88rem", lineHeight: 1.6 }}>{selOrder.desc}</div>
              </div>
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setSelOrder(null)}>Zamknij</button>
              <button className="btn btn-s" onClick={() => { sendPhoto(selOrder); setSelOrder(null); }}>📷 Wyslij foto</button>
              {selOrder.status !== "done" && (
                <button className="btn btn-p" onClick={() => updateStatus(selOrder.id, selOrder.status === "waiting" ? "inprogress" : "done")}>
                  {selOrder.status === "waiting" ? "Rozpocznij" : "Oznacz jako gotowe"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL: PHOTO APPROVAL ── */}
      {photoModal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && setPhotoModal(null)}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-hd">
              <span className="modal-ttl">📷 Photo-Approval — {photoModal.client}</span>
              <button className="modal-x" onClick={() => setPhotoModal(null)}>×</button>
            </div>
            <div className="modal-bd">
              <p style={{ fontSize: ".85rem", color: "var(--muted)", marginBottom: 14 }}>
                Wyslij zdjecia do akceptacji klienta przed wykonaniem pracy.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                {["Lewy przod", "Prawy przod", "Tyl", "Wnekowy"].map(label => (
                  <div key={label} style={{ background: "var(--bg2)", borderRadius: 10, height: 80, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "2px dashed var(--border)", cursor: "pointer", gap: 4 }}
                    onClick={() => toast("Dodawanie zdjecia: " + label, "info")}>
                    <span style={{ fontSize: "1.5rem" }}>📷</span>
                    <span style={{ fontSize: ".72rem", color: "var(--muted)" }}>{label}</span>
                  </div>
                ))}
              </div>
              <div className="fg" style={{ marginBottom: 12 }}>
                <label className="fl">Komentarz do klienta</label>
                <textarea className="fi" rows={3} placeholder="np. Znaleziono dodatkowe uszkodzenie tarczy hamulcowej — potrzebna wymiana..." />
              </div>
            </div>
            <div className="modal-ft">
              <button className="btn btn-g" onClick={() => setPhotoModal(null)}>Anuluj</button>
              <button className="btn btn-p" onClick={() => { toast("Wyslano do klienta: " + photoModal.client, "success"); setPhotoModal(null); }}>
                Wyslij do klienta →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
