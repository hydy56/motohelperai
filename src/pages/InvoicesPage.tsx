// src/pages/InvoicesPage.tsx — Faktury i rozliczenia (warsztat + klient)
import { useState } from "react";
import { useAuth, useToast, useLang } from "../contexts/index.tsx";
import { Rv } from "../components/ui/index.tsx";

const INVOICES_WORKSHOP = [
  { id:"FV/2025/042", client:"Jan Kowalski",    date:"15.03.2025", due:"22.03.2025", amount:320,  status:"paid",    items:[{name:"Olej Castrol 5W40",qty:1,price:89},{ name:"Filtr oleju Mann",qty:1,price:35},{name:"Robocizna",qty:1,price:196}] },
  { id:"FV/2025/041", client:"Anna Malinowska", date:"12.03.2025", due:"19.03.2025", amount:150,  status:"paid",    items:[{name:"Diagnostyka OBD",qty:1,price:150}] },
  { id:"FV/2025/040", client:"Maria Nowak",     date:"10.03.2025", due:"17.03.2025", amount:480,  status:"pending", items:[{name:"Klocki Brembo F+R",qty:2,price:180},{name:"Robocizna",qty:1,price:120}] },
  { id:"FV/2025/039", client:"Robert Dąbrowski",date:"05.03.2025", due:"12.03.2025", amount:1200, status:"overdue", items:[{name:"Skrzynia biegów",qty:1,price:900},{name:"Robocizna",qty:1,price:300}] },
  { id:"FV/2025/038", client:"Piotr Wiśniewski",date:"01.03.2025", due:"08.03.2025", amount:280,  status:"paid",    items:[{name:"Serwis klimatyzacji",qty:1,price:180},{name:"Czynnik R134a",qty:1,price:100}] },
];

const INVOICES_CLIENT = [
  { id:"FV/2025/042", workshop:"AutoPro Kraków",    date:"15.03.2025", amount:320,  status:"paid" },
  { id:"FV/2024/218", workshop:"BrakeShop Kraków",  date:"10.01.2025", amount:480,  status:"paid" },
  { id:"FV/2024/101", workshop:"AutoPro Kraków",    date:"22.10.2024", amount:150,  status:"paid" },
  { id:"FV/2024/055", workshop:"Oponeo Serwis",     date:"05.07.2024", amount:200,  status:"paid" },
];



