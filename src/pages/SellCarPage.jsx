// src/pages/SellCarPage.jsx — Wycena AI + ogłoszenie sprzedaży
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.jsx";
import { Rv } from "../components/ui/index.jsx";
import { VEHICLES } from "../data/mock.js";

const PORTALS = [
  { name:"OLX Motoryzacja",   logo:"🟠", fee:"0 zł",    time:"do 30 dni", reach:"8M użytkowników", highlight:false },
  { name:"Otomoto",           logo:"🔵", fee:"49 zł",   time:"do 60 dni", reach:"5M użytkowników", highlight:true },
  { name:"AutoTrader Polska", logo:"🟢", fee:"29 zł",   time:"do 45 dni", reach:"3M użytkowników", highlight:false },
  { name:"Mobile.de (DE)",    logo:"🔴", fee:"79 zł",   time:"do 90 dni", reach:"Eksport DE/AT",   highlight:false },
];

export default function SellCarPage() {
  const toast = useToast();
  const { t } = useLang();
  const [step, setStep] = useState(1);
  const [selVehicle, setSelVehicle] = useState(VEHICLES[0]);
  const [valuation, setValuation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [extras, setExtras] = useState([]);
  const [km, setKm] = useState("142 300");
  const [condition, setCondition] = useState("good");
  const [selPortals, setSelPortals] = useState([]);

  const EXTRA_OPTIONS = ["Automat","Skóra","Panorama","Kamera cofa","Android Auto","Podgrzew. fotele","Czujniki park.","Hak","Navi","LED lampy"];

  const runValuation = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2200));
    const base = { BMW: 48200, Volkswagen: 32400, Toyota: 68400 };
    const val = base[selVehicle.make] || 45000;
    setValuation({
      estimate:  val,
      low:       Math.round(val * 0.88),
      high:      Math.round(val * 1.09),
      market:    Math.round(val * 1.04),
      days:      condition === "excellent" ? 12 : condition === "good" ? 22 : 38,
      similar:   14,
      trend:     "+2.1% vs ub. miesiąc",
    });
    setLoading(false);
    setStep(2);
  };

  const togglePortal = (name) => {
    setSelPortals(prev => prev.includes(name) ? prev.filter(p=>p!==name) : [...prev, name]);
  };

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("sell_title")}</h1>
          <p className="pg-sub">{t("sell_sub")}</p>
        </div>
      </div>

      {/* STEPPER */}
      <div style={{ display:"flex", alignItems:"center", marginBottom:28 }}>
        {["Szczegóły","Wycena AI","Ogłoszenie"].map((label,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", flex:i<2?1:0 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
              <div style={{ width:30, height:30, borderRadius:"50%", background:step>i?"var(--blue)":step===i+1?"var(--blue)":"var(--border)", color:"white", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".75rem", fontWeight:700, border:`2px solid ${step>=i+1?"var(--blue)":"var(--border)"}` }}>
                {step>i+1?"✓":i+1}
              </div>
              <span style={{ fontSize:".6rem", fontWeight:600, color:step===i+1?"var(--blue)":"var(--muted)", marginTop:4, whiteSpace:"nowrap", textTransform:"uppercase", letterSpacing:".05em" }}>{label}</span>
            </div>
            {i<2 && <div style={{ flex:1, height:2, background:step>i+1?"var(--blue)":"var(--border)", margin:"0 4px", marginBottom:18 }} />}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Wybierz pojazd do wyceny</span></div>
            <div className="card-bd" style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                {VEHICLES.map(v => (
                  <div key={v.id} onClick={() => { setSelVehicle(v); setKm(v.km); }} style={{ flex:1, minWidth:160, background:selVehicle.id===v.id?"var(--blue)":"white", border:`2px solid ${selVehicle.id===v.id?"var(--blue)":"var(--border)"}`, borderRadius:"var(--rl)", padding:"14px 16px", cursor:"pointer", transition:"all var(--tr)" }}>
                    <div style={{ fontWeight:700, color:selVehicle.id===v.id?"white":"var(--text)", fontSize:".9rem" }}>{v.make} {v.model}</div>
                    <div style={{ fontSize:".75rem", color:selVehicle.id===v.id?"rgba(255,255,255,.7)":"var(--muted)" }}>{v.year} · {v.plate} · {v.km} km</div>
                  </div>
                ))}
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div className="fg">
                  <label className="fl">Aktualny przebieg (km)</label>
                  <input className="fi" value={km} onChange={e => setKm(e.target.value)} />
                </div>
                <div className="fg">
                  <label className="fl">Stan pojazdu</label>
                  <select className="fi" value={condition} onChange={e => setCondition(e.target.value)}>
                    <option value="excellent">Doskonały — jak nowy</option>
                    <option value="good">Dobry — drobne ślady użytkowania</option>
                    <option value="fair">Przeciętny — widoczne ślady</option>
                    <option value="poor">Wymaga naprawy</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="fl" style={{ display:"block", marginBottom:8 }}>Wyposażenie dodatkowe</label>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {EXTRA_OPTIONS.map(opt => (
                    <button key={opt} onClick={() => setExtras(prev => prev.includes(opt)?prev.filter(e=>e!==opt):[...prev,opt])} style={{ background:extras.includes(opt)?"var(--blue)":"white", color:extras.includes(opt)?"white":"var(--mid)", border:`1.5px solid ${extras.includes(opt)?"var(--blue)":"var(--border)"}`, borderRadius:"var(--r)", padding:"6px 12px", fontSize:".78rem", fontWeight:600, cursor:"pointer", fontFamily:"var(--fb)", transition:"all var(--tr)" }}>{opt}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <button className="btn btn-p btn-lg" onClick={runValuation} disabled={loading}>
            {loading ? "⏳ Analizuję rynek... AI pracuje..." : "🤖 Wycen moje auto z AI →"}
          </button>
        </div>
      )}

      {/* STEP 2 — VALUATION RESULT */}
      {step === 2 && valuation && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Rv>
            <div style={{ background:"linear-gradient(135deg,#0A2D6B,#1A6FD4)", borderRadius:"var(--rl)", padding:"28px 28px", textAlign:"center" }}>
              <div style={{ fontSize:".78rem", fontWeight:700, textTransform:"uppercase", letterSpacing:".1em", color:"rgba(255,255,255,.6)", marginBottom:6 }}>Wycena AI — {selVehicle.make} {selVehicle.model} {selVehicle.year}</div>
              <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"2.8rem", color:"white", marginBottom:4 }}>{valuation.estimate.toLocaleString("pl")} zł</div>
              <div style={{ fontSize:".85rem", color:"rgba(255,255,255,.7)" }}>Przedział: {valuation.low.toLocaleString("pl")} — {valuation.high.toLocaleString("pl")} zł</div>
              <div style={{ fontSize:".75rem", color:"rgba(255,255,255,.5)", marginTop:4 }}>{valuation.trend}</div>
            </div>
          </Rv>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:12 }}>
            {[
              ["📊","Cena rynkowa",    valuation.market.toLocaleString("pl")+" zł"],
              ["⏱️","Śr. czas sprzedaży", valuation.days+" dni"],
              ["🚗","Podobne ogłoszenia", valuation.similar+" aktywnych"],
              ["📈","Trend rynkowy",   valuation.trend],
            ].map(([ic,lb,val]) => (
              <div key={lb} style={{ background:"white", borderRadius:"var(--rl)", padding:"14px 16px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
                <div style={{ fontSize:".66rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:4 }}>{lb}</div>
                <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <span>{ic}</span>
                  <span style={{ fontWeight:800, color:"var(--blue)", fontSize:".9rem" }}>{val}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-hd"><span className="card-ttl">Co wpływa na cenę?</span></div>
            <div className="card-bd">
              {[
                ["✅","+3 200 zł","Serwis ASO — pełna historia"],
                ["✅","+1 800 zł","Brak wypadków (Carfax)"],
                ["⚠️","-2 100 zł","Przebieg powyżej 140 000 km"],
                ["✅","+900 zł", `Wyposażenie: ${extras.join(", ")||"podstawowe"}`],
                ["⚠️","-800 zł", "Diesle tracą na wartości — trend EV"],
              ].map(([ic,val,desc]) => (
                <div key={desc} style={{ display:"flex", gap:12, padding:"8px 0", borderBottom:"1px solid var(--border)" }}>
                  <span style={{ flexShrink:0 }}>{ic}</span>
                  <span style={{ fontWeight:700, color:val.startsWith("+")?"var(--ok)":"var(--err)", flexShrink:0, minWidth:70 }}>{val}</span>
                  <span style={{ fontSize:".82rem", color:"var(--muted)" }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display:"flex", gap:8 }}>
            <button className="btn btn-g" onClick={() => setStep(1)}>← Wróć</button>
            <button className="btn btn-p btn-fw" onClick={() => setStep(3)}>Utwórz ogłoszenie →</button>
          </div>
        </div>
      )}

      {/* STEP 3 — LISTING */}
      {step === 3 && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Utwórz ogłoszenie — AI generuje opis</span></div>
            <div className="card-bd" style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div className="fg">
                <label className="fl">Cena sprzedaży</label>
                <input className="fi" defaultValue={valuation ? valuation.estimate.toLocaleString("pl")+" zł" : ""} />
              </div>
              <div className="fg">
                <label className="fl">Opis (wygenerowany przez AI)</label>
                <textarea className="fi" rows={5} defaultValue={`Sprzedam ${selVehicle.make} ${selVehicle.model} ${selVehicle.year}, przebieg ${km} km. Stan: ${condition==="excellent"?"doskonały":condition==="good"?"bardzo dobry":"dobry"}. Pełna historia serwisowa ASO, brak wypadków. ${extras.length>0?"Wyposażenie: "+extras.join(", ")+".":""} Auto zadbane, bezwypadkowe. Możliwa zamiana. Faktura VAT.`} style={{ resize:"vertical" }} />
              </div>
              <div>
                <label className="fl" style={{ display:"block", marginBottom:8 }}>Wybierz portale ogłoszeniowe</label>
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {PORTALS.map(p => (
                    <div key={p.name} onClick={() => togglePortal(p.name)} style={{ background:selPortals.includes(p.name)?"var(--blue-lt)":"white", border:`2px solid ${selPortals.includes(p.name)?"var(--blue)":"var(--border)"}`, borderRadius:"var(--r)", padding:"12px 16px", display:"flex", alignItems:"center", gap:12, cursor:"pointer", transition:"all var(--tr)", position:"relative" }}>
                      {p.highlight && <div style={{ position:"absolute", top:-1, right:12, background:"var(--blue)", color:"white", fontSize:".6rem", fontWeight:700, padding:"2px 8px", borderRadius:"0 0 6px 6px" }}>POLECANE</div>}
                      <span style={{ fontSize:"1.3rem" }}>{p.logo}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:700, fontSize:".85rem" }}>{p.name}</div>
                        <div style={{ fontSize:".72rem", color:"var(--muted)" }}>{p.reach} · {p.time}</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontWeight:700, color:"var(--blue)" }}>{p.fee}</div>
                        <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${selPortals.includes(p.name)?"var(--blue)":"var(--border)"}`, background:selPortals.includes(p.name)?"var(--blue)":"white", display:"flex", alignItems:"center", justifyContent:"center", marginLeft:"auto", marginTop:4 }}>
                          {selPortals.includes(p.name) && <div style={{ color:"white", fontSize:".6rem", fontWeight:700 }}>✓</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button className="btn btn-g" onClick={() => setStep(2)}>← Wróć</button>
            <button className="btn btn-p btn-fw btn-lg" onClick={() => { toast(`Ogłoszenie opublikowane na ${selPortals.length||1} portalach! 🎉`,"success"); setStep(1); setValuation(null); }}>
              🚀 Opublikuj ogłoszenie
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
