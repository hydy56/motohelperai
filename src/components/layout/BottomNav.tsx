// src/components/layout/BottomNav.tsx
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth, useLang } from "../../contexts/index.tsx";

const NAV = {
  customer: [
    { href: "/dashboard", icon: "🏠", label: "nav_home" },
    { href: "/garage",    icon: "🚗", label: "nav_garage", badge: true },
    { href: "/vin",       icon: "🔍", label: "nav_vin" },
    { href: "/history",   icon: "📋", label: "hist_title" },
    { href: "/profile",   icon: "👤", label: "nav_profile" },
  ],
};

export default function BottomNav({ alertCount = 3 }: { alertCount?: number }) {
  const { user }   = useAuth();
  const { t }      = useLang();
  const navigate   = useNavigate();
  const location   = useLocation();

  const role  = (user && user.role) || "customer";
  const items = NAV[role] || NAV.customer;
  const currentPath = location.pathname;

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Nawigacja mobilna">
      {items.map(item => (
        <button
          key={item.href}
          className={`bn-item${currentPath === item.href ? " on" : ""}`}
          onClick={() => navigate(item.href)}
          aria-current={currentPath === item.href ? "page" : undefined}
        >
          <span className="bn-icon" aria-hidden="true">{item.icon}</span>
          <span className="bn-label">{t(item.label)}</span>
          {item.badge && currentPath !== item.href && alertCount > 0 && (
            <span className="bn-dot" />
          )}
        </button>
      ))}
    </nav>
  );
}
