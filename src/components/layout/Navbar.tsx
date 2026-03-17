// src/components/layout/Navbar.tsx
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth, useLang } from "../../contexts/index.tsx";
import { useScrolled, useClickOutside } from "../../hooks/index.ts";
import { LangSwitcher } from "../ui/index.tsx";

const ROLE_NAV = {
  customer: [
    ["🏠", "Dashboard",     "/dashboard"],
    ["🚗", "Garaż",         "/garage"],
    ["🔍", "VIN",           "/vin"],
    ["🔌", "OBD",           "/obd"],
    ["📅", "Serwis",        "/booking"],
    ["📋", "Historia",      "/history"],
    ["⛽", "Paliwo",        "/fuel"],
    ["🛡️", "Ubezpieczenia", "/insurance"],
    ["🅿️", "Parking",       "/parking"],
    ["💰", "Sprzedaj",      "/sell"],
    ["💬", "Czat",          "/chat"],
    ["📊", "Analityka",     "/analytics"],
  ],
  mechanic: [
    ["🏠", "Dashboard", "/dashboard"],
    ["🔧", "Zlecenia",  "/workshop"],
    ["🧾", "Faktury",   "/invoices"],
    ["📋", "Historia",  "/history"],
    ["📊", "Raporty",   "/analytics"],
    ["💬", "Czat",      "/chat"],
  ],
  fleet: [
    ["🏠", "Dashboard",  "/dashboard"],
    ["🚛", "Flota",      "/fleet"],
    ["👤", "Kierowcy",   "/drivers"],
    ["📅", "Serwis",     "/booking"],
    ["📊", "Raporty",    "/analytics"],
    ["💬", "Czat",       "/chat"],
  ],
};

const PRIMARY = 5;

const getRoleBadge = (role, plan) => ({
  customer: { label: plan || "Free", bg: "var(--blue-lt)", fg: "var(--blue)" },
  mechanic: { label: "Mechanik",     bg: "#EEF2FF",        fg: "#0F4FA0" },
  fleet:    { label: "Flota",        bg: "#E0E8F8",        fg: "#0A2D6B" },
}[role] || { label: plan || "Free",  bg: "var(--blue-lt)", fg: "var(--blue)" });


import type { PageMeta } from '../../types/index';

interface NavbarProps {
  path:      string;
  meta:      PageMeta;
  canGoBack: boolean;
  onBack:    () => void;
  onLogout:  () => void;
}

