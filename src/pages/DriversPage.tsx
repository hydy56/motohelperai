// src/pages/DriversPage.tsx — Zarządzanie kierowcami (fleet only)
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.tsx";
import { Rv } from "../components/ui/index.tsx";
import { FLEET_TRUCKS } from "../data/mock.ts";

const DRIVERS = [
  { id:1, name:"Adam Nowak",        phone:"+48 601 234 567", email:"a.nowak@flota.pl",     license:"B+C+E", exp:8,  status:"driving",  truck:"Volvo FH16",      plate:"PO 44521", score:94, km:48200, incidents:0 },
  { id:2, name:"Marek Wiśniewski",  phone:"+48 602 345 678", email:"m.wisniewski@flota.pl", license:"C+E",   exp:12, status:"driving",  truck:"Scania R500",     plate:"KR 77832", score:87, km:52100, incidents:1 },
  { id:3, name:"Piotr Zalewski",    phone:"+48 603 456 789", email:"p.zalewski@flota.pl",   license:"C+E",   exp:5,  status:"driving",  truck:"MAN TGX 18",     plate:"WA 23190", score:91, km:39800, incidents:0 },
  { id:4, name:"Tomasz Kubiak",     phone:"+48 604 567 890", email:"t.kubiak@flota.pl",     license:"B+C",   exp:3,  status:"rest",     truck:"Mercedes Actros",plate:"GD 88102", score:78, km:28400, incidents:0 },
  { id:5, name:"Sławomir Dąbrowski",phone:"+48 605 678 901", email:"s.dabrowski@flota.pl",  license:"C+E",   exp:15, status:"off",      truck:"DAF XF 480",     plate:"WR 55901", score:96, km:61200, incidents:2 },
];



