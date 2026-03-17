// src/pages/BookingPage.jsx — Rezerwacja serwisu
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.jsx";

const WORKSHOPS = [
  { id: 1, name: "AutoPro Serwis", address: "ul. Krakowska 42, Krakow", dist: "2.1 km", rating: 4.9, reviews: 234, available: "Dzis 14:00", price: "od 80 zl/h", tags: ["OBD", "Hamulce", "Klimatyzacja"] },
  { id: 2, name: "MotoMaster", address: "ul. Warszawska 18, Krakow", dist: "3.8 km", rating: 4.7, reviews: 187, available: "Jutro 9:00", price: "od 70 zl/h", tags: ["Silnik", "Skrzynia", "Elektryk"] },
  { id: 3, name: "TurboFix", address: "al. Jana Pawla 90, Krakow", dist: "5.2 km", rating: 4.8, reviews: 312, available: "Dzis 16:30", price: "od 90 zl/h", tags: ["Turbo", "Wtryski", "Diagnostyka"] },
];

const SERVICES = [
  { id: "oil", icon: "🛢️", name: "Wymiana oleju", price: "150–220 zl", time: "45 min" },
  { id: "brakes", icon: "🔴", name: "Klocki + tarcze", price: "400–900 zl", time: "2–3h" },
  { id: "ac", icon: "❄️", name: "Serwis klimatyzacji", price: "200–350 zl", time: "1.5h" },
  { id: "diag", icon: "💻", name: "Diagnostyka OBD", price: "80–150 zl", time: "30 min" },
  { id: "tires", icon: "⚙️", name: "Wymiana opon", price: "100–160 zl", time: "45 min" },
  { id: "review", icon: "📋", name: "Przeglad roczny", price: "250–400 zl", time: "2h" },
];

