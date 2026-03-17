// src/pages/OBDPage.jsx — Diagnostyka OBD-II live + kody błędów
import { useState, useEffect } from "react";
import { useToast, useLang } from "../contexts/index.jsx";
import { Rv } from "../components/ui/index.jsx";
import { OBD_CODES, OBD_LIVE, VEHICLES } from "../data/mock.js";



function GaugeBar({ value, min, max, status }) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const color = status === "warn" ? "var(--warn)" : status === "danger" ? "var(--err)" : "var(--ok)";
  return (
    <div style={{ height:6, background:"var(--border)", borderRadius:3, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${pct}%`, background:color, borderRadius:3, transition:"width .5s ease" }} />
    </div>
  );
}

export default function OBDPage() {
  const toast = useToast();
  const { t } = useLang();
  const SEV = {
    high:   { label: t("obd_sev_high"),   bg:"var(--err-bg)",  fg:"var(--err)",  icon:"🔴" },
    medium: { label: t("obd_sev_medium"), bg:"var(--warn-bg)", fg:"var(--warn)", icon:"🟡" },
    low:    { label: t("obd_sev_low"),    bg:"var(--blue-lt)", fg:"var(--blue)", icon:"🔵" },
  };
  const [tab, setTab] = useState("live");
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [liveData, setLiveData] = useState(OBD_LIVE);
  const [selCode, setSelCode] = useState(null);

  // Simulate live data updates
  useEffect(() => {
    if (!connected) return;
    const id = setInterval(() => {
      setLiveData(prev => prev.map(p => ({
        ...p,
        value: String((parseFloat(p.value) + (Math.random() - 0.5) * 0.5 * (parseFloat(p.value) * 0.02)).toFixed(p.unit === "RPM" ? 0 : 1))
      })));
    }, 2000);
    return () => clearInterval(id);
  }, [connected]);

  const handleConnect = async () => {
    setConnecting(true);
    await new Promise(r => setTimeout(r, 2000));
    setConnecting(false);
    setConnected(true);
    toast(t("obd_conn_ok"), "success");
  };

  const clearCode = (code) => {
    toast(`Kod ${code} usunięty — wykonaj jazdę testową`, "success");
    setSelCode(null);
  };

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Diagnostyka OBD-II 🔌</h1>
          <p className="pg-sub">Dane na żywo · Kody błędów · Odczyt czujników</p>
        </div>
        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px", background:connected?"var(--ok-bg)":"var(--err-bg)", borderRadius:100, border:`1px solid ${connected?"var(--ok)":"var(--err)"}` }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:connected?"var(--ok)":"var(--err)", animation:connected?"pulse 2s infinite":"none" }} />
            <span style={{ fontSize:".72rem", fontWeight:700, color:connected?"var(--ok)":"var(--err)" }}>{connected ? t("obd_connected") : t("obd_disconnected")}</span>
          </div>
          {!connected && (
            <button className="btn btn-p btn-sm" onClick={handleConnect} disabled={connecting}>
              {connecting ? t("obd_connecting") : t("obd_connect")}
            </button>
          )}
        </div>
      </div>

      {/* VEHICLE SELECT */}
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {VEHICLES.map(v => (
          <div key={v.id} style={{ background:"white", border:"1.5px solid var(--border)", borderRadius:"var(--r)", padding:"7px 14px", fontSize:".8rem", fontWeight:600, color:"var(--mid)" }}>
            {v.make} {v.model} · {v.plate}
            {v.alerts.some(a => a.type==="danger") && <span style={{ marginLeft:6, color:"var(--err)" }}>⚠️</span>}
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display:"flex", gap:4, background:"var(--bg2)", padding:4, borderRadius:"var(--r)", marginBottom:24, width:"fit-content" }}>
        {[["live","📡 Dane live"],["codes","⚠️ Kody błędów ("+OBD_CODES.length+")"],["sensors","📊 Czujniki"]].map(([id,lb]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            background:tab===id?"white":"transparent", color:tab===id?"var(--blue)":"var(--muted)",
            border:"none", borderRadius:8, padding:"8px 14px", fontFamily:"var(--fb)",
            fontWeight:600, fontSize:".8rem", cursor:"pointer", transition:"all var(--tr)",
            boxShadow:tab===id?"var(--sh-sm)":"none"
          }}>{lb}</button>
        ))}
      </div>

      {/* TAB: LIVE DATA */}
      {tab === "live" && (
        <div>
          {!connected && (
            <div style={{ textAlign:"center", padding:"40px 20px", background:"var(--bg2)", borderRadius:"var(--rl)", border:"2px dashed var(--border)", marginBottom:20 }}>
              <div style={{ fontSize:"3rem", marginBottom:12 }}>🔌</div>
              <div style={{ fontWeight:700, fontSize:"1rem", marginBottom:8 }}>Brak połączenia z OBD</div>
              <p style={{ color:"var(--muted)", fontSize:".85rem", marginBottom:16, maxWidth:360, margin:"0 auto 16px" }}>
                Potrzebujesz adaptera OBD-II (ELM327 Bluetooth/WiFi, ok. 50–150 zł). Podłącz do złącza OBD pod deską rozdzielczą.
              </p>
              <button className="btn btn-p" onClick={handleConnect} disabled={connecting}>
                {connecting ? "⏳ Łączę z pojazdem..." : "🔌 Połącz z OBD"}
              </button>
            </div>
          )}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:12 }}>
            {liveData.map((p, i) => (
              <Rv key={p.param} delay={Math.min(i%4+1,4)}>
                <div style={{ background:"white", borderRadius:"var(--rl)", padding:"14px 16px", border:`1.5px solid ${p.status==="warn"?"var(--warn)":"var(--border)"}`, boxShadow:"var(--sh-sm)" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                    <div>
                      <div style={{ fontSize:".66rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".05em", marginBottom:3 }}>{p.param}</div>
                      <div style={{ display:"flex", alignItems:"baseline", gap:4 }}>
                        <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.4rem", color:p.status==="warn"?"var(--warn)":p.status==="danger"?"var(--err)":"var(--text)" }}>
                          {connected ? p.value : "—"}
                        </span>
                        <span style={{ fontSize:".75rem", color:"var(--muted)" }}>{p.unit}</span>
                      </div>
                    </div>
                    <span style={{ fontSize:"1.2rem" }}>{p.icon}</span>
                  </div>
                  {connected && <GaugeBar value={parseFloat(p.value)} min={p.min} max={p.max} status={p.status} />}
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:4 }}>
                    <span style={{ fontSize:".62rem", color:"var(--muted)" }}>{p.min} {p.unit}</span>
                    <span style={{ fontSize:".62rem", color:"var(--muted)" }}>{p.max} {p.unit}</span>
                  </div>
                </div>
              </Rv>
            ))}
          </div>
        </div>
      )}

      {/* TAB: ERROR CODES */}
      {tab === "codes" && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {OBD_CODES.map((c, i) => {
            const s = SEV[c.severity];
            return (
              <Rv key={c.code} delay={i+1}>
                <div style={{ background:"white", borderRadius:"var(--rl)", border:`1.5px solid ${s.fg}40`, boxShadow:"var(--sh-sm)", overflow:"hidden" }}>
                  <div style={{ padding:"14px 18px", display:"flex", gap:14, alignItems:"flex-start", cursor:"pointer" }}
                       onClick={() => setSelCode((selCode && selCode.code)===c.code ? null : c)}>
                    <div style={{ width:42, height:42, borderRadius:10, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem", flexShrink:0 }}>{s.icon}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:3 }}>
                        <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:".95rem", color:s.fg }}>{c.code}</span>
                        <span style={{ background:s.bg, color:s.fg, fontSize:".62rem", fontWeight:700, padding:"2px 8px", borderRadius:100 }}>{s.label}</span>
                        <span style={{ fontSize:".72rem", color:"var(--muted)" }}>{c.vehicle}</span>
                      </div>
                      <div style={{ fontWeight:600, fontSize:".85rem", marginBottom:2 }}>{c.system}</div>
                      <div style={{ fontSize:".78rem", color:"var(--muted)" }}>{c.desc}</div>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      <div style={{ fontWeight:700, color:"var(--blue)", fontSize:".85rem" }}>{c.cost}</div>
                      <div style={{ fontSize:".68rem", color:"var(--muted)" }}>szacowany koszt</div>
                    </div>
                  </div>
                  {(selCode && selCode.code) === c.code && (
                    <div style={{ padding:"0 18px 16px", borderTop:"1px solid var(--border)" }}>
                      <div style={{ background:"var(--bg)", borderRadius:"var(--r)", padding:"12px 14px", margin:"12px 0", fontSize:".82rem" }}>
                        <strong>Zalecana akcja:</strong><br />{c.action}
                      </div>
                      <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                        <button className="btn btn-p btn-sm" onClick={() => toast("Szukam warsztatu...","info")}>🔧 Zarezerwuj naprawę</button>
                        <button className="btn btn-s btn-sm" onClick={() => toast("Zapytanie wysłane do mechanika","success")}>💬 Zapytaj mechanika</button>
                        <button className="btn btn-g btn-sm" onClick={() => clearCode(c.code)}>🗑️ Usuń kod</button>
                      </div>
                    </div>
                  )}
                </div>
              </Rv>
            );
          })}
          <button className="btn btn-s" style={{ alignSelf:"flex-start" }} onClick={() => toast("Skanowanie zakończone — brak nowych kodów","success")}>
            🔍 Skanuj ponownie
          </button>
        </div>
      )}

      {/* TAB: SENSORS HISTORY */}
      {tab === "sensors" && (
        <div>
          <div style={{ background:"var(--bg2)", borderRadius:"var(--rl)", padding:"20px", border:"1px solid var(--border)", textAlign:"center" }}>
            <div style={{ fontSize:"2.5rem", marginBottom:8 }}>📈</div>
            <div style={{ fontWeight:700, marginBottom:4 }}>Wykresy czujników — Premium</div>
            <p style={{ fontSize:".82rem", color:"var(--muted)", maxWidth:360, margin:"0 auto 16px" }}>
              Historia odczytów czujników z ostatnich 30 dni, wykresy trendów i anomalie. Dostępne w planie Premium i Business.
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:8, maxWidth:500, margin:"0 auto" }}>
              {["Temp. silnika","Napięcie","Obroty","Ciśnienie oleju"].map(s => (
                <div key={s} style={{ background:"white", borderRadius:"var(--r)", padding:"10px", border:"1px solid var(--border)" }}>
                  <div style={{ height:40, background:"linear-gradient(to right, var(--blue-lt), var(--blue-md))", borderRadius:6, marginBottom:6 }} />
                  <div style={{ fontSize:".72rem", fontWeight:600, color:"var(--mid)" }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PULSE ANIMATION */}
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }`}</style>
    </div>
  );
}
