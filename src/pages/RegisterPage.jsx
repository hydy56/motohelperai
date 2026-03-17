// src/pages/RegisterPage.jsx
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth, useLang, useToast } from "../contexts/index.jsx";
import { useForm } from "../hooks/index.js";
import { Field, LangSwitcher } from "../components/ui/index.jsx";

const PLANS = [
  { id: "Free",     price: "0 zł",   feats: ["1 pojazd", "3 VIN/mies.", "Parking"],          featured: false },
  { id: "Premium",  price: "29 zł",  feats: ["Unlimited", "OBD", "AI valuation"],             featured: true },
  { id: "Business", price: "199 zł", feats: ["Workshop panel", "Fleet GPS", "Smart SMS"],     featured: false },
];

function Stepper({ step, labels }) {
  return (
    <div className="stepper">
      {labels.map((label, i) => (
        <div key={i} className="step-item">
          <div className="sdw">
            <div className={`sdot${step === i + 1 ? " on" : step > i + 1 ? " done" : ""}`}>
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span className={`slbl${step === i + 1 ? " on" : ""}`}>{label}</span>
          </div>
          {i < labels.length - 1 && <div className={`sline${step > i + 1 ? " done" : ""}`} />}
        </div>
      ))}
    </div>
  );
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();
  const { t }  = useLang();
  const [step,    setStep]    = useState(1);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState({});

  const validate1 = v => ({
    firstName: !v.firstName ? t("reg_err_fn") : "",
    lastName:  !v.lastName  ? t("reg_err_ln") : "",
    email:     !v.email     ? t("reg_err_e")  : !/\S+@\S+\.\S+/.test(v.email) ? t("reg_err_ei") : "",
    password:  !v.password  ? t("reg_err_p")  : v.password.length < 8 ? t("reg_err_pl") : "",
    confirm:   v.confirm !== v.password ? t("reg_err_c") : "",
  });

  const validate2 = v => ({
    make:  !v.make  ? t("reg_err_mk")  : "",
    model: !v.model ? t("reg_err_mo")  : "",
    year:  !v.year  ? t("reg_err_y")   : "",
    plate: !v.plate ? t("reg_err_pl2") : "",
  });

  const form1 = useForm({ firstName: "", lastName: "", email: "", password: "", confirm: "" }, validate1);
  const form2 = useForm({ make: "", model: "", year: "", plate: "", vin: "" }, validate2);

  const handleStep1 = form1.submit(async values => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    setUserData(values);
    setStep(2);
  });

  const handleStep2 = form2.submit(async values => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    setUserData(d => ({ ...d, vehicle: values }));
    setStep(3);
  });

  const finish = async plan => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    login({ name: `${userData.firstName} ${userData.lastName}`, email: userData.email, plan });
    toast(t("reg_ok"), "success");
    navigate("/dashboard");
  };

  const steps = [t("reg_step1"), t("reg_step2"), t("reg_step3")];

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-top">
          <button className="auth-back" onClick={() => step > 1 ? setStep(s => s - 1) : navigate("/")}>
            ← {t("log_back").replace("← ", "")}
          </button>
          <div className="auth-logo-t">MOTO<span>HELPER</span><sub>AI</sub></div>
          <h1 className="auth-title">{t("reg_title")}</h1>
          <p className="auth-sub">
            {t("reg_have")}{" "}
            <a href="#" onClick={e => { e.preventDefault(); navigate("/login"); }}>{t("reg_login")}</a>
          </p>
        </div>

        <div className="auth-body">
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
            <LangSwitcher />
          </div>

          <Stepper step={step} labels={steps} />

          {/* STEP 1 — Account */}
          {step === 1 && (
            <form className="auth-form" onSubmit={handleStep1} noValidate>
              <div className="fr">
                <Field label={t("reg_first")} name="firstName" form={form1} placeholder="Jan" />
                <Field label={t("reg_last")}  name="lastName"  form={form1} placeholder="Kowalski" />
              </div>
              <Field label={t("reg_email")} name="email"    type="email"    form={form1} placeholder="jan@example.com" icon="✉️" />
              <Field label={t("reg_pw")}    name="password" type="password" form={form1} placeholder={t("reg_pwh")} />
              <Field label={t("reg_conf")}  name="confirm"  type="password" form={form1} placeholder={t("reg_conf_ph")} />
              <button type="submit" className="btn btn-p btn-fw btn-lg" disabled={loading}>
                {loading ? t("reg_s1load") : t("reg_s1btn")}
              </button>
            </form>
          )}

          {/* STEP 2 — Vehicle */}
          {step === 2 && (
            <form className="auth-form" onSubmit={handleStep2} noValidate>
              <div style={{ marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: ".9rem" }}>{t("reg_s2title")}</div>
                <p style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("reg_s2sub")}</p>
              </div>
              <div className="fr">
                <Field label={t("reg_make")}  name="make"  form={form2} placeholder="BMW" />
                <Field label={t("reg_model")} name="model" form={form2} placeholder="3 Series" />
              </div>
              <div className="fr">
                <Field label={t("reg_year")}  name="year"  form={form2} placeholder="2019" />
                <Field label={t("reg_plate")} name="plate" form={form2} placeholder="KR 12345" />
              </div>
              <div className="fg">
                <label className="fl">{t("reg_vin")}</label>
                <input className="fi" value={form2.values.vin} onChange={e => form2.set("vin", e.target.value)} placeholder={t("av_vin_ph")} />
              </div>
              <button type="submit" className="btn btn-p btn-fw btn-lg" disabled={loading}>
                {loading ? t("reg_s2load") : t("reg_s2btn")}
              </button>
              <button type="button" className="btn btn-g btn-fw" onClick={() => setStep(3)}>
                {t("reg_s2skip")}
              </button>
            </form>
          )}

          {/* STEP 3 — Plan */}
          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ marginBottom: 4 }}>
                <div style={{ fontWeight: 600, fontSize: ".9rem" }}>{t("reg_s3title")}</div>
                <p style={{ fontSize: ".82rem", color: "var(--muted)" }}>{t("reg_s3sub")}</p>
              </div>
              {PLANS.map(p => (
                <button
                  key={p.id}
                  onClick={() => finish(p.id)}
                  disabled={loading}
                  style={{
                    background:    p.featured ? "var(--blue)" : "white",
                    border:        `2px solid ${p.featured ? "var(--blue)" : "var(--border)"}`,
                    borderRadius:  "var(--r)",
                    padding:       "14px 18px",
                    cursor:        "pointer",
                    textAlign:     "left",
                    fontFamily:    "var(--fb)",
                    transition:    "all var(--tr)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: ".95rem", color: p.featured ? "white" : "var(--text)" }}>
                      {p.id}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: ".85rem", color: p.featured ? "rgba(255,255,255,.8)" : "var(--blue)" }}>
                      {p.price}/mies.
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {p.feats.map(f => (
                      <span key={f} style={{ fontSize: ".72rem", color: p.featured ? "rgba(255,255,255,.7)" : "var(--muted)" }}>
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
              {loading && (
                <p style={{ textAlign: "center", color: "var(--muted)", fontSize: ".85rem" }}>
                  {t("reg_loading")}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
