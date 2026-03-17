// src/pages/AnalyticsPage.tsx — Raporty i Analityka (customer + fleet)
import { useState } from "react";
import { useAuth, useToast, useLang } from "../contexts/index.tsx";
import { Rv } from "../components/ui/index.tsx";
import { COST_BREAKDOWN, FLEET_TRUCKS, SERVICE_HISTORY, FUEL_LOG } from "../data/mock.ts";

function Bar({ pct, color, label, value }) {
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:".8rem", marginBottom:4 }}>
        <span style={{ fontWeight:600 }}>{label}</span>
        <span style={{ fontWeight:700, color }}>{value}</span>
      </div>
      <div style={{ height:8, background:"var(--border)", borderRadius:4 }}>
        <div style={{ height:"100%", width:`${pct}%`, background:color, borderRadius:4, transition:"width 1s ease" }} />
      </div>
    </div>
  );
}

function MiniStat({ icon, label, value, sub, color = "var(--blue)" }) {
  return (
    <div style={{ background:"white", borderRadius:"var(--rl)", padding:"16px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
      <div style={{ fontSize:".66rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:5 }}>{label}</div>
      <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
        <span>{icon}</span>
        <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.1rem", color }}>{value}</span>
      </div>
      {sub && <div style={{ fontSize:".68rem", color:"var(--muted)" }}>{sub}</div>}
    </div>
  );
}

export default function AnalyticsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { t } = useLang();
  const [period, setPeriod] = useState("3m");
  const isFleet = (user && user.role) === "fleet";

  const MONTHS = ["Sty","Lut","Mar","Kwi","Maj","Cze","Lip","Sie","Wrz","Paź","Lis","Gru"];
  const COST_DATA = [1200,980,1450,1100,1380,1620,890,1240,1560,1380,1190,1420];
  const maxCost = Math.max(...COST_DATA);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{isFleet ? t("analytics_title") : t("analytics_title")}</h1>
          <p className="pg-sub">{t("analytics_sub")}</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <div style={{ display:"flex", gap:4, background:"var(--bg2)", padding:3, borderRadius:"var(--r)" }}>
            {["1m","3m","6m","1r"].map(p => (
              <button key={p} onClick={() => setPeriod(p)} style={{ background:period===p?"white":"transparent", color:period===p?"var(--blue)":"var(--muted)", border:"none", borderRadius:6, padding:"5px 11px", fontFamily:"var(--fb)", fontWeight:700, fontSize:".75rem", cursor:"pointer", transition:"all var(--tr)", boxShadow:period===p?"var(--sh-sm)":"none" }}>{p}</button>
            ))}
          </div>
          <button className="btn btn-s btn-sm" onClick={() => toast(t("analytics_export"),"info")}>{t("analytics_export")}</button>
        </div>
      </div>

      {/* TOP STATS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:12, marginBottom:24 }}>
        {isFleet ? [
          ["🚛","Aktywne pojazdy","5","z 5 w flocie","var(--ok)"],
          ["💰","Koszt floty","12 480 zł","w tym kwartale","var(--blue)"],
          ["⛽","Paliwo łącznie","3 240 L","śr. 648 L/pojazd","var(--warn)"],
          ["🔧","Serwisy","8","łączny koszt 4 200 zł","var(--blue-dk)"],
          ["📍","Łączne km","74 800 km","w tym kwartale","var(--mid)"],
        ] : [
          ["💰","Łączne koszty","3 517 zł","ostatnie 3 miesiące","var(--blue)"],
          ["⛽","Wydatki paliwo","1 457 zł","41% budżetu","var(--warn)"],
          ["🔧","Koszty serwisów","1 600 zł","45% budżetu","var(--blue-dk)"],
          ["💡","Zaoszczędzono","640 zł","vs śr. rynkowa","var(--ok)"],
          ["📈","Wartość floty","148 600 zł","3 pojazdy","var(--mid)"],
        ].map(([ic,lb,val,sub,col]) => (
          <MiniStat key={lb} icon={ic} label={lb} value={val} sub={sub} color={col} />
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:16, marginBottom:16 }}>
        {/* CHART */}
        <Rv>
          <div className="card">
            <div className="card-hd">
              <span className="card-ttl">{t("analytics_chart_title")}</span>
            </div>
            <div className="card-bd">
              <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:120, padding:"0 0 8px" }}>
                {(() => {
                  const sliceFrom = period==="1m"?11:period==="3m"?9:period==="6m"?6:0;
                  const sliced = COST_DATA.slice(sliceFrom);
                  return sliced.map((val, i) => {
                    const pct = (val / maxCost) * 100;
                    const monthLabel = MONTHS[sliceFrom + i] || "";
                    return (
                      <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                        <div style={{ fontSize:".55rem", color:"var(--muted)", fontWeight:600 }}>{val >= 1000 ? (val/1000).toFixed(1)+"k" : val}</div>
                        <div style={{ width:"100%", background:"linear-gradient(to top, var(--blue), var(--blue-lt))", borderRadius:"4px 4px 0 0", height:`${pct}%`, minHeight:4, transition:"height .8s ease" }}
                          onMouseEnter={e => { e.currentTarget.nextSibling.style.opacity="1"; }}
                          onMouseLeave={e => { e.currentTarget.nextSibling.style.opacity="0"; }}
                        />
                        <div style={{ fontSize:".58rem", color:"var(--muted)" }}>{monthLabel}</div>
                      </div>
                    );
                  });
                })()}
              </div>
              <div style={{ borderTop:"1px solid var(--border)", paddingTop:12, marginTop:4, display:"flex", justifyContent:"space-between", fontSize:".78rem" }}>
                <span style={{ color:"var(--muted)" }}>Śr. miesięcznie: <strong style={{ color:"var(--blue)" }}>{Math.round(COST_DATA.reduce((a,b)=>a+b)/12).toLocaleString("pl")} zł</strong></span>
                <span style={{ color:"var(--ok)", fontWeight:600 }}>↓ -8% vs poprzedni kwartał</span>
              </div>
            </div>
          </div>
        </Rv>

        {/* BREAKDOWN */}
        <Rv>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Podział</span></div>
            <div className="card-bd">
              {COST_BREAKDOWN.map(c => (
                <Bar key={c.cat} pct={c.pct} color={c.color} label={`${c.icon} ${c.cat}`} value={`${c.pct}%`} />
              ))}
            </div>
          </div>
        </Rv>
      </div>

      {/* FLEET-SPECIFIC */}
      {isFleet && (
        <Rv>
          <div className="card" style={{ marginBottom:16 }}>
            <div className="card-hd"><span className="card-ttl">Koszty na pojazd — ranking</span></div>
            <div className="card-bd">
              {FLEET_TRUCKS.map((t, i) => {
                const cost = [4200, 3800, 5100, 2900, 6800][i];
                const maxV = 6800;
                return (
                  <div key={t.id} style={{ marginBottom:12, display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:28, height:28, borderRadius:"50%", background:i===4?"var(--err-bg)":i===2?"var(--warn-bg)":"var(--ok-bg)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".75rem", fontWeight:800, color:i===4?"var(--err)":i===2?"var(--warn)":"var(--ok)", flexShrink:0 }}>{i+1}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:".8rem", marginBottom:3 }}>
                        <span style={{ fontWeight:600 }}>{t.make} {t.model} — {t.plate}</span>
                        <span style={{ fontWeight:700, color:i===4?"var(--err)":i===2?"var(--warn)":"var(--blue)" }}>{cost.toLocaleString("pl")} zł</span>
                      </div>
                      <div style={{ height:6, background:"var(--border)", borderRadius:3 }}>
                        <div style={{ height:"100%", width:`${(cost/maxV)*100}%`, background:i===4?"var(--err)":i===2?"var(--warn)":"var(--blue)", borderRadius:3 }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Rv>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {/* SERVICE HISTORY COSTS */}
        <Rv>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Koszty serwisów</span></div>
            <div className="card-bd">
              {SERVICE_HISTORY.map(s => (
                <div key={s.id} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:".8rem", fontWeight:600 }}>{s.service}</div>
                    <div style={{ fontSize:".68rem", color:"var(--muted)" }}>{s.date}</div>
                  </div>
                  <span style={{ fontWeight:700, color:"var(--blue)", fontSize:".85rem" }}>{s.price} zł</span>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", paddingTop:10, marginTop:2, fontWeight:700 }}>
                <span>Razem</span>
                <span style={{ color:"var(--blue)", fontFamily:"var(--fd)", fontSize:"1rem" }}>{SERVICE_HISTORY.reduce((s,r)=>s+r.price,0).toLocaleString("pl")} zł</span>
              </div>
            </div>
          </div>
        </Rv>

        {/* SAVINGS */}
        <Rv>
          <div className="card">
            <div className="card-hd"><span className="card-ttl">Zaoszczędzono dzięki MotoHelperAI</span></div>
            <div className="card-bd">
              {[
                ["🔧","Tańszy serwis vs ASO",   "+420 zł"],
                ["⛽","Optymalne tankowanie",    "+180 zł"],
                ["📋","Negocjacja OC",           "+260 zł"],
                ["🅿️","Parkowanie bez mandatów", "+80 zł"],
                ["💡","Wczesna diagnostyka",     "+340 zł"],
              ].map(([ic,lb,val]) => (
                <div key={lb} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)", alignItems:"center" }}>
                  <span style={{ fontSize:".82rem" }}>{ic} {lb}</span>
                  <span style={{ fontWeight:700, color:"var(--ok)" }}>{val}</span>
                </div>
              ))}
              <div style={{ background:"var(--ok-bg)", borderRadius:"var(--r)", padding:"12px", marginTop:12, textAlign:"center" }}>
                <div style={{ fontSize:".7rem", color:"var(--ok)", fontWeight:700, textTransform:"uppercase", letterSpacing:".06em" }}>Łączne oszczędności</div>
                <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.6rem", color:"var(--ok)" }}>1 280 zł</div>
              </div>
            </div>
          </div>
        </Rv>
      </div>
    </div>
  );
}
