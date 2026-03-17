// src/pages/ParkingPage.jsx — Parking Finder + nawigacja
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.jsx";
import { Rv } from "../components/ui/index.jsx";
import { PARKING_SPOTS } from "../data/mock.js";



export default function ParkingPage() {
  const toast = useToast();
  const { t } = useLang();
  const STATUS_STYLE = {
    free:    { label: t("park_status_free"),    bg:"var(--ok-bg)",   fg:"var(--ok)",   bar:"var(--ok)" },
    filling: { label: t("park_status_filling"), bg:"var(--warn-bg)", fg:"var(--warn)", bar:"var(--warn)" },
    full:    { label: t("park_status_full"),    bg:"var(--err-bg)",  fg:"var(--err)",  bar:"var(--err)" },
  };
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = PARKING_SPOTS
    .filter(p => filter === "all" || p.status === filter)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Parking Finder 🅿️</h1>
          <p className="pg-sub">Wolne miejsca w czasie rzeczywistym · Kraków centrum</p>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px", background:"var(--ok-bg)", borderRadius:100, border:"1px solid var(--ok)" }}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:"var(--ok)", animation:"pulse 2s infinite" }} />
          <span style={{ fontSize:".72rem", fontWeight:700, color:"var(--ok)" }}>LIVE</span>
        </div>
      </div>

      {/* MOCK MAP */}
      <div style={{ background:"linear-gradient(135deg,#0A2D6B,#1A6FD4)", borderRadius:"var(--rl)", marginBottom:20, overflow:"hidden", height:180, position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", inset:0, display:"grid", gridTemplateColumns:"repeat(8,1fr)", gridTemplateRows:"repeat(4,1fr)", opacity:.1 }}>
          {Array(32).fill(0).map((_,i)=>(<div key={i} style={{ border:"1px solid rgba(255,255,255,.5)" }}/>))}
        </div>
        {/* Mock parking dots */}
        {[{x:20,y:30,status:"free"},{x:45,y:55,status:"filling"},{x:60,y:25,status:"full"},{x:75,y:60,status:"free"},{x:30,y:70,status:"free"},{x:85,y:40,status:"filling"}].map((dot,i) => (
          <div key={i} style={{ position:"absolute", left:`${dot.x}%`, top:`${dot.y}%`, width:14, height:14, borderRadius:"50%", background:dot.status==="free"?"var(--ok)":dot.status==="filling"?"var(--warn)":"var(--err)", border:"2px solid white", boxShadow:"0 2px 8px rgba(0,0,0,.3)", cursor:"pointer" }} />
        ))}
        <div style={{ position:"absolute", left:"50%", top:"50%", transform:"translate(-50%,-50%)", width:20, height:20, borderRadius:"50%", background:"white", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".8rem" }}>📍</div>
        <div style={{ position:"absolute", bottom:10, right:12, background:"rgba(0,0,0,.5)", borderRadius:8, padding:"4px 10px", display:"flex", gap:12 }}>
          {[["var(--ok)", t("park_status_free")],["var(--warn)", t("park_status_filling")],["var(--err)", t("park_status_full")]].map(([c,l]) => (
            <div key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:c }} />
              <span style={{ color:"rgba(255,255,255,.85)", fontSize:".65rem" }}>{l}</span>
            </div>
          ))}
        </div>
        <div style={{ position:"absolute", top:10, left:12, color:"rgba(255,255,255,.6)", fontSize:".72rem" }}>Kraków Stare Miasto — odświeżono 1 min temu</div>
      </div>

      {/* SEARCH + FILTER */}
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        <input
          className="fi"
          placeholder={t("park_search")}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex:1, minWidth:200 }}
        />
        {["all","free","filling","full"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background:filter===f?"var(--blue)":"white", color:filter===f?"white":"var(--mid)",
            border:`1.5px solid ${filter===f?"var(--blue)":"var(--border)"}`, borderRadius:"var(--r)",
            padding:"8px 14px", fontFamily:"var(--fb)", fontWeight:600, fontSize:".78rem",
            cursor:"pointer", transition:"all var(--tr)",
          }}>
            {f==="all" ? t("park_all") : f==="free" ? t("park_free") : f==="filling" ? t("park_filling") : t("park_full")}
          </button>
        ))}
      </div>

      {/* RESULTS */}
      <div style={{ fontSize:".78rem", color:"var(--muted)", marginBottom:12 }}>
        Znaleziono {filtered.length} parkingów · {filtered.filter(p=>p.status!=="full").reduce((s,p)=>s+p.free,0)} wolnych miejsc łącznie
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.map((spot, i) => {
          const s = STATUS_STYLE[spot.status];
          const pct = Math.round((1 - spot.free / spot.total) * 100);
          return (
            <Rv key={spot.id} delay={Math.min(i+1,4)}>
              <div style={{ background:"white", borderRadius:"var(--rl)", border:`1.5px solid ${spot.status==="full"?"var(--err)":spot.status==="filling"?"var(--warn)":"var(--border)"}`, boxShadow:"var(--sh-sm)", overflow:"hidden" }}>
                <div style={{ padding:"14px 18px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                    <div>
                      <div style={{ fontWeight:700, fontSize:".9rem", marginBottom:3 }}>{spot.name}</div>
                      <div style={{ display:"flex", gap:12, fontSize:".75rem", color:"var(--muted)" }}>
                        <span>📍 {spot.dist}</span>
                        <span>🕐 {spot.open}</span>
                        <span>💰 {spot.price}</span>
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.3rem", color:s.fg }}>{spot.free}</div>
                      <div style={{ fontSize:".68rem", color:"var(--muted)" }}>wolnych / {spot.total}</div>
                    </div>
                  </div>
                  {/* Occupancy bar */}
                  <div style={{ marginBottom:10 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:".66rem", color:"var(--muted)", marginBottom:3 }}>
                      <span>Zajętość: {pct}%</span>
                      <span style={{ color:s.fg, fontWeight:700 }}>{s.label}</span>
                    </div>
                    <div style={{ height:6, background:"var(--border)", borderRadius:3 }}>
                      <div style={{ height:"100%", width:`${pct}%`, background:s.bar, borderRadius:3, transition:"width .5s ease" }} />
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button
                      className="btn btn-p btn-sm"
                      style={{ opacity:spot.status==="full" ? .5 : 1 }}
                      disabled={spot.status==="full"}
                      onClick={() => toast(`Nawiguję do: ${spot.name}`,"success")}
                    >
                      🗺️ Nawiguj
                    </button>
                    <button className="btn btn-s btn-sm" onClick={() => toast(`${spot.name} zapisany w ulubionych`,"success")}>
                      ⭐ Zapisz
                    </button>
                    <button className="btn btn-g btn-sm" onClick={() => toast(t("park_reserve_msg"),"info")}>
                      📅 Rezerwuj
                    </button>
                  </div>
                </div>
              </div>
            </Rv>
          );
        })}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }`}</style>
    </div>
  );
}
