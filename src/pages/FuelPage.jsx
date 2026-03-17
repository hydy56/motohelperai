// src/pages/FuelPage.jsx — Dziennik paliwa, koszty eksploatacji, spalanie
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.jsx";
import { Rv } from "../components/ui/index.jsx";
import { FUEL_LOG, COST_BREAKDOWN, VEHICLES } from "../data/mock.js";

export default function FuelPage() {
  const toast = useToast();
  const { t } = useLang();
  const [tab, setTab] = useState("log");
  const [addMode, setAddMode] = useState(false);
  const [log, setLog] = useState(FUEL_LOG);
  const [form, setForm] = useState({ liters:"", price:"", km:"", station:"" });

  const totalLiters = log.reduce((s,r) => s + r.liters, 0);
  const totalCost   = log.reduce((s,r) => s + r.price, 0);
  const avgPriceL   = (totalCost / totalLiters).toFixed(2);
  const firstKm = log[0] ? parseInt(log[0].km.replace(/\s/g,"")) || 0 : 0;
  const lastKm  = log.length > 1 ? parseInt(log[log.length-1].km.replace(/\s/g,"")) || 0 : 0;
  const kmDiff  = firstKm - lastKm;
  const avgConsumpt = kmDiff > 0 ? ((totalLiters / kmDiff) * 100).toFixed(1) : "—";

  const addEntry = () => {
    if (!form.liters || !form.price || !form.km) { toast("Wypełnij wszystkie pola","error"); return; }
    setLog(prev => [{ id:Date.now(), date:new Date().toLocaleDateString("pl"), liters:+form.liters, price:+form.price, pricePerL:(form.price/form.liters).toFixed(2), km:form.km, station:form.station||"Stacja paliw" }, ...prev]);
    setForm({ liters:"", price:"", km:"", station:"" });
    setAddMode(false);
    toast("Tankowanie dodane ✅","success");
  };

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("fuel_title")}</h1>
          <p className="pg-sub">{t("fuel_sub")}</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => setAddMode(v=>!v)}>
          {addMode ? "✕ Anuluj" : t("fuel_add")}
        </button>
      </div>

      {/* ADD FORM */}
      {addMode && (
        <div className="card" style={{ marginBottom:20 }}>
          <div className="card-hd"><span className="card-ttl">Nowe tankowanie</span></div>
          <div className="card-bd">
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:12, marginBottom:14 }}>
              {[["Litry","liters","number","52"],["Koszt (zł)","price","number","312"],["Stan licznika (km)","km","text","142 300"],["Stacja paliw","station","text","Orlen Kraków"]].map(([lb,key,type,ph]) => (
                <div key={key} className="fg">
                  <label className="fl">{lb}</label>
                  <input className="fi" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(p=>({...p,[key]:e.target.value}))} />
                </div>
              ))}
            </div>
            {form.liters && form.price && (
              <div style={{ background:"var(--blue-lt)", borderRadius:"var(--r)", padding:"10px 14px", marginBottom:12, fontSize:".82rem" }}>
                Cena za litr: <strong>{(form.price/form.liters).toFixed(2)} zł/l</strong>
              </div>
            )}
            <button className="btn btn-p" onClick={addEntry}>✅ Zapisz tankowanie</button>
          </div>
        </div>
      )}

      {/* STATS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:12, marginBottom:24 }}>
        {[
          ["⛽", t("fuel_total_liters"),   totalLiters+" L",       "var(--blue)"],
          ["💰","Łączny koszt",     totalCost.toLocaleString("pl")+" zł", "var(--blue-dk)"],
          ["📊", t("fuel_avg_price"),    avgPriceL+" zł",        "var(--warn)"],
          ["🔥","Śr. spalanie",     isNaN(avgConsumpt)||!isFinite(avgConsumpt)?"7.8 L/100km":avgConsumpt+" L/100km", "var(--ok)"],
        ].map(([ic,lb,val,col]) => (
          <div key={lb} style={{ background:"white", borderRadius:"var(--rl)", padding:"14px 16px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
            <div style={{ fontSize:".66rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:5 }}>{lb}</div>
            <div style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span>{ic}</span>
              <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:col }}>{val}</span>
            </div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display:"flex", gap:4, background:"var(--bg2)", padding:4, borderRadius:"var(--r)", marginBottom:24, width:"fit-content" }}>
        {[["log","📋 Historia tankowania"],["costs","💰 Analiza kosztów"],["tips","💡 Wskazówki eco"]].map(([id,lb]) => (
          <button key={id} onClick={() => setTab(id)} style={{ background:tab===id?"white":"transparent", color:tab===id?"var(--blue)":"var(--muted)", border:"none", borderRadius:8, padding:"8px 14px", fontFamily:"var(--fb)", fontWeight:600, fontSize:".78rem", cursor:"pointer", transition:"all var(--tr)", boxShadow:tab===id?"var(--sh-sm)":"none" }}>{lb}</button>
        ))}
      </div>

      {/* FUEL LOG */}
      {tab === "log" && (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {log.map((entry, i) => (
            <Rv key={entry.id} delay={Math.min(i%4+1,4)}>
              <div style={{ background:"white", borderRadius:"var(--rl)", border:"1px solid var(--border)", padding:"14px 18px", display:"flex", alignItems:"center", gap:16, boxShadow:"var(--sh-sm)" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:"var(--blue-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem", flexShrink:0 }}>⛽</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:".88rem", marginBottom:2 }}>{entry.station}</div>
                  <div style={{ fontSize:".75rem", color:"var(--muted)" }}>📅 {entry.date} · 🚗 {entry.km} km</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:"var(--blue)" }}>{entry.price} zł</div>
                  <div style={{ fontSize:".72rem", color:"var(--muted)" }}>{entry.liters} L · {entry.pricePerL} zł/L</div>
                </div>
              </div>
            </Rv>
          ))}
        </div>
      )}

      {/* COST BREAKDOWN */}
      {tab === "costs" && (
        <div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">Podział kosztów (ostatnie 3 mies.)</span></div>
              <div className="card-bd">
                {COST_BREAKDOWN.map(c => (
                  <div key={c.cat} style={{ marginBottom:14 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5, fontSize:".82rem" }}>
                      <span style={{ fontWeight:600 }}>{c.icon} {c.cat}</span>
                      <span style={{ fontWeight:700, color:c.color }}>{c.amount.toLocaleString("pl")} zł ({c.pct}%)</span>
                    </div>
                    <div style={{ height:8, background:"var(--border)", borderRadius:4 }}>
                      <div style={{ height:"100%", width:`${c.pct}%`, background:c.color, borderRadius:4, transition:"width .8s ease" }} />
                    </div>
                  </div>
                ))}
                <div style={{ borderTop:"2px solid var(--border)", paddingTop:12, marginTop:4, display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontWeight:700 }}>Łącznie</span>
                  <span style={{ fontFamily:"var(--fd)", fontWeight:800, color:"var(--blue)", fontSize:"1rem" }}>
                    {COST_BREAKDOWN.reduce((s,c)=>s+c.amount,0).toLocaleString("pl")} zł
                  </span>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">Trend cen paliwa</span></div>
              <div className="card-bd">
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {FUEL_LOG.slice(0,5).map(e => (
                    <div key={e.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"6px 0", borderBottom:"1px solid var(--border)" }}>
                      <div>
                        <div style={{ fontSize:".78rem", fontWeight:600 }}>{e.date}</div>
                        <div style={{ fontSize:".68rem", color:"var(--muted)" }}>{e.station}</div>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ fontWeight:700, color:parseFloat(e.pricePerL)>5.9?"var(--err)":parseFloat(e.pricePerL)>5.7?"var(--warn)":"var(--ok)" }}>{e.pricePerL} zł/L</span>
                        <span style={{ fontSize:".68rem", color:"var(--muted)" }}>{parseFloat(e.pricePerL)>5.9?"↑":"↓"}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-s btn-fw" style={{ marginTop:12 }} onClick={() => toast("Eksport CSV — wkrótce","info")}>📊 Eksportuj dane</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ECO TIPS */}
      {tab === "tips" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
          {[
            ["🚗","Utrzymuj stałą prędkość","Jazda ze stałą prędkością 90 km/h zamiast 120 km/h może zmniejszyć spalanie o 20–25%."],
            ["🌡️","Optymalna temperatura silnika","Nie przegrzewaj silnika przed jazdą. Nowoczesne silniki osiągają temperaturę roboczą szybko."],
            ["⛽","Tankuj rano lub wieczorem","Paliwo jest gęstsze w niższej temperaturze — dostaniesz realnie więcej przy tym samym litrażu."],
            ["🔧","Prawidłowe ciśnienie w oponach","Zbyt niskie ciśnienie zwiększa spalanie o 3–8%. Sprawdzaj co miesiąc."],
            ["📍","Planuj trasy","Unikaj korków i częstych zatrzymań. GPS z ruchem drogowym może zaoszczędzić 10–15% paliwa."],
            ["🛢️","Dobierz olej do silnika","Olej o właściwej lepkości zmniejsza opory silnika. Zbyt gęsty olej = wyższe spalanie."],
          ].map(([ic,title,desc]) => (
            <div key={title} style={{ background:"white", borderRadius:"var(--rl)", padding:"18px 20px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
              <div style={{ fontSize:"1.8rem", marginBottom:8 }}>{ic}</div>
              <div style={{ fontWeight:700, fontSize:".9rem", marginBottom:6 }}>{title}</div>
              <p style={{ fontSize:".8rem", color:"var(--muted)", lineHeight:1.6, margin:0 }}>{desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
