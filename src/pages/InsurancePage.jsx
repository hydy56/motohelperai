// src/pages/InsurancePage.jsx — Ubezpieczenia + porównywarka OC/AC
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.jsx";
import { Rv } from "../components/ui/index.jsx";
import { INSURANCE_POLICIES, INSURANCE_OFFERS } from "../data/mock.js";



export default function InsurancePage() {
  const toast = useToast();
  const { t } = useLang();
  const STATUS = {
    active:   { label: t("ins_status_active"),   bg:"var(--ok-bg)",   fg:"var(--ok)",   icon:"✅" },
    expiring: { label: t("ins_status_expiring"), bg:"var(--warn-bg)", fg:"var(--warn)", icon:"⚠️" },
    expired:  { label: t("ins_status_expired"),  bg:"var(--err-bg)",  fg:"var(--err)",  icon:"❌" },
  };
  const [tab, setTab] = useState("policies");
  const [selVehicle, setSelVehicle] = useState("BMW 3 Series");
  const [calcDone, setCalcDone] = useState(false);
  const [calculating, setCalculating] = useState(false);

  const totalPremium = INSURANCE_POLICIES.reduce((s, p) => s + p.premium, 0);
  const expiring = INSURANCE_POLICIES.filter(p => p.status === "expiring");

  const handleCalc = async () => {
    setCalculating(true);
    await new Promise(r => setTimeout(r, 1800));
    setCalculating(false);
    setCalcDone(true);
  };

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Ubezpieczenia 📋</h1>
          <p className="pg-sub">Polisy OC/AC · Porównywarka · Odnawianie</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => toast(t("ins_add_soon"),"info")}>➕ Dodaj polisę</button>
      </div>

      {/* EXPIRING ALERT */}
      {expiring.length > 0 && (
        <div style={{ background:"var(--warn-bg)", border:"1.5px solid var(--warn)", borderRadius:"var(--rl)", padding:"14px 18px", marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:"1.4rem" }}>⚠️</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, color:"var(--warn)" }}>Polisy wygasają wkrótce!</div>
            <div style={{ fontSize:".78rem", color:"var(--mid)", marginTop:2 }}>
              {expiring.map(p => `${p.type} ${p.vehicle} — za ${p.daysLeft} dni`).join(" | ")}
            </div>
          </div>
          <button className="btn btn-sm" style={{ background:"var(--warn)", color:"white", border:"none", flexShrink:0 }}
            onClick={() => setTab("compare")}>
            Porównaj oferty →
          </button>
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:12, marginBottom:24 }}>
        {[
          ["📋", t("ins_active_policies"), INSURANCE_POLICIES.length, "var(--blue)"],
          ["⚠️", t("ins_expiring_label"),       expiring.length,            "var(--warn)"],
          ["💰", t("ins_yearly"), totalPremium.toLocaleString("pl")+" zł", "var(--blue-dk)"],
          ["🛡️", t("ins_covered"), "3", "var(--ok)"],
        ].map(([ic,lb,val,col]) => (
          <div key={lb} style={{ background:"white", borderRadius:"var(--rl)", padding:"14px 16px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
            <div style={{ fontSize:".66rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:5 }}>{lb}</div>
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span>{ic}</span>
              <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:col }}>{val}</span>
            </div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display:"flex", gap:4, background:"var(--bg2)", padding:4, borderRadius:"var(--r)", marginBottom:24, width:"fit-content" }}>
        {[["policies", t("ins_tab_policies")],["compare", t("ins_tab_compare")],["calc", t("ins_tab_calc")]].map(([id,lb]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            background:tab===id?"white":"transparent", color:tab===id?"var(--blue)":"var(--muted)",
            border:"none", borderRadius:8, padding:"8px 14px", fontFamily:"var(--fb)",
            fontWeight:600, fontSize:".8rem", cursor:"pointer", transition:"all var(--tr)",
            boxShadow:tab===id?"var(--sh-sm)":"none"
          }}>{lb}</button>
        ))}
      </div>

      {/* MY POLICIES */}
      {tab === "policies" && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {INSURANCE_POLICIES.map((p, i) => {
            const s = STATUS[p.status];
            return (
              <Rv key={p.id} delay={i+1}>
                <div style={{ background:"white", borderRadius:"var(--rl)", border:`1.5px solid ${p.status==="expiring"?"var(--warn)":"var(--border)"}`, boxShadow:"var(--sh-sm)", overflow:"hidden" }}>
                  <div style={{ background:p.status==="expiring"?"linear-gradient(135deg,#7c3800,#b45309)":"var(--blue-dp)", padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <span style={{ background:"rgba(255,255,255,.15)", color:"white", fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", padding:"3px 10px", borderRadius:6 }}>{p.type}</span>
                      <span style={{ color:"rgba(255,255,255,.85)", fontWeight:600, fontSize:".85rem" }}>{p.vehicle}</span>
                    </div>
                    <span style={{ background:s.bg, color:s.fg, fontSize:".65rem", fontWeight:700, padding:"2px 9px", borderRadius:100 }}>{s.icon} {s.label}</span>
                  </div>
                  <div style={{ padding:"14px 18px", display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:10 }}>
                    {[["🏢 Ubezpieczyciel",p.insurer],["📄 Nr polisy",p.policy],["📅 Ważna od",p.start],["📅 Ważna do",p.end],["💰 Składka roczna",p.premium.toLocaleString("pl")+" zł"],["⏳ Zostało dni",p.daysLeft+" dni"]].map(([k,v]) => (
                      <div key={k}>
                        <div style={{ fontSize:".62rem", color:"var(--muted)", fontWeight:600, marginBottom:2 }}>{k}</div>
                        <div style={{ fontWeight:700, fontSize:".85rem" }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding:"10px 18px", borderTop:"1px solid var(--border)", display:"flex", gap:8 }}>
                    <button className="btn btn-s btn-sm" onClick={() => toast(t("ins_download_msg"),"info")}>📄 Pobierz polisę</button>
                    {p.status === "expiring" && <button className="btn btn-p btn-sm" onClick={() => setTab("compare")}>🔄 Odnów / Porównaj</button>}
                    <button className="btn btn-g btn-sm" onClick={() => toast(t("ins_claim_soon"),"info")}>🚨 Zgłoś szkodę</button>
                  </div>
                </div>
              </Rv>
            );
          })}
        </div>
      )}

      {/* COMPARE OFFERS */}
      {tab === "compare" && (
        <div>
          <div style={{ background:"var(--blue-lt)", borderRadius:"var(--r)", padding:"12px 16px", marginBottom:20, fontSize:".85rem" }}>
            <strong>Porównanie OC dla:</strong> {selVehicle} · rok 2019 · 142 300 km · Kraków
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {INSURANCE_OFFERS.sort((a,b) => a.price-b.price).map((offer, i) => (
              <Rv key={offer.insurer} delay={i+1}>
                <div style={{ background:"white", borderRadius:"var(--rl)", border:`2px solid ${offer.highlight?"var(--blue)":"var(--border)"}`, padding:"16px 20px", display:"flex", alignItems:"center", gap:16, boxShadow:offer.highlight?"0 6px 20px rgba(26,111,212,.15)":"var(--sh-sm)", position:"relative" }}>
                  {offer.highlight && <div style={{ position:"absolute", top:-1, left:20, background:"var(--blue)", color:"white", fontSize:".62rem", fontWeight:700, padding:"2px 10px", borderRadius:"0 0 7px 7px" }}>NAJLEPSZA OFERTA</div>}
                  {i === 0 && !offer.highlight && <div style={{ position:"absolute", top:-1, left:20, background:"var(--ok)", color:"white", fontSize:".62rem", fontWeight:700, padding:"2px 10px", borderRadius:"0 0 7px 7px" }}>NAJTANIEJ</div>}
                  <div style={{ fontSize:"2rem", flexShrink:0 }}>{offer.logo}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:".95rem", marginBottom:3 }}>{offer.insurer}</div>
                    <div style={{ fontSize:".78rem", color:"var(--ok)", fontWeight:600 }}>✓ {offer.promo}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.4rem", color:"var(--blue)" }}>{offer.price.toLocaleString("pl")} zł</div>
                    <div style={{ fontSize:".68rem", color:"var(--muted)" }}>rocznie · ⭐ {offer.rating}</div>
                  </div>
                  <button className="btn btn-p btn-sm" onClick={() => toast(`Przekierowuję do ${offer.insurer}...`,"success")} style={{ flexShrink:0 }}>Kup →</button>
                </div>
              </Rv>
            ))}
          </div>
        </div>
      )}

      {/* CALCULATOR */}
      {tab === "calc" && (
        <Rv>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Kalkulator OC</span></div>
            <div className="card-bd">
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:16 }}>
                {[["Pojazd","BMW 3 Series (2019)","Wybierz pojazd"],["Miejsce zamieszkania","Kraków","Miasto"],["Wiek kierowcy","35 lat","Wiek"],["Lata bez szkód","5 lat","Bonus/malus"],["Skrzynia biegów","Automatyczna","Typ"],["Roczny przebieg","~15 000 km","Szacowany przebieg"]].map(([label,val,ph]) => (
                  <div key={label} className="fg">
                    <label className="fl">{label}</label>
                    <input className="fi" defaultValue={val} placeholder={ph} />
                  </div>
                ))}
              </div>
              <button className="btn btn-p btn-fw btn-lg" onClick={handleCalc} disabled={calculating}>
                {calculating ? t("ins_calc_loading") : "🔍 Oblicz składkę OC"}
              </button>
              {calcDone && (
                <div style={{ marginTop:16, padding:"16px", background:"var(--ok-bg)", borderRadius:"var(--rl)", border:"1.5px solid var(--ok)" }}>
                  <div style={{ fontWeight:700, color:"var(--ok)", marginBottom:8 }}>✅ Szacunkowa składka OC</div>
                  <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"2rem", color:"var(--blue)", marginBottom:4 }}>980 – 1 240 zł/rok</div>
                  <div style={{ fontSize:".82rem", color:"var(--muted)" }}>Najlepsza oferta: Link4 — 980 zł · Allianz — 1090 zł</div>
                  <button className="btn btn-p" style={{ marginTop:12 }} onClick={() => setTab("compare")}>
                    Zobacz pełne porównanie →
                  </button>
                </div>
              )}
            </div>
          </div>
        </Rv>
      )}
    </div>
  );
}