export default function BookingPage() {
  const toast = useToast();
  const { t } = useLang();
  const [step, setStep] = useState(1); // 1=serwis, 2=warsztat, 3=termin, 4=potwierdzenie
  const [selected, setSelected] = useState({ service: null, workshop: null, date: null, time: null });

  const times = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];
  const dates = ["Dzis — 11.03", "Jutro — 12.03", "Sr — 13.03", "Czw — 14.03", "Pt — 15.03"];

  const confirm = () => {
    toast("Rezerwacja potwierdzona! SMS wyslany.", "success");
    setStep(1);
    setSelected({ service: null, workshop: null, date: null, time: null });
  };

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("book_title")}</h1>
          <p className="pg-sub">{t("book_sub")}</p>
        </div>
      </div>

      {/* STEPPER */}
      <div style={{ display: "flex", gap: 0, marginBottom: 24, background: "var(--bg2)", borderRadius: 12, padding: 4 }}>
        {[["1", "Usluga"], ["2", "Warsztat"], ["3", "Termin"], ["4", "Potwierdzenie"]].map(([n, lb], i) => {
          const s = parseInt(n);
          const done = step > s;
          const active = step === s;
          return (
            <div key={n} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px 4px", borderRadius: 8, background: active ? "white" : "transparent", boxShadow: active ? "var(--sh-sm)" : "none", cursor: done ? "pointer" : "default", transition: "all .2s" }}
              onClick={() => done && setStep(s)}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: done ? "var(--ok)" : active ? "var(--blue)" : "var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".65rem", fontWeight: 700, color: done || active ? "white" : "var(--muted)", flexShrink: 0 }}>
                {done ? "✓" : n}
              </div>
              <span style={{ fontSize: ".72rem", fontWeight: 600, color: active ? "var(--blue)" : done ? "var(--ok)" : "var(--muted)", display: window.innerWidth < 400 ? "none" : "inline" }}>{lb}</span>
            </div>
          );
        })}
      </div>

      {/* STEP 1 — WYBOR USLUGI */}
      {step === 1 && (
        <div>
          <h2 style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.1rem", marginBottom: 14 }}>Wybierz usluge</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 10 }}>
            {SERVICES.map(svc => {
              const active = selected.service?.id === svc.id;
              return (
                <div key={svc.id} onClick={() => setSelected(s => ({ ...s, service: svc }))}
                  style={{ border: "2px solid " + (active ? "var(--blue)" : "var(--border)"), borderRadius: 14, padding: "16px 14px", cursor: "pointer", background: active ? "var(--blue-lt)" : "white", transition: "all .2s" }}
                  onMouseEnter={e => !active && (e.currentTarget.style.borderColor = "var(--blue-md)")}
                  onMouseLeave={e => !active && (e.currentTarget.style.borderColor = "var(--border)")}>
                  <div style={{ fontSize: "1.6rem", marginBottom: 8 }}>{svc.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: ".9rem", marginBottom: 4 }}>{svc.name}</div>
                  <div style={{ fontSize: ".75rem", color: "var(--blue)", fontWeight: 600, marginBottom: 2 }}>{svc.price}</div>
                  <div style={{ fontSize: ".72rem", color: "var(--muted)" }}>⏱ {svc.time}</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
            <button className="btn btn-p" disabled={!selected.service} onClick={() => setStep(2)}>
              Dalej: Wybor warsztatu →
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 — WYBOR WARSZTATU */}
      {step === 2 && (
        <div>
          <h2 style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.1rem", marginBottom: 4 }}>
            {selected.service?.icon} {selected.service?.name} — wybierz warsztat
          </h2>
          <p style={{ fontSize: ".82rem", color: "var(--muted)", marginBottom: 14 }}>Posortowane wedlug odleglosci</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {WORKSHOPS.map(ws => {
              const active = selected.workshop?.id === ws.id;
              return (
                <div key={ws.id} onClick={() => setSelected(s => ({ ...s, workshop: ws }))}
                  style={{ border: "2px solid " + (active ? "var(--blue)" : "var(--border)"), borderRadius: 14, padding: "14px 18px", cursor: "pointer", background: active ? "var(--blue-lt)" : "white", transition: "all .2s" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: ".95rem", marginBottom: 2 }}>{ws.name}</div>
                      <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>📍 {ws.address} · {ws.dist}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, color: "var(--warn)", fontSize: ".9rem" }}>★ {ws.rating}</div>
                      <div style={{ fontSize: ".68rem", color: "var(--muted)" }}>{ws.reviews} opinii</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {ws.tags.map(tag => <span key={tag} style={{ background: "var(--blue-lt)", color: "var(--blue)", fontSize: ".64rem", fontWeight: 600, padding: "2px 7px", borderRadius: 100 }}>{tag}</span>)}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: ".78rem", color: "var(--ok)", fontWeight: 700 }}>✓ {ws.available}</div>
                      <div style={{ fontSize: ".68rem", color: "var(--muted)" }}>{ws.price}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="btn btn-g" onClick={() => setStep(1)}>← Wstecz</button>
            <button className="btn btn-p" disabled={!selected.workshop} onClick={() => setStep(3)}>Dalej: Wybierz termin →</button>
          </div>
        </div>
      )}

      {/* STEP 3 — TERMIN */}
      {step === 3 && (
        <div>
          <h2 style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.1rem", marginBottom: 4 }}>
            {selected.workshop?.name} — wybierz termin
          </h2>
          <p style={{ fontSize: ".82rem", color: "var(--muted)", marginBottom: 14 }}>{selected.service?.name} · {selected.service?.time}</p>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 600, fontSize: ".85rem", marginBottom: 8 }}>Data</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {dates.map(d => (
                <button key={d} onClick={() => setSelected(s => ({ ...s, date: d }))}
                  style={{ border: "2px solid " + (selected.date === d ? "var(--blue)" : "var(--border)"), borderRadius: 10, padding: "8px 14px", cursor: "pointer", background: selected.date === d ? "var(--blue-lt)" : "white", fontFamily: "var(--fb)", fontSize: ".82rem", fontWeight: 600, color: selected.date === d ? "var(--blue)" : "var(--text)", transition: "all .2s" }}>
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, fontSize: ".85rem", marginBottom: 8 }}>Godzina</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
              {times.map(t => (
                <button key={t} onClick={() => setSelected(s => ({ ...s, time: t }))}
                  style={{ border: "2px solid " + (selected.time === t ? "var(--blue)" : "var(--border)"), borderRadius: 10, padding: "10px 0", cursor: "pointer", background: selected.time === t ? "var(--blue)" : "white", fontFamily: "var(--fb)", fontSize: ".9rem", fontWeight: 700, color: selected.time === t ? "white" : "var(--text)", transition: "all .2s" }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 20, display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="btn btn-g" onClick={() => setStep(2)}>← Wstecz</button>
            <button className="btn btn-p" disabled={!selected.date || !selected.time} onClick={() => setStep(4)}>Dalej: Potwierdz →</button>
          </div>
        </div>
      )}

      {/* STEP 4 — POTWIERDZENIE */}
      {step === 4 && (
        <div>
          <h2 style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.1rem", marginBottom: 14 }}>Potwierdz rezerwacje</h2>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-bd">
              {[
                ["Usluga", (selected.service?.icon ?? "") + " " + (selected.service?.name ?? "")],
                ["Warsztat", selected.workshop?.name],
                ["Adres", selected.workshop?.address],
                ["Data", selected.date],
                ["Godzina", selected.time],
                ["Szacowany koszt", selected.service?.price],
                ["Czas realizacji", selected.service?.time],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--muted)" }}>{k}</span>
                  <span style={{ fontSize: ".85rem", fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: "var(--blue-lt)", borderRadius: 10, padding: "12px 14px", marginBottom: 16, fontSize: ".82rem", color: "var(--blue)" }}>
            ℹ️ Potwierdzenie zostanie wyslane SMS-em. Mozsz odwolac rezerwacje do 24h przed terminem.
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="btn btn-g" onClick={() => setStep(3)}>← Zmien termin</button>
            <button className="btn btn-p btn-lg" onClick={confirm}>Potwierdz rezerwacje ✓</button>
          </div>
        </div>
      )}
    </div>
  );
}
