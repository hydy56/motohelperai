// src/pages/Dashboard.tsx — role-aware dashboard
import { useNavigate } from "react-router-dom";
import { useAuth, useLang, useToast } from "../contexts/index.tsx";
import { Rv } from "../components/ui/index.tsx";
import { ALERTS, FLEET_TRUCKS, WORKSHOP_ORDERS } from "../data/mock.ts";

const ALERT_BG  = { warning:"var(--warn-bg)", danger:"var(--err-bg)", info:"var(--blue-lt)", success:"var(--ok-bg)" };
const ALERT_CLS = { warning:"b-yellow",       danger:"b-red",         info:"b-blue",         success:"b-green" };

// ─── CUSTOMER DASHBOARD ───────────────────────────────────────────────────────
function CustomerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const { t } = useLang();
  const firstName = (user && user.name ? user.name.split(" ")[0] : "");

  const stats = [
    { label:t("stat_vehicles"), value:"3",        icon:"🚗", change:"↑ +1" },
    { label:t("stat_alerts"),   value:"4",        icon:"⚠️", change:"↑ +2" },
    { label:t("stat_savings"),  value:"1 240 zł", icon:"💰", change:"↓ -12%" },
    { label:t("stat_repairs"),  value:"12",       icon:"🔧", change:"✓" },
  ];

  const quickActions = [
    ["🔍","VIN Check","vin"],["🅿️","Parking","parking"],["🔧","Serwis","booking"],
    ["💰","Sprzedaj","sell"],["📋","Historia","history"],["📊","Raporty","analytics"],
    ["🔌","OBD","obd"],["⛽","Paliwo","fuel"],["📋","Ubezpiecz.","insurance"],["💬","Czat","chat"],["🧾","Faktury","invoices"],["🔔","Powiadom.","notifications"],
  ];

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("dash_hi")}, {firstName} 👋</h1>
          <p className="pg-sub">{t("dash_sub")}</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => navigate("/vin")}>{t("dash_vin_btn")}</button>
      </div>
      <div className="stats-grid">
        {stats.map((s,i) => (
          <Rv key={i} delay={i+1}>
            <div className="sc">
              <div className="sc-top"><span className="sc-lbl">{s.label}</span><div className="sc-ic">{s.icon}</div></div>
              <div className="sc-val">{s.value}</div>
              <div className="sc-chg">{s.change}</div>
            </div>
          </Rv>
        ))}
      </div>
      <div className="dash-grid">
        <Rv>
          <div className="card">
            <div className="card-hd">
              <span className="card-ttl">{t("alerts_title")}</span>
              <button className="btn btn-g btn-sm" onClick={() => toast(t("marked_toast"),"success")}>{t("mark_all")}</button>
            </div>
            <div className="card-bd" style={{ padding:"6px 20px" }}>
              {ALERTS.map(alert => (
                <div key={alert.id} className="a-item">
                  <div className="a-ic" style={{ background:ALERT_BG[alert.type] }}>{alert.icon}</div>
                  <div style={{ flex:1 }}>
                    <div className="a-ttl">{alert.title}</div>
                    <div className="a-msg">{alert.msg}</div>
                    <div className="a-time">{alert.time}</div>
                  </div>
                  <span className={`badge ${ALERT_CLS[alert.type]}`}>{alert.type}</span>
                </div>
              ))}
            </div>
          </div>
        </Rv>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <Rv>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">{t("qa_title")}</span></div>
              <div className="card-bd">
                <div className="qa-grid">
                  {quickActions.map(([ic,lb,vw]) => (
                    <button key={lb} className="qa-btn" onClick={() => navigate(`/${vw}`)}>
                      <span className="qa-ic">{ic}</span>
                      <span className="qa-lb">{lb}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Rv>
          <Rv>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">{t("plan_title")}</span></div>
              <div className="card-bd">
                <div className="plan-card">
                  <div className="pl-lbl">{t("plan_active")}</div>
                  <div className="pl-name">{(user && user.plan)}</div>
                  <div className="pl-exp">{t("plan_renewal")}</div>
                </div>
                <button className="btn btn-s btn-fw" style={{ marginTop:12 }} onClick={() => navigate("/plan")}>
                  🔄 Zmień pakiet / rolę
                </button>
              </div>
            </div>
          </Rv>
        </div>
      </div>
    </div>
  );
}

// ─── MECHANIC DASHBOARD ───────────────────────────────────────────────────────
function MechanicDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const today = WORKSHOP_ORDERS.filter(o => o.status !== "done").length;
  const done  = WORKSHOP_ORDERS.filter(o => o.status === "done").length;
  const rev   = WORKSHOP_ORDERS.filter(o => o.status==="done").reduce((s,o)=>s+o.price,0);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Dzień dobry, {(user && user.name ? user.name.split(" ")[0] : "")} 🔧</h1>
          <p className="pg-sub">Panel warsztatu · {new Date().toLocaleDateString("pl")}</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => navigate("/workshop")}>Otwórz panel →</button>
      </div>

      <div className="stats-grid">
        {[
          ["🔧","Aktywne zlecenia", today,       "var(--blue)"],
          ["✅","Zakończone dziś",  done,         "var(--ok)"],
          ["💰","Przychód",         rev+" zł",    "var(--blue-dk)"],
          ["⏱️","Śr. czas naprawy", "2h 14min",  "var(--warn)"],
        ].map(([ic,lb,val,col],i) => (
          <Rv key={i} delay={i+1}>
            <div className="sc">
              <div className="sc-top"><span className="sc-lbl">{lb}</span><div className="sc-ic">{ic}</div></div>
              <div className="sc-val" style={{ color:col }}>{val}</div>
            </div>
          </Rv>
        ))}
      </div>

      <div className="dash-grid">
        <Rv>
          <div className="card">
            <div className="card-hd">
              <span className="card-ttl">Aktywne zlecenia</span>
              <button className="btn btn-p btn-sm" onClick={() => navigate("/workshop")}>Wszystkie</button>
            </div>
            <div className="card-bd" style={{ padding:"6px 20px" }}>
              {WORKSHOP_ORDERS.filter(o=>o.status!=="done").slice(0,4).map(order => (
                <div key={order.id} className="a-item">
                  <div className="a-ic" style={{ background:order.status==="in_progress"?"var(--blue-lt)":"var(--warn-bg)" }}>
                    {order.status==="in_progress"?"🔧":"⏳"}
                  </div>
                  <div style={{ flex:1 }}>
                    <div className="a-ttl">{order.client}</div>
                    <div className="a-msg">{order.service}</div>
                    <div className="a-time">{order.car} · {order.plate}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontWeight:700, fontSize:".85rem", color:"var(--blue)" }}>{order.price} zł</div>
                    <div style={{ fontSize:".68rem", color:"var(--muted)" }}>{order.eta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Rv>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <Rv>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">Szybkie akcje</span></div>
              <div className="card-bd">
                <div className="qa-grid">
                  {[["🔧","Zlecenia","workshop"],["📷","Photo-App.","workshop"],["📱","SMS SMS","workshop"],["🧾","Faktury","workshop"],["📊","Raporty","workshop"],["⚙️","Ustawienia","profile"]].map(([ic,lb,vw])=>(
                    <button key={lb} className="qa-btn" onClick={() => navigate(`/${vw}`)}>
                      <span className="qa-ic">{ic}</span><span className="qa-lb">{lb}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Rv>
          <Rv>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">Twój pakiet</span></div>
              <div className="card-bd">
                <div style={{ background:"linear-gradient(135deg,#0F4FA0,#0A2D6B)", borderRadius:"var(--r)", padding:"14px 16px" }}>
                  <div style={{ fontSize:".64rem", fontWeight:700, textTransform:"uppercase", letterSpacing:".1em", color:"rgba(255,255,255,.65)", marginBottom:3 }}>AKTYWNY</div>
                  <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:"white" }}>Business — Warsztat</div>
                  <div style={{ fontSize:".72rem", color:"rgba(255,255,255,.6)", marginTop:3 }}>5 mechaników · 199 zł/mies.</div>
                </div>
                <button className="btn btn-s btn-fw" style={{ marginTop:12 }} onClick={() => navigate("/plan")}>🔄 Zmień pakiet</button>
              </div>
            </div>
          </Rv>
        </div>
      </div>
    </div>
  );
}

// ─── FLEET DASHBOARD ──────────────────────────────────────────────────────────
function FleetDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const active  = FLEET_TRUCKS.filter(t => t.status === "ok").length;
  const warn    = FLEET_TRUCKS.filter(t => t.status === "warning").length;
  const broken  = FLEET_TRUCKS.filter(t => t.status === "danger").length;
  const urgent  = FLEET_TRUCKS.filter(t => t.nextService < 500);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Centrum dowodzenia 🚛</h1>
          <p className="pg-sub">Flota · {FLEET_TRUCKS.length} pojazdów · {new Date().toLocaleDateString("pl")}</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => navigate("/fleet")}>Panel floty →</button>
      </div>

      <div className="stats-grid">
        {[
          ["🟢","W trasie",     active,              "var(--ok)"],
          ["🟡","Uwaga",        warn,                "var(--warn)"],
          ["🔴","Awaria",       broken,              "var(--err)"],
          ["⚠️","Pilny serwis", urgent.length,       broken>0?"var(--err)":"var(--warn)"],
        ].map(([ic,lb,val,col],i) => (
          <Rv key={i} delay={i+1}>
            <div className="sc">
              <div className="sc-top"><span className="sc-lbl">{lb}</span><div className="sc-ic">{ic}</div></div>
              <div className="sc-val" style={{ color:col }}>{val}</div>
            </div>
          </Rv>
        ))}
      </div>

      {urgent.length > 0 && (
        <Rv>
          <div style={{ background:"var(--err-bg)", border:"1.5px solid var(--err)", borderRadius:"var(--rl)", padding:"14px 18px", marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ fontSize:"1.4rem" }}>🚨</span>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, color:"var(--err)" }}>Pilny serwis: {urgent.map(t=>t.plate).join(", ")}</div>
              <div style={{ fontSize:".78rem", color:"var(--mid)", marginTop:2 }}>Przeterminowany lub za mniej niż 500 km</div>
            </div>
            <button className="btn btn-d btn-sm" onClick={() => { toast("Rezerwacja serwisu dla floty","success"); }}>Zarezerwuj</button>
          </div>
        </Rv>
      )}

      <div className="dash-grid">
        <Rv>
          <div className="card">
            <div className="card-hd">
              <span className="card-ttl">Status pojazdów</span>
              <button className="btn btn-p btn-sm" onClick={() => navigate("/fleet")}>Mapa GPS →</button>
            </div>
            <div className="card-bd" style={{ padding:"6px 20px" }}>
              {FLEET_TRUCKS.map(truck => (
                <div key={truck.id} className="a-item">
                  <div className="a-ic" style={{ background:truck.status==="ok"?"var(--ok-bg)":truck.status==="warning"?"var(--warn-bg)":"var(--err-bg)" }}>
                    {truck.status==="ok"?"🟢":truck.status==="warning"?"🟡":"🔴"}
                  </div>
                  <div style={{ flex:1 }}>
                    <div className="a-ttl">{truck.make} {truck.model} — {truck.plate}</div>
                    <div className="a-msg">📍 {truck.route}</div>
                    <div className="a-time">👤 {truck.driver} · {truck.cargo}</div>
                  </div>
                  <div style={{ fontSize:".72rem", color:"var(--muted)", textAlign:"right" }}>
                    {truck.km} km
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Rv>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <Rv>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">Szybkie akcje</span></div>
              <div className="card-bd">
                <div className="qa-grid">
                  {[["🚛","Flota","fleet"],["🗺️","Mapa","fleet"],["🔧","Serwis","booking"],["📊","Raporty","fleet"],["👤","Kierowcy","fleet"],["⚙️","Ustawienia","profile"]].map(([ic,lb,vw])=>(
                    <button key={lb} className="qa-btn" onClick={() => navigate(`/${vw}`)}>
                      <span className="qa-ic">{ic}</span><span className="qa-lb">{lb}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Rv>
          <Rv>
            <div className="card">
              <div className="card-hd"><span className="card-ttl">Twój pakiet</span></div>
              <div className="card-bd">
                <div style={{ background:"linear-gradient(135deg,#0A2D6B,#0F4FA0)", borderRadius:"var(--r)", padding:"14px 16px" }}>
                  <div style={{ fontSize:".64rem", fontWeight:700, textTransform:"uppercase", letterSpacing:".1em", color:"rgba(255,255,255,.65)", marginBottom:3 }}>AKTYWNY</div>
                  <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:"white" }}>Fleet — Ciężarówki</div>
                  <div style={{ fontSize:".72rem", color:"rgba(255,255,255,.6)", marginTop:3 }}>50 pojazdów · 499 zł/mies.</div>
                </div>
                <button className="btn btn-s btn-fw" style={{ marginTop:12 }} onClick={() => navigate("/plan")}>🔄 Zmień pakiet</button>
              </div>
            </div>
          </Rv>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT DASHBOARD ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const { user } = useAuth();
  const role = (user && user.role) || "customer";

  if (role === "mechanic") return <MechanicDashboard />;
  if (role === "fleet")    return <FleetDashboard />;
  return <CustomerDashboard />;
}
