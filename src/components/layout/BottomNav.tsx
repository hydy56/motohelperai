// src/components/layout/BottomNav.tsx
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/index.tsx";

const NAV = {
  customer: [
    { href: "/dashboard", icon: "🏠", label: "Start" },
    { href: "/garage",    icon: "🚗", label: "Garaż", badge: true },
    { href: "/vin",       icon: "🔍", label: "VIN" },
    { href: "/history",   icon: "📋", label: "Historia" },
    { href: "/profile",   icon: "👤", label: "Profil" },
  ],
};

export default function BottomNav({ alertCount = 3 }: { alertCount?: number }) {
  const { user }   = useAuth();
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
          <span className="bn-label">{item.label}</span>
          {item.badge && currentPath !== item.href && alertCount > 0 && (
            <span className="bn-dot" />
          )}
        </button>
      ))}
    </nav>
  );
}