export default function InvoicesPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { t } = useLang();
  const STATUS = {
    paid:    { label: t("inv_status_paid"),    bg:"var(--ok-bg)",   fg:"var(--ok)",   icon:"✅" },
    pending: { label: t("inv_status_pending"), bg:"var(--warn-bg)", fg:"var(--warn)", icon:"⏳" },
    overdue: { label: t("inv_status_overdue"), bg:"var(--err-bg)",  fg:"var(--err)",  icon:"🔴" },
  };
  const isMechanic = (user && user.role) === "mechanic";
  const invoices = isMechanic ? INVOICES_WORKSHOP : INVOICES_CLIENT;
  const [sel, setSel] = useState(null);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? invoices : invoices.filter(i => i.status === filter);
  const total = filtered.reduce((s,i)=>s+i.amount,0);
  const overdue = invoices.filter(i=>i.status==="overdue");

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">Faktury 🧾</h1>
          <p className="pg-sub">{isMechanic ? "Rozliczenia · Należności · VAT" : "Historia płatności za serwisy"}</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {isMechanic && <button className="btn btn-p btn-sm" onClick={() => toast(t("inv_new_soon"),"info")}>➕ Nowa faktura</button>}
          <button className="btn btn-s btn-sm" onClick={() => toast(t("inv_export_msg"),"info")}>📄 Eksport</button>
        </div>
      </div>

      {/* OVERDUE ALERT */}
      {isMechanic && overdue.length > 0 && (
        <div style={{ background:"var(--err-bg)", border:"1.5px solid var(--err)", borderRadius:"var(--rl)", padding:"14px 18px", marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:"1.3rem" }}>⚠️</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, color:"var(--err)" }}>{overdue.length} faktura{overdue.length>1?"y":""} po terminie!</div>
            <div style={{ fontSize:".78rem", color:"var(--mid)" }}>{overdue.map(i=>`${i.client} — ${i.amount} zł`).join(" | ")}</div>
          </div>
          <button className="btn btn-d btn-sm" onClick={() => toast(t("inv_reminder_msg"),"success")}>Wyślij przypomnienie</button>
        </div>
      )}

      {/* STATS */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:12, marginBottom:24 }}>
        {(isMechanic ? [
          ["🧾","Wszystkich",     invoices.length,                                                            "var(--blue)"],
          ["✅","Opłaconych",     invoices.filter(i=>i.status==="paid").length,                               "var(--ok)"],
          ["⏳", t("inv_status_pending"),       invoices.filter(i=>i.status==="pending").length,                            "var(--warn)"],
          ["💰","Łączna wartość", invoices.reduce((s,i)=>s+i.amount,0).toLocaleString("pl")+" zł",           "var(--blue-dk)"],
          ["⚠️","Zaległości",     invoices.filter(i=>i.status==="overdue").reduce((s,i)=>s+i.amount,0).toLocaleString("pl")+" zł", "var(--err)"],
        ] : [
          ["🧾","Faktury",      invoices.length,                                                       "var(--blue)"],
          ["💰","Łączny koszt", invoices.reduce((s,i)=>s+i.amount,0).toLocaleString("pl")+" zł",      "var(--blue-dk)"],
          ["📅","Ostatnia",     (invoices[0] && invoices[0].date) || "—",                                              "var(--mid)"],
        ]).map(([ic,lb,val,col]) => (
          <div key={lb} style={{ background:"white", borderRadius:"var(--rl)", padding:"14px 16px", border:"1px solid var(--border)", boxShadow:"var(--sh-sm)" }}>
            <div style={{ fontSize:".65rem", fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:5 }}>{lb}</div>
            <div style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span>{ic}</span>
              <span style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1rem", color:col }}>{val}</span>
            </div>
          </div>
        ))}
      </div>

      {/* FILTER */}
      <div style={{ display:"flex", gap:6, marginBottom:20, flexWrap:"wrap" }}>
        {["all","paid","pending","overdue"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ background:filter===f?"var(--blue)":"white", color:filter===f?"white":"var(--mid)", border:`1.5px solid ${filter===f?"var(--blue)":"var(--border)"}`, borderRadius:"var(--r)", padding:"6px 14px", fontFamily:"var(--fb)", fontWeight:600, fontSize:".78rem", cursor:"pointer", transition:"all var(--tr)" }}>
            {f==="all"?"Wszystkie":(STATUS[f] && STATUS[f].label)}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.map((inv, i) => {
          const s = STATUS[inv.status];
          return (
            <Rv key={inv.id} delay={Math.min(i%4+1,4)}>
              <div onClick={() => isMechanic && setSel(inv)} style={{ background:"white", borderRadius:"var(--rl)", border:`1.5px solid ${inv.status==="overdue"?"var(--err)":"var(--border)"}`, padding:"14px 18px", display:"flex", gap:14, alignItems:"center", cursor:isMechanic?"pointer":"default", boxShadow:"var(--sh-sm)", transition:"all var(--tr)" }}>
                <div style={{ width:40, height:40, borderRadius:10, background:"var(--blue-lt)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem", flexShrink:0 }}>🧾</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
                    <span style={{ fontFamily:"var(--fd)", fontWeight:700, fontSize:".82rem", color:"var(--blue)" }}>{inv.id}</span>
                    <span style={{ background:s.bg, color:s.fg, fontSize:".62rem", fontWeight:700, padding:"2px 7px", borderRadius:100 }}>{s.icon} {s.label}</span>
                  </div>
                  <div style={{ fontSize:".82rem", fontWeight:600, marginBottom:1 }}>{isMechanic ? inv.client : inv.workshop}</div>
                  <div style={{ fontSize:".72rem", color:"var(--muted)" }}>📅 {inv.date}{inv.due ? ` · Termin: ${inv.due}` : ""}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:"1.1rem", color:"var(--blue)" }}>{inv.amount.toLocaleString("pl")} zł</div>
                  <div style={{ display:"flex", gap:4, marginTop:6, justifyContent:"flex-end" }}>
                    <button className="btn btn-s btn-sm" onClick={e => { e.stopPropagation(); toast("Pobieranie PDF...","info"); }}>📄 PDF</button>
                    {inv.status === "pending" && isMechanic && (
                      <button className="btn btn-p btn-sm" onClick={e => { e.stopPropagation(); toast("Płatność oznaczona","success"); }}>✅ Opłacona</button>
                    )}
                  </div>
                </div>
              </div>
            </Rv>
          );
        })}
      </div>

      {/* INVOICE DETAIL MODAL */}
      {sel && (
        <div className="overlay" onClick={e => e.target===e.currentTarget && setSel(null)}>
          <div className="modal">
            <div className="modal-hd">
              <span className="modal-ttl">🧾 {sel.id}</span>
              <button className="modal-x" onClick={() => setSel(null)}>×</button>
            </div>
            <div className="modal-bd">
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
                {[["Klient",sel.client],["Data wystawienia",sel.date],["Termin płatności",sel.due],["Status",(STATUS[sel.status] && STATUS[sel.status].label)]].map(([k,v]) => (
                  <div key={k} style={{ background:"var(--bg)", borderRadius:"var(--r)", padding:"10px 12px" }}>
                    <div style={{ fontSize:".62rem", color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginBottom:2 }}>{k}</div>
                    <div style={{ fontWeight:700, fontSize:".85rem" }}>{v}</div>
                  </div>
                ))}
              </div>
              {sel.items && (
                <div style={{ marginBottom:16 }}>
                  <div style={{ fontWeight:700, fontSize:".82rem", marginBottom:8 }}>Pozycje faktury:</div>
                  {sel.items.map((item, i) => (
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:"1px solid var(--border)", fontSize:".82rem" }}>
                      <span>{item.name} × {item.qty}</span>
                      <span style={{ fontWeight:700 }}>{(item.price*item.qty).toLocaleString("pl")} zł</span>
                    </div>
                  ))}
                  <div style={{ display:"flex", justifyContent:"space-between", paddingTop:8, fontWeight:800, fontSize:".9rem" }}>
                    <span>Razem</span>
                    <span style={{ color:"var(--blue)" }}>{sel.amount.toLocaleString("pl")} zł</span>
                  </div>
                </div>
              )}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                <button className="btn btn-p btn-fw" onClick={() => { toast(t("inv_download_msg"),"info"); setSel(null); }}>📄 Pobierz PDF</button>
                <button className="btn btn-s btn-fw" onClick={() => { toast(t("inv_sent_msg"),"success"); setSel(null); }}>📧 Wyślij email</button>
                {sel.status !== "paid" && <button className="btn btn-g btn-fw" onClick={() => { toast(t("inv_paid_msg"),"success"); setSel(null); }}>✅ Oznacz jako opłacona</button>}
                <button className="btn btn-g btn-fw" onClick={() => { toast(t("inv_remind_msg"),"success"); setSel(null); }}>🔔 Przypomnij</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
