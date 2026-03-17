// src/pages/NotificationsPage.tsx
import { useState } from "react";
import { useToast, useLang } from "../contexts/index.tsx";
import { NOTIFICATIONS } from "../data/mock.ts";

const TYPE_STYLE = {
  danger:  { bg:"var(--err-bg)",  fg:"var(--err)",  border:"var(--err)" },
  warning: { bg:"var(--warn-bg)", fg:"var(--warn)", border:"var(--warn)" },
  success: { bg:"var(--ok-bg)",   fg:"var(--ok)",   border:"var(--ok)" },
  info:    { bg:"var(--blue-lt)", fg:"var(--blue)", border:"var(--blue)" },
};

const CATS = { all:"Wszystkie", obd:"OBD", service:"Serwis", insurance:"Ubezpieczenie", booking:"Rezerwacje", ai:"AI", savings:"Oszczędności" };

export default function NotificationsPage() {
  const toast = useToast();
  const { t } = useLang();
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const [cat, setCat] = useState("all");

  const unread = notifs.filter(n => !n.read).length;
  const filtered = cat === "all" ? notifs : notifs.filter(n => n.cat === cat);

  const markRead = id => setNotifs(prev => prev.map(n => n.id === id ? {...n, read:true} : n));
  const markAll  = () => { setNotifs(prev => prev.map(n => ({...n, read:true}))); toast(t("notif_marked"),"success"); };
  const deleteN  = id => setNotifs(prev => prev.filter(n => n.id !== id));

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Powiadomienia 🔔</h1>
          <p className="pg-sub">{unread > 0 ? `${unread} nieprzeczytanych` : t("notif_all_read")}</p>
        </div>
        {unread > 0 && (
          <button className="btn btn-s btn-sm" onClick={markAll}>✓ Przeczytaj wszystkie</button>
        )}
      </div>

      {/* CATEGORY FILTER */}
      <div style={{ display:"flex", gap:6, marginBottom:20, flexWrap:"wrap" }}>
        {Object.entries(CATS).map(([id, lb]) => {
          const count = id === "all" ? notifs.filter(n=>!n.read).length : notifs.filter(n=>n.cat===id&&!n.read).length;
          return (
            <button key={id} onClick={() => setCat(id)} style={{
              background:cat===id?"var(--blue)":"white", color:cat===id?"white":"var(--mid)",
              border:`1.5px solid ${cat===id?"var(--blue)":"var(--border)"}`, borderRadius:"var(--r)",
              padding:"6px 12px", fontFamily:"var(--fb)", fontWeight:600, fontSize:".78rem",
              cursor:"pointer", transition:"all var(--tr)", display:"flex", alignItems:"center", gap:5
            }}>
              {lb}
              {count > 0 && (
                <span style={{ background:cat===id?"rgba(255,255,255,.25)":"var(--err)", color:cat===id?"white":"white", fontSize:".6rem", fontWeight:700, padding:"1px 5px", borderRadius:100, minWidth:16, textAlign:"center" }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* NOTIFICATIONS LIST */}
      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:40, color:"var(--muted)" }}>
            <div style={{ fontSize:"2.5rem", marginBottom:8 }}>🎉</div>
            <div style={{ fontWeight:600 }}>Brak powiadomień w tej kategorii</div>
          </div>
        )}
        {filtered.map(n => {
          const s = TYPE_STYLE[n.type];
          return (
            <div
              key={n.id}
              style={{ background:n.read?"white":"#FAFCFF", borderRadius:"var(--rl)", border:`1.5px solid ${n.read?"var(--border)":s.border+"60"}`, padding:"14px 18px", display:"flex", gap:12, alignItems:"flex-start", boxShadow:n.read?"none":"var(--sh-sm)", transition:"all .2s" }}
              onClick={() => markRead(n.id)}
            >
              <div style={{ width:36, height:36, borderRadius:9, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem", flexShrink:0 }}>
                {n.icon}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
                  <span style={{ fontWeight:700, fontSize:".88rem", color:n.read?"var(--text)":s.fg }}>{n.title}</span>
                  {!n.read && <span style={{ width:7, height:7, borderRadius:"50%", background:"var(--blue)", flexShrink:0, display:"inline-block" }} />}
                </div>
                <div style={{ fontSize:".78rem", color:"var(--muted)", marginBottom:3 }}>{n.msg}</div>
                <div style={{ fontSize:".68rem", color:"var(--muted)" }}>{n.time}</div>
              </div>
              <button
                onClick={e => { e.stopPropagation(); deleteN(n.id); }}
                style={{ background:"none", border:"none", color:"var(--muted)", cursor:"pointer", padding:4, fontSize:".9rem", flexShrink:0, opacity:.5, transition:"opacity .2s" }}
                onMouseEnter={e => e.currentTarget.style.opacity="1"}
                onMouseLeave={e => e.currentTarget.style.opacity=".5"}
              >✕</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
