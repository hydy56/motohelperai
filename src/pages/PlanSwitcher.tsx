// src/pages/PlanSwitcher.tsx
// Modal przełączania pakietów: Kierowca / Mechanik / Flota
import { useNavigate } from "react-router-dom";
import { useAuth, useToast, useLang } from "../contexts/index.tsx";

export default function PlanSwitcher() {
  const navigate = useNavigate();
  const { user, switchPlan } = useAuth();
  const toast = useToast();
  const { t } = useLang();

  const PLANS = [
    {
      id: "Free", role: "customer", icon: "👤", color: "#6882A3", bg: "#F5F8FE", border: "#D0DFF5",
      name: t("p1n"), subtitle: t("plan_sw_sub_free"), price: t("p1p"), per: t("p1per"), badge: null,
      feats: [t("p1f1"), t("p1f2"), t("p1f3")],
    },
    {
      id: "Premium", role: "customer", icon: "★", color: "#1A6FD4", bg: "#E8F1FB", border: "#1A6FD4",
      name: t("p2n"), subtitle: t("plan_sw_sub_premium"), price: t("p2p"), per: t("p2per"), badge: t("price_popular"),
      feats: [t("p2f1"), t("p2f2"), t("p2f3"), t("p2f4")],
    },
    {
      id: "Business", role: "mechanic", icon: "🔧", color: "#0F4FA0", bg: "#EEF4FF", border: "#0F4FA0",
      name: t("p3n"), subtitle: t("plan_sw_sub_business"), price: t("p3p"), per: t("p3per"), badge: t("plan_sw_badge_business"),
      feats: [t("plan_sw_feat_1"), t("plan_sw_feat_2"), t("plan_sw_feat_3"), t("plan_sw_feat_4")],
    },
    {
      id: "Fleet", role: "fleet", icon: "🚛", color: "#0A2D6B", bg: "#E8EEF8", border: "#0A2D6B",
      name: t("plan_sw_name_fleet"), subtitle: t("plan_sw_sub_fleet"), price: t("plan_sw_price_fleet"), per: t("plan_sw_per_fleet"), badge: t("plan_sw_badge_fleet"),
      feats: [t("plan_sw_fleet_feat_1"), t("plan_sw_fleet_feat_2"), t("plan_sw_fleet_feat_3"), t("plan_sw_fleet_feat_4"), t("plan_sw_fleet_feat_5"), t("plan_sw_fleet_feat_6"), t("plan_sw_fleet_feat_7")],
    },
  ];

  const close = () => navigate('/dashboard');

  const handle = (plan) => {
    switchPlan(plan.id);
    toast(`${t("plan_sw_switched")} ${plan.name}`, "success");
    close();
  };

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && close()}>
      <div className="modal" style={{ maxWidth: 700, borderRadius: 20 }} role="dialog" aria-modal="true">
        <div className="modal-hd" style={{ background: "linear-gradient(135deg,#0A2D6B,#1A6FD4)", borderRadius: "20px 20px 0 0" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: "1.1rem", color: "white", fontFamily: "var(--fd)" }}>Change plan</div>
            <div style={{ fontSize: ".78rem", color: "rgba(255,255,255,.65)", marginTop: 2 }}>
              Current: <strong style={{ color: "white" }}>{(user && user.plan)}</strong>
            </div>
          </div>
          <button className="modal-x" onClick={close} style={{ color: "rgba(255,255,255,.7)", fontSize: "1.4rem" }}>×</button>
        </div>

        <div className="modal-bd" style={{ padding: 16, display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 12 }}>
          {PLANS.map(plan => {
            const active = (user && user.plan) === plan.id;
            return (
              <div key={plan.id} onClick={() => !active && handle(plan)}
                style={{ border: "2px solid " + (active ? plan.color : plan.border), borderRadius: 16,
                  background: active ? plan.bg : "white", padding: "18px 16px",
                  cursor: active ? "default" : "pointer", transition: "all .2s", position: "relative" }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.12)"; }}}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                {plan.badge && <div style={{ position: "absolute", top: -10, right: 14, background: plan.color, color: "white", fontSize: ".62rem", fontWeight: 700, padding: "2px 10px", borderRadius: 100, letterSpacing: ".06em" }}>{plan.badge}</div>}
                {active && <div style={{ position: "absolute", top: -10, left: 14, background: "#16A34A", color: "white", fontSize: ".62rem", fontWeight: 700, padding: "2px 10px", borderRadius: 100 }}>✓ {t("plan_sw_active")}</div>}

                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: plan.bg, border: "1.5px solid " + plan.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>
                    {plan.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: ".95rem", color: plan.color, fontFamily: "var(--fd)" }}>{plan.name}</div>
                    <div style={{ fontSize: ".72rem", color: "var(--muted)" }}>{plan.subtitle}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 800, fontSize: "1.1rem", color: plan.color, fontFamily: "var(--fd)" }}>{plan.price}</div>
                    <div style={{ fontSize: ".65rem", color: "var(--muted)" }}>{plan.per}</div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: active ? 0 : 12 }}>
                  {plan.feats.map(f => (
                    <div key={f} style={{ display: "flex", gap: 6, fontSize: ".78rem", color: "var(--text)", alignItems: "flex-start" }}>
                      <span style={{ color: plan.color, fontWeight: 700, flexShrink: 0 }}>✓</span><span>{f}</span>
                    </div>
                  ))}
                </div>

                {!active && (
                  <div style={{ background: plan.color, color: "white", borderRadius: 8, padding: "8px 0", textAlign: "center", fontSize: ".82rem", fontWeight: 700 }}>
                    {t("plan_sw_switch")} {plan.name} →
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border)", background: "var(--bg)", fontSize: ".75rem", color: "var(--muted)", textAlign: "center" }}>
          {t("plan_sw_note")}
        </div>
      </div>
    </div>
  );
}
