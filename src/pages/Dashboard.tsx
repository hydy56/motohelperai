// src/pages/Dashboard.tsx — main user dashboard
import { useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/index.ts";
import { useNavigate } from "react-router-dom";
import { useAuth, useLang, useToast } from "../contexts/index.tsx";
import { Rv } from "../components/ui/index.tsx";
import { getMockVehicles, getMockAlerts } from "../data/mock.ts";

const ALERT_BG = {
  warning: "var(--warn-bg)",
  danger:  "var(--err-bg)",
  info:    "var(--blue-lt)",
  success: "var(--ok-bg)",
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const { t } = useLang();

  const firstName = useMemo(() => (user?.name.split(" ")[0] ?? ""), [user]);

  const [vehicles] = useLocalStorage("mh_vehicles", getMockVehicles());

  type AlertState = ReturnType<typeof getMockAlerts>[number] & { read: boolean };
  const [alerts, setAlerts] = useLocalStorage<AlertState[]>("mh_alerts", getMockAlerts().map(a => ({ ...a, read: false })));
  const unread = useMemo(() => alerts.filter(a => !a.read).length, [alerts]);

  const stats = useMemo(() => [
    { label: t("stat_vehicles"), value: String(vehicles.length), icon: "\u{1F697}" },
    { label: t("stat_alerts"),   value: String(unread), icon: "\u26A0\uFE0F" },
    { label: t("stat_savings"),  value: "€1,240", icon: "\u{1F4B0}" },
  ], [t, vehicles.length, unread]);

  const quickActions = useMemo(() => [
    ["\u{1F697}", t("nav_garage"), "/garage"],
    ["\u{1F50D}", t("nav_vin"), "/vin"],
    ["\u{1F4D1}", t("hist_title"), "/history"],
    ["\u{1F464}", t("prof_title"), "/profile"],
  ], [t]);

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("dash_hi")}, {firstName} {'👋'}</h1>
          <p className="pg-sub">{t("dash_sub")}</p>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => navigate("/vin")}>{t("dash_vin_btn")}</button>
      </div>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <Rv key={i} delay={i + 1}>
            <div className="sc">
              <div className="sc-top">
                <span className="sc-lbl">{s.label}</span>
                <div className="sc-ic">{s.icon}</div>
              </div>
              <div className="sc-val">{s.value}</div>
            </div>
          </Rv>
        ))}
      </div>

      <div className="dash-grid">
        <Rv>
          <div className="card">
            <div className="card-hd">
              <span className="card-ttl">{t("alerts_title")}</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  className="btn btn-g btn-sm"
                  onClick={() => {
                    setAlerts(alerts.map(a => ({ ...a, read: true })));
                    toast(t("marked_toast"), "success");
                  }}
                >
                  {t("mark_all")}
                </button>
              </div>
            </div>
            <div className="card-bd" style={{ padding: "6px 20px" }}>
              {alerts.map(alert => (
                <div
                  key={alert.id}
                  className="a-item"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    background: "#f9fafb",
                    borderRadius: 12,
                    boxShadow: alert.read ? "none" : "0 2px 8px 0 rgba(0,0,0,0.04)",
                    border: `1.5px solid ${ALERT_BG[alert.type]}`,
                    marginBottom: 14,
                    padding: "14px 18px",
                    opacity: alert.read ? 0.6 : 1,
                    transition: "box-shadow .2s, opacity .2s"
                  }}
                >
                  <div
                    className="a-ic"
                    style={{
                      background: ALERT_BG[alert.type],
                      color: alert.type === "danger" ? "#fff" : "#222",
                      fontSize: "1.5rem",
                      borderRadius: "50%",
                      width: 40,
                      height: 40,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 1px 4px 0 rgba(0,0,0,0.07)",
                      flexShrink: 0
                    }}
                  >
                    {alert.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: ".98rem", color: "#222", marginBottom: 2, display: "flex", alignItems: "center", gap: 8 }}>
                      {alert.title}
                      {alert.type === "danger" && <span style={{ background: "#ef4444", color: "#fff", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Critical</span>}
                      {alert.type === "warning" && <span style={{ background: "#facc15", color: "#222", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Warning</span>}
                      {alert.type === "info" && <span style={{ background: "#38bdf8", color: "#fff", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Info</span>}
                      {alert.type === "success" && <span style={{ background: "#22c55e", color: "#fff", borderRadius: 6, fontSize: ".7rem", padding: "2px 7px", marginLeft: 6 }}>Success</span>}
                    </div>
                    <div style={{ fontSize: ".93rem", color: "#444", marginBottom: 4, wordBreak: "break-word" }}>{alert.msg}</div>
                    <div style={{ fontSize: ".78rem", color: "#888" }}>{alert.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Rv>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Rv>
            <div className="card">
              <div className="card-hd">
                <span className="card-ttl">{t("qa_title")}</span>
              </div>
              <div className="card-bd">
                <div className="qa-grid">
                  {quickActions.map(([ic, lb, vw]) => (
                    <button key={lb} className="qa-btn" onClick={() => navigate(vw as string)}>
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
              <div className="card-hd">
                <span className="card-ttl">{t("plan_title")}</span>
              </div>
              <div className="card-bd">
                <div className="plan-card">
                  <div className="pl-lbl">{t("plan_active")}</div>
                  <div className="pl-name">{user?.plan}</div>
                  <div className="pl-exp">{t("plan_renewal")}</div>
                </div>
                <button className="btn btn-s btn-fw" style={{ marginTop: 12 }} onClick={() => navigate("/plan")}>{t("plan_change")}</button>
              </div>
            </div>
          </Rv>
        </div>
      </div>
    </div>
  );
}