export default function DriversPage() {
  const toast = useToast();
  const { t } = useLang();
  const STATUS = {
    driving: { label: t("drv_on_route"),      bg:"var(--ok-bg)",   fg:"var(--ok)",   icon:"🟢" },
    rest:    { label: t("drv_status_break"),  bg:"var(--warn-bg)", fg:"var(--warn)", icon:"🟡" },
    off:     { label: t("drv_status_offduty"),bg:"var(--bg2)",     fg:"var(--muted)",icon:"⚪" },
  };
  const [sel, setSel] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = DRIVERS.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.truck.toLowerCase().includes(search.toLowerCase()));

  const avgScore = Math.round(DRIVERS.reduce((s,d)=>s+d.score,0)/DRIVERS.length);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Kierowcy 👤</h1>
          <p className="pg-sub">Zarządzanie · Oceny · Status w trasie</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <button className="btn btn-s btn-sm" onClick={() => toast(t("drv_reports_msg"),"info")}>📊 Raporty</button>
          <button className="btn btn-p btn-sm" onClick={() => toast(t("drv_add_soon"),"info")}>➕ Dodaj kierowcę</button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:12, marginBottom:24 }}>
        {[
          ["👤","Kierowców",   DRIVERS.length,       "var(--blue)"],
          ["🟢", t("drv_on_route"),    DRIVERS.filter(d=>d.status==="driving").length, "var(--ok)"],
          ["⭐","Śr. ocena",   avgScore+"%",          "var(--warn)"],
          ["📍", t("drv_total_km"),  DRIVERS.reduce((s,d)=>s+d.km,0).toLocaleString("pl")+" km","var(--mid)"],
          ["⚠️","Incydenty",   DRIVERS.reduce((s,d)=>s+d.incidents,0), "var(--err)"],
        ].map(([ic,lb,val,col]) => (
          <div key={lb} style={{ background:"white", borderRadius:"var(--rl)", padding:"14px 16px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
            <div style={{ fontSize:".65rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:5 }}>{lb}</div>
            <div style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span>{ic}</span>
              <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:col }}>{val}</span>
            </div>
          </div>
        ))}
      </div>

      {/* SEARCH */}
      <input className="fi" placeholder="🔍 Szukaj kierowcy..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom:16 }} />

      {/* DRIVERS LIST */}
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.map((driver, i) => {
          const s = STATUS[driver.status];
          const scoreColor = driver.score >= 90 ? "var(--ok)" : driver.score >= 75 ? "var(--warn)" : "var(--err)";
          return (
            <Rv key={driver.id} delay={Math.min(i+1,4)}>
              <div onClick={() => setSel(driver)} style={{ background:"white", borderRadius:"var(--rl)", border:"1px solid var(--border)", padding:"0", cursor:"pointer", overflow:"hidden", boxShadow:"var(--sh-sm)", transition:"all var(--tr)" }}
                onMouseEnter={e => e.currentTarget.style.borderColor="var(--blue)"}
                onMouseLeave={e => e.currentTarget.style.borderColor="var(--border)"}
              >
                <div style={{ padding:"14px 18px", display:"flex", gap:14, alignItems:"center" }}>
                  {/* Avatar */}
                  <div style={{ position:"relative", flexShrink:0 }}>
                    <div style={{ width:46, height:46, borderRadius:"50%", background:"linear-gradient(135deg,var(--blue),var(--blue-dk))", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:800, fontSize:".85rem" }}>
                      {driver.name.split(" ").map(n=>n[0]).join("")}
                    </div>
                    <div style={{ position:"absolute", bottom:0, right:0, width:14, height:14, borderRadius:"50%", background:s.fg, border:"2px solid white", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".4rem" }} />
                  </div>

                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
                      <span style={{ fontWeight:700, fontSize:".9rem" }}>{driver.name}</span>
                      <span style={{ background:s.bg, color:s.fg, fontSize:".62rem", fontWeight:700, padding:"2px 7px", borderRadius:100 }}>{s.icon} {s.label}</span>
                    </div>
                    <div style={{ fontSize:".75rem", color:"var(--muted)", marginBottom:2 }}>🚛 {driver.truck} · {driver.plate}</div>
                    <div style={{ fontSize:".72rem", color:"var(--muted)" }}>📋 Prawo jazdy: {driver.license} · Doświadczenie: {driver.exp} lat</div>
                  </div>

                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    {/* Score ring */}
                    <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.2rem", color:scoreColor }}>{driver.score}%</div>
                    <div style={{ fontSize:".66rem", color:"var(--muted)" }}>ocena</div>
                    <div style={{ fontSize:".72rem", color:"var(--muted)", marginTop:4 }}>{driver.km.toLocaleString("pl")} km</div>
                    {driver.incidents > 0 && <div style={{ fontSize:".68rem", color:"var(--err)", fontWeight:700 }}>⚠️ {driver.incidents} incyd.</div>}
                  </div>
                </div>

                {/* Score bar */}
                <div style={{ height:3, background:"var(--border)" }}>
                  <div style={{ height:"100%", width:`${driver.score}%`, background:scoreColor, transition:"width .8s ease" }} />
                </div>
              </div>
            </Rv>
          );
        })}
      </div>

      {/* DRIVER DETAIL MODAL */}
      {sel && (
        <div className="overlay" onClick={e => e.target===e.currentTarget && setSel(null)}>
          <div className="modal">
            <div className="modal-hd">
              <span className="modal-ttl">👤 {sel.name}</span>
              <button className="modal-x" onClick={() => setSel(null)}>×</button>
            </div>
            <div className="modal-bd">
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
                {[["Telefon",sel.phone],["Email",sel.email],["Prawo jazdy",sel.license],["Doświadczenie",sel.exp+" lat"],["Pojazd",sel.truck],["Tablica",sel.plate],["Przebieg",sel.km.toLocaleString("pl")+" km"],["Incydenty",sel.incidents+" szt."]].map(([k,v]) => (
                  <div key={k} style={{ background:"var(--bg)", borderRadius:"var(--r)", padding:"10px 12px" }}>
                    <div style={{ fontSize:".62rem", color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:2 }}>{k}</div>
                    <div style={{ fontWeight:700, fontSize:".85rem" }}>{v}</div>
                  </div>
                ))}
              </div>

              {/* Score visualization */}
              <div style={{ background:"var(--bg)", borderRadius:"var(--r)", padding:"14px", marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontWeight:700, fontSize:".88rem" }}>Ocena kierowcy</span>
                  <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.1rem", color:sel.score>=90?"var(--ok)":sel.score>=75?"var(--warn)":"var(--err)" }}>{sel.score}%</span>
                </div>
                <div style={{ height:10, background:"var(--border)", borderRadius:5 }}>
                  <div style={{ height:"100%", width:`${sel.score}%`, background:sel.score>=90?"var(--ok)":sel.score>=75?"var(--warn)":"var(--err)", borderRadius:5 }} />
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:6, fontSize:".68rem", color:"var(--muted)" }}>
                  {["Czas jazdy","Ekonomia","Bezpieczeństwo","Terminowość"].map(c => <span key={c}>{c}</span>)}
                </div>
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                <button className="btn btn-p btn-fw" onClick={() => { toast(`Dzwonię do ${sel.name}...`,"info"); setSel(null); }}>📞 Zadzwoń</button>
                <button className="btn btn-s btn-fw" onClick={() => { toast(t("drv_sms_msg"),"success"); setSel(null); }}>📱 Wyślij SMS</button>
                <button className="btn btn-s btn-fw" onClick={() => { toast(t("drv_report_msg"),"info"); setSel(null); }}>📊 Raport</button>
                <button className="btn btn-g btn-fw" onClick={() => { toast(t("drv_route_msg"),"success"); setSel(null); }}>🗺️ Pokaż trasę</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
