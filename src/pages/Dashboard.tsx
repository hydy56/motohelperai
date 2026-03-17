// src/pages/Dashboard.tsx — main user dashboard
import { useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/index.ts";
import { useNavigate } from "react-router-dom";
import { useAuth, useLang, useToast } from "../contexts/index.tsx";
import { Rv } from "../components/ui/index.tsx";
import { ALERTS, VEHICLES } from "../data/mock.ts";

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

  const [vehicles] = useLocalStorage("mh_vehicles", VEHICLES);

  type AlertState = (typeof ALERTS)[number] & { read: boolean };
  const [alerts, setAlerts] = useLocalStorage<AlertState[]>("mh_alerts", ALERTS.map(a => ({ ...a, read: false })));
  const unread = useMemo(() => alerts.filter(a => !a.read).length, [alerts]);

  const stats = useMemo(() => [
    { label: t("stat_vehicles"), value: String(vehicles.length), icon: "\u{1F697}" },
    { label: t("stat_alerts"),   value: String(unread), icon: "\u26A0\uFE0F" },
    { label: t("stat_savings"),  value: "1 240 zł", icon: "\u{1F4B0}" },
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
            <div className="card-bd" style={{ padding: "6px 20px" }}>
              {alerts.map(alert => (
                <div key={alert.id} className="a-item" style={{ opacity: alert.read ? 0.6 : 1 }}>
                  <div className="a-ic" style={{ background: ALERT_BG[alert.type] }}>{alert.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div className="a-ttl">{alert.title}</div>
                    <div className="a-msg">{alert.msg}</div>
                    <div className="a-time">{alert.time}</div>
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
