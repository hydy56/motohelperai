// src/pages/NotificationsPage.tsx
import { useMemo } from "react";
import { useLocalStorage } from "../hooks/index.ts";
import { useLang, useToast } from "../contexts/index.tsx";
import { getMockAlerts } from "../data/mock.ts";

export default function NotificationsPage() {
  const { t } = useLang();
  const toast = useToast();

  const [notifications, setNotifications] = useLocalStorage("mh_notifications", getMockAlerts());
  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    toast(t("marked_toast"), "success");
  };

  const toggleRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  return (
    <div className="inner">
      <div className="pg-hd">
        <div>
          <h1 className="pg-ttl">{t("notif_title")}</h1>
          <p className="pg-sub">{t("notif_sub")}</p>
        </div>
        <button className="btn btn-s btn-sm" onClick={markAllRead} disabled={unreadCount === 0}>
          {t("notif_mark_all")}
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {notifications.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: "var(--muted)" }}>
            {t("notif_empty")}
          </div>
        )}

        {notifications.map(notification => (
          <div
            key={notification.id}
            className="card"
            style={{ opacity: notification.read ? 0.7 : 1, borderLeft: notification.read ? "1px solid var(--border)" : "4px solid var(--blue)", cursor: "pointer" }}
            onClick={() => toggleRead(notification.id)}
          >
            <div className="card-bd" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: ".92rem" }}>{notification.title}</div>
                <div style={{ fontSize: ".8rem", color: "var(--muted)" }}>{notification.msg}</div>
              </div>
              <div style={{ textAlign: "right", fontSize: ".75rem", color: "var(--muted)" }}>
                {notification.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
