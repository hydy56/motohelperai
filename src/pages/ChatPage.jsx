// src/pages/ChatPage.jsx — Czat z mechanikiem
import { useState, useRef, useEffect } from "react";
import { useAuth, useToast, useLang } from "../contexts/index.jsx";
import { MECHANICS, CHAT_HISTORY } from "../data/mock.js";

const AI_REPLIES = [
  "Rozumiem problem. Na podstawie kodu P0401 sugeruję sprawdzenie zaworu EGR i uszczelnienia rury wydechowej.",
  "Koszt naprawy zazwyczaj wynosi 200–600 zł, w zależności od warsztatu i modelu auta.",
  "Czy auto ma inne objawy — drgania silnika, zwiększone spalanie?",
  "Mogę umówić Cię na wizytę jutro o 9:00 — czy odpowiada Ci ten termin?",
  "Sprawdziłem dostępność części — Mahle EGR dostępny od ręki, cena ok. 280 zł.",
  "Polecam nie odkładać tej naprawy — może wpłynąć na wynik przeglądu technicznego.",
];

export default function ChatPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { t } = useLang();
  const [selMechanic, setSelMechanic] = useState(MECHANICS[0]);
  const [messages, setMessages] = useState(CHAT_HISTORY[1]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [view, setView] = useState("list"); // list | chat
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = async () => {
    if (!input.trim()) return;
    const txt = input.trim();
    setInput("");
    setMessages(prev => [...prev, { id:Date.now(), from:"user", text:txt, time:new Date().toLocaleTimeString("pl",{hour:"2-digit",minute:"2-digit"}) }]);
    setTyping(true);
    await new Promise(r => setTimeout(r, 1200 + Math.random()*800));
    setTyping(false);
    const reply = AI_REPLIES[Math.floor(Math.random() * AI_REPLIES.length)];
    setMessages(prev => [...prev, { id:Date.now()+1, from:"mechanic", text:reply, time:new Date().toLocaleTimeString("pl",{hour:"2-digit",minute:"2-digit"}) }]);
  };

  const openChat = (mech) => {
    setSelMechanic(mech);
    setMessages(CHAT_HISTORY[mech.id] || [{ id:1, from:"mechanic", text:`Dzień dobry! Jestem ${mech.name}. W czym mogę pomóc?`, time:"teraz" }]);
    setView("chat");
  };

  // LIST VIEW
  if (view === "list") return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("chat_title")}</h1>
          <p className="pg-sub">{t("chat_sub")}</p>
        </div>
      </div>

      {/* AI Assistant */}
      <div style={{ background:"linear-gradient(135deg,#0A2D6B,#1A6FD4)", borderRadius:"var(--rl)", padding:"20px 22px", marginBottom:20, display:"flex", gap:16, alignItems:"center" }}>
        <div style={{ width:52, height:52, borderRadius:"50%", background:"rgba(255,255,255,.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.6rem", flexShrink:0 }}>🤖</div>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:800, color:"white", fontSize:"1rem", marginBottom:3 }}>MotoHelper AI Assistant</div>
          <div style={{ fontSize:".78rem", color:"rgba(255,255,255,.7)" }}>Natychmiastowe odpowiedzi · Dostępny 24/7 · Diagnostyka OBD</div>
        </div>
        <button onClick={() => openChat({ id:0, name:"MotoHelper AI", avatar:"AI", online:true })} style={{ background:"rgba(255,255,255,.2)", color:"white", border:"1px solid rgba(255,255,255,.3)", borderRadius:"var(--r)", padding:"10px 16px", fontFamily:"var(--fb)", fontWeight:700, fontSize:".82rem", cursor:"pointer" }}>
          Zadaj pytanie →
        </button>
      </div>

      {/* MECHANICS */}
      <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:".8rem", color:"var(--mid)", textTransform:"uppercase", letterSpacing:".08em", marginBottom:12 }}>Twój warsztat — AutoPro Kraków</div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {MECHANICS.map(mech => (
          <div key={mech.id} onClick={() => openChat(mech)} style={{ background:"white", borderRadius:"var(--rl)", border:"1px solid var(--border)", padding:"14px 18px", display:"flex", gap:14, alignItems:"center", cursor:"pointer", boxShadow:"var(--sh-sm)", transition:"all var(--tr)" }}
            onMouseEnter={e => e.currentTarget.style.borderColor="var(--blue)"}
            onMouseLeave={e => e.currentTarget.style.borderColor="var(--border)"}
          >
            <div style={{ position:"relative", flexShrink:0 }}>
              <div style={{ width:46, height:46, borderRadius:"50%", background:"linear-gradient(135deg,var(--blue),var(--blue-dk))", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:800, fontSize:".9rem" }}>{mech.avatar}</div>
              <div style={{ position:"absolute", bottom:1, right:1, width:11, height:11, borderRadius:"50%", background:mech.online?"var(--ok)":"var(--muted)", border:"2px solid white" }} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:".9rem", marginBottom:1 }}>{mech.name}</div>
              <div style={{ fontSize:".72rem", color:"var(--muted)", marginBottom:4 }}>🔧 {mech.specialty}</div>
              <div style={{ fontSize:".75rem", color:"var(--mid)" }}>💬 {mech.lastMsg}</div>
            </div>
            <div style={{ textAlign:"right", flexShrink:0 }}>
              <div style={{ fontSize:".68rem", color:"var(--muted)", marginBottom:4 }}>{mech.lastTime}</div>
              <div style={{ fontSize:".78rem", fontWeight:600 }}>⭐ {mech.rating}</div>
              <div style={{ fontSize:".68rem", color:mech.online?"var(--ok)":"var(--muted)", marginTop:2 }}>{mech.online?"● Online":"○ Offline"}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick questions */}
      <div style={{ marginTop:24 }}>
        <div style={{ fontFamily:"var(--fd)", fontWeight:800, fontSize:".8rem", color:"var(--mid)", textTransform:"uppercase", letterSpacing:".08em", marginBottom:12 }}>Najczęstsze pytania</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:8 }}>
          {["Co oznacza kod P0401?","Kiedy wymienić olej?","Ile kosztuje wymiana klocków?","Jaki olej do BMW 3.0d?","Kiedy wymiana rozrządu?","Czym jest EGR i czy wyłączyć?"].map(q => (
            <button key={q} onClick={() => { openChat(MECHANICS[0]); }} style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:"var(--r)", padding:"10px 14px", textAlign:"left", fontSize:".8rem", fontWeight:600, color:"var(--mid)", cursor:"pointer", transition:"all var(--tr)", fontFamily:"var(--fb)" }}
              onMouseEnter={e => { e.currentTarget.style.background="var(--blue-lt)"; e.currentTarget.style.borderColor="var(--blue)"; }}
              onMouseLeave={e => { e.currentTarget.style.background="var(--bg2)"; e.currentTarget.style.borderColor="var(--border)"; }}
            >💬 {q}</button>
          ))}
        </div>
      </div>
    </div>
  );

  // CHAT VIEW
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 120px)", maxWidth:700, margin:"0 auto" }}>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 20px", background:"white", borderBottom:"1px solid var(--border)", borderRadius:"var(--rl) var(--rl) 0 0", flexShrink:0 }}>
        <button onClick={() => setView("list")} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--blue)", fontWeight:700, fontSize:".85rem" }}>← Wstecz</button>
        <div style={{ width:38, height:38, borderRadius:"50%", background:"linear-gradient(135deg,var(--blue),var(--blue-dk))", display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:800, fontSize:".8rem" }}>{selMechanic.avatar}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:700, fontSize:".9rem" }}>{selMechanic.name}</div>
          <div style={{ fontSize:".7rem", color:selMechanic.online!==false?"var(--ok)":"var(--muted)" }}>{selMechanic.online!==false?"● Online":"○ Offline"}</div>
        </div>
        <button onClick={() => toast("Wywołuję połączenie...","info")} style={{ background:"var(--ok-bg)", border:"1px solid var(--ok)", borderRadius:"var(--r)", padding:"7px 12px", cursor:"pointer", fontSize:".8rem", fontWeight:600, color:"var(--ok)", fontFamily:"var(--fb)" }}>📞 Zadzwoń</button>
      </div>

      {/* Messages */}
      <div style={{ flex:1, overflowY:"auto", padding:"16px", background:"var(--bg)", display:"flex", flexDirection:"column", gap:10 }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display:"flex", justifyContent:msg.from==="user"?"flex-end":"flex-start" }}>
            <div style={{ maxWidth:"75%", background:msg.from==="user"?"var(--blue)":"white", color:msg.from==="user"?"white":"var(--text)", borderRadius:msg.from==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px", padding:"10px 14px", boxShadow:"var(--sh-sm)", fontSize:".85rem", lineHeight:1.5 }}>
              {msg.text}
              <div style={{ fontSize:".62rem", color:msg.from==="user"?"rgba(255,255,255,.6)":"var(--muted)", marginTop:4, textAlign:"right" }}>{msg.time}</div>
            </div>
          </div>
        ))}
        {typing && (
          <div style={{ display:"flex", justifyContent:"flex-start" }}>
            <div style={{ background:"white", borderRadius:"16px 16px 16px 4px", padding:"10px 16px", boxShadow:"var(--sh-sm)", display:"flex", gap:4, alignItems:"center" }}>
              {[0,1,2].map(i => <div key={i} style={{ width:7, height:7, borderRadius:"50%", background:"var(--muted)", animation:`bounce 1.2s ${i*0.2}s infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick chips */}
      <div style={{ padding:"8px 14px", background:"white", borderTop:"1px solid var(--border)", display:"flex", gap:6, overflowX:"auto" }}>
        {["Co oznacza P0401?","Kiedy najszybszy termin?","Jaki koszt naprawy?","Dziękuję!"].map(chip => (
          <button key={chip} onClick={() => setInput(chip)} style={{ background:"var(--blue-lt)", color:"var(--blue)", border:"none", borderRadius:100, padding:"5px 12px", fontSize:".75rem", fontWeight:600, cursor:"pointer", whiteSpace:"nowrap", fontFamily:"var(--fb)" }}>{chip}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding:"12px 14px", background:"white", borderTop:"1px solid var(--border)", borderRadius:"0 0 var(--rl) var(--rl)", display:"flex", gap:8, flexShrink:0 }}>
        <button onClick={() => toast("Załączanie zdjęcia...","info")} style={{ background:"var(--bg2)", border:"1px solid var(--border)", borderRadius:"var(--r)", padding:"0 12px", cursor:"pointer", fontSize:"1rem" }}>📷</button>
        <input
          className="fi"
          style={{ flex:1 }}
          placeholder={t("chat_placeholder")}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key==="Enter" && !e.shiftKey && send()}
        />
        <button onClick={send} disabled={!input.trim()} style={{ background:input.trim()?"var(--blue)":"var(--border)", color:"white", border:"none", borderRadius:"var(--r)", padding:"0 16px", cursor:input.trim()?"pointer":"default", fontWeight:700, fontSize:"1rem", transition:"all var(--tr)" }}>→</button>
      </div>
      <style>{`@keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }`}</style>
    </div>
  );
}