export default function Navbar({ path, meta, canGoBack, onBack, onLogout }: NavbarProps) {
  const { user }   = useAuth();
  const { t }      = useLang();
  const navigate   = useNavigate();
  const location   = useLocation();
  const scrolled   = useScrolled();
  const [menu,     setMenu]     = useState(false);
  const [overflow, setOverflow] = useState(false);
  const ref = useClickOutside(() => { setMenu(false); setOverflow(false); });

  const role     = (user && user.role) || "customer";
  const initials = user
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "";
  const rb = getRoleBadge(role, user && user.plan);

  const goTo = (href) => {
    navigate(href);
    setMenu(false);
    setOverflow(false);
  };

  const allLinks = ROLE_NAV[role] || ROLE_NAV.customer;
  const primary  = allLinks.slice(0, PRIMARY);
  const extra    = allLinks.slice(PRIMARY);
  const currentPath = location.pathname;
  const extraActive = extra.some(([,, href]) => href === currentPath);
  const isDash = path === "dashboard" || path === "landing" || path === "";

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">

        {/* ── LEFT ── */}
        <div style={{ display: "flex", alignItems: "center", flexShrink: 0, minWidth: 0 }}>
          {user && canGoBack && (
            <button className="nav-back" onClick={onBack} aria-label="Wróć" style={{ marginRight: 8 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          <button className="nav-logo" onClick={() => goTo(user ? "/dashboard" : "/")}>
            MOTO<span>HELPER</span><sub>AI</sub>
          </button>

          {user && !isDash && meta && (
            <div className="nav-crumb">
              <span className="nav-crumb-sep">›</span>
              {meta.group && (
                <>
                  <span>{meta.group}</span>
                  <span className="nav-crumb-sep">›</span>
                </>
              )}
              <span className="nav-crumb-cur">
                <span>{meta.icon}</span>{meta.title}
              </span>
            </div>
          )}
        </div>

        {/* ── CENTER ── */}
        {!user ? (
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
        ) : (
          <ul className="nav-links">
            {primary.map(([ic, lb, href]) => (
              <li key={href}>
                <a
                  onClick={() => goTo(href)}
                  className={currentPath === href ? "active" : ""}
                  style={{ cursor: "pointer" }}
                >
                  <span>{ic}</span>{lb}
                </a>
              </li>
            ))}

            {extra.length > 0 && (
              <li style={{ position: "relative" }}>
                <a
                  onClick={() => setOverflow(o => !o)}
                  className={extraActive ? "active" : ""}
                  style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}
                >
                  Więcej
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                    style={{ transform: overflow ? "rotate(180deg)" : "none", transition: "transform var(--tr)", flexShrink: 0 }}>
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>
                {overflow && (
                  <div style={{ position: "absolute", top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)", background: "white", borderRadius: "var(--rl)", boxShadow: "var(--sh-lg)", border: "1px solid var(--border)", padding: 8, minWidth: 220, zIndex: 400, animation: "mIn .15s ease" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                      {extra.map(([ic, lb, href]) => (
                        <button key={href} onClick={() => goTo(href)} style={{
                          display: "flex", alignItems: "center", gap: 7,
                          background: currentPath === href ? "var(--blue-lt)" : "transparent",
                          color:      currentPath === href ? "var(--blue)"    : "var(--mid)",
                          border: "none", borderRadius: 8, padding: "8px 10px",
                          cursor: "pointer", fontFamily: "var(--fb)",
                          fontWeight: currentPath === href ? 700 : 500,
                          fontSize: ".8rem", textAlign: "left", transition: "all var(--tr)", whiteSpace: "nowrap",
                        }}>
                          <span>{ic}</span>{lb}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            )}
          </ul>
        )}

        {/* ── RIGHT ── */}
        <div className="nav-right" style={{ position: "relative" }} ref={ref}>
          {!user ? (
            <>
              <LangSwitcher />
              <button className="btn btn-g btn-sm" onClick={() => goTo("/login")}>{t("log_title")}</button>
              <button className="btn btn-p btn-sm" onClick={() => goTo("/register")}>{t("hero_cta")}</button>
            </>
          ) : (
            <>
              <LangSwitcher />

              {/* Bell */}
              <button
                onClick={() => goTo("/notifications")}
                aria-label="Powiadomienia"
                style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "7px", borderRadius: 9, color: "var(--mid)", transition: "all var(--tr)", display: "flex", alignItems: "center" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--blue-lt)"}
                onMouseLeave={e => e.currentTarget.style.background = "none"}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span style={{ position: "absolute", top: 5, right: 5, width: 7, height: 7, borderRadius: "50%", background: "var(--err)", border: "1.5px solid white" }} />
              </button>

              {/* Avatar + dropdown */}
              <button
                onClick={() => setMenu(o => !o)}
                aria-expanded={menu}
                style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, padding: "4px 6px", borderRadius: 10, transition: "background var(--tr)" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg2)"}
                onMouseLeave={e => e.currentTarget.style.background = "none"}
              >
                <div className="u-av">{initials}</div>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round"
                  style={{ transform: menu ? "rotate(180deg)" : "none", transition: "transform var(--tr)", flexShrink: 0 }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {menu && (
                <div className="u-menu" role="menu">
                  <div className="u-menu-hd">
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="u-av" style={{ width: 36, height: 36, fontSize: ".85rem" }}>{initials}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: ".875rem" }}>{user.name}</div>
                        <div className="u-menu-em">{user.email}</div>
                      </div>
                    </div>
                    <span style={{ background: rb.bg, color: rb.fg, fontSize: ".62rem", fontWeight: 700, padding: "2px 9px", borderRadius: 100, display: "inline-block", marginTop: 8 }}>{rb.label}</span>
                  </div>

                  <div style={{ padding: "6px 8px", maxHeight: 280, overflowY: "auto" }}>
                    {allLinks.map(([ic, lb, href]) => (
                      <button key={href} className="u-item" role="menuitem" onClick={() => goTo(href)}
                        style={{
                          background: currentPath === href ? "var(--blue-lt)" : "none",
                          color:      currentPath === href ? "var(--blue)"    : "var(--mid)",
                          borderRadius: 8,
                          fontWeight: currentPath === href ? 700 : 500,
                        }}>
                        <span style={{ width: 20, textAlign: "center", flexShrink: 0 }}>{ic}</span>
                        {lb}
                        {currentPath === href && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "var(--blue)", flexShrink: 0 }} />}
                      </button>
                    ))}
                  </div>

                  <div className="u-div" />
                  <div style={{ padding: "4px 8px" }}>
                    <button className="u-item" role="menuitem" onClick={() => goTo("/plan")} style={{ borderRadius: 8 }}>
                      <span style={{ width: 20, textAlign: "center" }}>🔄</span>Zmień pakiet
                    </button>
                    <button className="u-item" role="menuitem" onClick={() => goTo("/profile")} style={{ borderRadius: 8 }}>
                      <span style={{ width: 20, textAlign: "center" }}>⚙️</span>{t("prof_title")}
                    </button>
                  </div>
                  <div className="u-div" />
                  <div style={{ padding: "4px 8px 6px" }}>
                    <button className="u-item danger" role="menuitem" onClick={onLogout} style={{ borderRadius: 8 }}>
                      <span style={{ width: 20, textAlign: "center" }}>🚪</span>{t("logout")}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
