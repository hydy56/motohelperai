// src/pages/ProfilePage.tsx
import { useState } from "react";
import { useAuth, useLang, useToast } from "../contexts/index.tsx";
import { useForm } from "../hooks/index.ts";
import { Field, Toggle } from "../components/ui/index.tsx";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const { t }  = useLang();
  const [tab,    setTab]    = useState("data");
  const [notifs, setNotifs] = useState({
    email: true, sms: false, push: true,
    service: true, insurance: false, news: false,
  });

  const pfForm = useForm({
    firstName: (user && user.name ? user.name.split(" ")[0] : "") || "",
    lastName:  (user && user.name ? user.name.split(" ")[1] : "") || "",
    email:     (user && user.email) || "",
    phone:     "",
  });

  const initials = user?.name ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "";

  const tabs = [
    ["data",     "👤", t("tab_data")],
    ["security", "🔒", t("tab_security")],
    ["notifs",   "🔔", t("tab_notif")],
    ["sub",      "💳", t("tab_sub")],
  ];

  const notifRows = [
    ["email",     "n_email",   "n_email_s"],
    ["sms",       "n_sms",     "n_sms_s"],
    ["service",   "n_service", "n_service_s"],
    ["insurance", "n_ins",     "n_ins_s"],
    ["news",      "n_news",    "n_news_s"],
  ];

  const payments = [
    [t("p1_desc"), t("p1_date")],
    [t("p2_desc"), t("p2_date")],
    [t("p3_desc"), t("p3_date")],
  ];

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("prof_title")}</h1>
          <p className="pg-sub">{t("prof_sub")}</p>
        </div>
      </div>

      <div className="profile-grid">
        {/* ASIDE */}
        <aside>
          <div className="p-aside">
            <div className="p-av-big">{initials}</div>
            <div className="p-name">{(user && user.name)}</div>
            <div className="p-em">{(user && user.email)}</div>

            <div className="plan-card">
              <div className="pl-lbl">{t("plan_active")}</div>
              <div className="pl-name">{(user && user.plan)}</div>
              <div className="pl-exp">{t("plan_renewal")}</div>
            </div>

            <nav className="p-menu">
              {tabs.map(([id, ic, lb]) => (
                <button
                  key={id}
                  className={`p-mi${tab === id ? " on" : ""}`}
                  onClick={() => setTab(id)}
                  aria-current={tab === id ? "true" : undefined}
                >
                  <span>{ic}</span>{lb}
                </button>
              ))}
              <div style={{ height: 1, background: "var(--border)", margin: "6px 0" }} />
              <button className="p-mi" style={{ color: "var(--err)" }} onClick={() => { logout(); toast(t("logout_ok"), "success"); }}>
                <span>🚪</span>{t("logout")}
              </button>
            </nav>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* ── TAB: DATA ── */}
          {tab === "data" && (
            <div className="card">
              <div className="card-hd"><span className="card-ttl">{t("tab_data")}</span></div>
              <div className="card-bd">
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div className="fr">
                    <Field label={t("p_first")} name="firstName" form={pfForm} />
                    <Field label={t("p_last")}  name="lastName"  form={pfForm} />
                  </div>
                  <Field label={t("p_email")} name="email" type="email" form={pfForm} />
                  <Field label={t("p_phone")} name="phone" type="tel"   form={pfForm} placeholder={t("p_ph")} />
                  <button
                    className="btn btn-p"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => toast(t("p_saved"), "success")}
                  >
                    {t("p_save")}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB: SECURITY ── */}
          {tab === "security" && (
            <div className="card">
              <div className="card-hd"><span className="card-ttl">{t("tab_security")}</span></div>
              <div className="card-bd">
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div className="fg"><label className="fl">{t("s_old_pw")}</label><input type="password" className="fi" placeholder="••••••" /></div>
                  <div className="fg"><label className="fl">{t("s_new_pw")}</label><input type="password" className="fi" placeholder="Min. 8" /></div>
                  <div className="fg"><label className="fl">{t("s_conf_pw")}</label><input type="password" className="fi" placeholder="••••••" /></div>
                  <button className="btn btn-p" style={{ alignSelf: "flex-start" }} onClick={() => toast(t("s_changed"), "success")}>
                    {t("s_change")}
                  </button>
                  <div style={{ height: 1, background: "var(--border)" }} />
                  <div className="s-row">
                    <div className="s-row-i"><h4>{t("s_2fa")}</h4><p>{t("s_2fa_sub")}</p></div>
                    <Toggle
                      checked={notifs.push}
                      onChange={v => { setNotifs(n => ({ ...n, push: v })); toast(v ? t("s_2fa_on") : t("s_2fa_off"), "success"); }}
                      label="2FA"
                    />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 8, fontSize: ".88rem" }}>{t("s_sess")}</div>
                    {[["Chrome · Windows", "✅ online"], ["Safari · iPhone", "2 days ago"]].map(([device, time]) => (
                      <div key={device} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                        <div>
                          <div style={{ fontSize: ".85rem", fontWeight: 500 }}>{device}</div>
                          <div style={{ fontSize: ".72rem", color: "var(--muted)" }}>{time}</div>
                        </div>
                        <button className="btn btn-g btn-sm" onClick={() => toast(t("s_ended"), "success")}>{t("s_end")}</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── TAB: NOTIFICATIONS ── */}
          {tab === "notifs" && (
            <div className="card">
              <div className="card-hd"><span className="card-ttl">{t("tab_notif")}</span></div>
              <div className="card-bd">
                {notifRows.map(([key, labelKey, subKey]) => (
                  <div key={key} className="s-row">
                    <div className="s-row-i">
                      <h4>{t(labelKey)}</h4>
                      <p>{t(subKey)}</p>
                    </div>
                    <Toggle
                      checked={notifs[key]}
                      onChange={v => {
                        setNotifs(n => ({ ...n, [key]: v }));
                        toast(`${t(labelKey)} ${v ? t("n_on") : t("n_off")}`, "success");
                      }}
                      label={t(labelKey)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── TAB: SUBSCRIPTION ── */}
          {tab === "sub" && (
            <div className="card">
              <div className="card-hd"><span className="card-ttl">{t("tab_sub")}</span></div>
              <div className="card-bd">
                <div className="plan-card" style={{ marginBottom: 16 }}>
                  <div className="pl-lbl">{t("sub_plan")}</div>
                  <div className="pl-name">{(user && user.plan)} — 29 zł/mies.</div>
                  <div className="pl-exp">{t("sub_next")}</div>
                </div>
                <div style={{ fontWeight: 600, marginBottom: 8, fontSize: ".88rem" }}>{t("sub_hist")}</div>
                {payments.map(([desc, date]) => (
                  <div key={date} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize: ".85rem", fontWeight: 500 }}>{desc}</div>
                      <div style={{ fontSize: ".72rem", color: "var(--muted)" }}>{date}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, fontSize: ".88rem" }}>29,00 zł</div>
                      <span className="badge b-green">{t("sub_paid")}</span>
                    </div>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                  <button className="btn btn-s" onClick={() => toast(t("sub_change_t"), "info")}>{t("sub_change")}</button>
                  <button className="btn btn-d" onClick={() => toast(t("sub_cancel_t"), "warning")}>{t("sub_cancel")}</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
