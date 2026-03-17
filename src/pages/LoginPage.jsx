// src/pages/LoginPage.jsx
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth, useLang, useToast } from "../contexts/index.jsx";
import { useForm } from "../hooks/index.js";
import { Field, LangSwitcher } from "../components/ui/index.jsx";
import { PLANS } from "../data/mock.js";

// Demo accounts for quick role switching
const DEMO = [
  { icon:"🚗", label:"Kierowca (Premium)", plan:"Premium", role:"customer" },
  { icon:"🔧", label:"Mechanik (Business)", plan:"Business", role:"mechanic" },
  { icon:"🚛", label:"Dyspozytor (Fleet)",  plan:"Fleet",    role:"fleet" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();
  const { t } = useLang();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = v => ({
    email:    !v.email    ? t("log_err_e1") : !/\S+@\S+\.\S+/.test(v.email) ? t("log_err_e2") : "",
    password: !v.password ? t("log_err_p1") : v.password.length < 6 ? t("log_err_p2") : "",
  });

  const form = useForm({ email:"", password:"", remember:false }, validate);

  const handleSubmit = form.submit(async values => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    login({ name:"Kamil Nowak", email:values.email, plan:"Premium", role:"customer" });
    toast(t("log_ok"), "success");
    navigate("/dashboard");
  });

  const loginAs = async (demo) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    login({ name:"Kamil Nowak", email:"demo@motohelper.pl", plan:demo.plan, role:demo.role });
    toast(`Zalogowano jako ${demo.label}`, "success");
    if (demo.role === "fleet")    navigate("/fleet");
    else if (demo.role === "mechanic") navigate("/workshop");
    else navigate("/dashboard");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-top">
          <button className="auth-back" onClick={() => navigate("/")}>{t("log_back")}</button>
          <div className="auth-logo-t">MOTO<span>HELPER</span><sub>AI</sub></div>
          <h1 className="auth-title">{t("log_title")}</h1>
          <p className="auth-sub">{t("log_no_acc")} <a href="#" onClick={e => { e.preventDefault(); navigate("/register"); }}>{t("log_reg")}</a></p>
        </div>

        <div className="auth-body">
          <div style={{ display:"flex", justifyContent:"flex-end", marginBottom:16 }}>
            <LangSwitcher />
          </div>

          {/* DEMO QUICK LOGIN */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:".72rem", fontWeight:700, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".08em", marginBottom:8 }}>
              🎮 Tryb demo — zaloguj jako:
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {DEMO.map(d => (
                <button
                  key={d.plan}
                  onClick={() => loginAs(d)}
                  disabled={loading}
                  style={{
                    background:"var(--bg)", border:"1.5px solid var(--border)",
                    borderRadius:"var(--r)", padding:"9px 14px",
                    display:"flex", alignItems:"center", gap:10,
                    fontFamily:"var(--fb)", fontSize:".82rem", fontWeight:600,
                    cursor:"pointer", transition:"all var(--tr)", textAlign:"left",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor="var(--blue)"; e.currentTarget.style.background="var(--blue-lt)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.background="var(--bg)"; }}
                >
                  <span style={{ fontSize:"1.1rem" }}>{d.icon}</span>
                  <span>{d.label}</span>
                  <span style={{ marginLeft:"auto", color:"var(--blue)", fontSize:".72rem" }}>Wejdź →</span>
                </button>
              ))}
            </div>
          </div>

          <div className="divider" style={{ margin:"14px 0" }}>{t("log_or")} email</div>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <Field label={t("log_email")} name="email" type="email" form={form} placeholder={t("log_email_ph")} icon="✉️" />
            <div className="fg">
              <label className="fl">{t("log_pw")}</label>
              <div className="iw">
                <input type={showPw?"text":"password"} className={`fi${form.touched.password&&form.errors.password?" err":""}`}
                  value={form.values.password} onChange={e => form.set("password",e.target.value)}
                  onBlur={() => form.blur("password")} placeholder={t("log_pw_ph")} style={{ paddingRight:44 }} />
                <span className="is">
                  <button type="button" className="pw-tog" onClick={() => setShowPw(s=>!s)}>{showPw?"🙈":"👁️"}</button>
                </span>
              </div>
              {form.touched.password&&form.errors.password && <span className="fe">⚠ {form.errors.password}</span>}
            </div>
            <button type="submit" className="btn btn-p btn-fw btn-lg" disabled={loading}>
              {loading ? t("log_loading") : t("log_btn")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
