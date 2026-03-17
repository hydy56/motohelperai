// src/App.jsx
import { Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { AuthProvider, LangProvider, useAuth, useLang } from "./contexts/index.jsx";
import { ToastProvider } from "./components/ui/index.jsx";

import Navbar        from "./components/layout/Navbar.jsx";
import BottomNav     from "./components/layout/BottomNav.jsx";
import InstallBanner from "./components/layout/InstallBanner.jsx";

import { ROUTES }                    from "./config/router.jsx";
import { PAGE_META, ROOT_VIEWS, ROLE_HOME } from "./config/pages.js";

import "./styles/global.css";

// ─── PAGE LOADER ────────────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      height: "60vh", flexDirection: "column", gap: 16,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: "50%",
        border: "3px solid var(--border)",
        borderTopColor: "var(--blue)",
        animation: "spin 0.7s linear infinite",
      }} />
      <span style={{ color: "var(--muted)", fontSize: ".85rem" }}>Ładowanie...</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ─── ROUTE GUARD ────────────────────────────────────────────────────────────
// Chroni trasy: przekierowuje niezalogowanych na /login,
// a nieautoryzowane role na /dashboard
function GuardedRoute({ element: Element, auth, roles }) {
  const { user } = useAuth();
  const location = useLocation();

  if (auth && !user) {
    // Zapamiętaj dokąd chciał wejść, żeby wrócić po logowaniu
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Element />;
}

// ─── LAYOUT WRAPPER ─────────────────────────────────────────────────────────
// Renderuje Navbar/BottomNav na podstawie aktualnej ścieżki
function AppLayout() {
  const { user, logout } = useAuth();
  const { lang }         = useLang();
  const location         = useLocation();
  const navigate         = useNavigate();

  const path = location.pathname.replace("/", "") || "landing";
  const isAuthPage = path === "login" || path === "register";
  const meta = PAGE_META[path] || { title: path, icon: "📄", group: null };

  const canGoBack = !ROOT_VIEWS.has(path);

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <>
      <a href="#main-content" className="skip">Skip to content</a>

      {!isAuthPage && (
        <Navbar
          path={path}
          meta={meta}
          canGoBack={canGoBack}
          onBack={() => navigate(-1)}
          onLogout={handleLogout}
        />
      )}

      {!isAuthPage && user && (
        <BottomNav path={path} alertCount={3} />
      )}

      <InstallBanner />

      <main
        id="main-content"
        className={isAuthPage ? "" : "page-wrap"}
        key={lang}
      >
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {ROUTES.map(({ path: routePath, element, auth, roles }) => (
              <Route
                key={routePath}
                path={routePath}
                element={
                  <GuardedRoute element={element} auth={auth} roles={roles} />
                }
              />
            ))}

            {/* Redirect logged-in user from / to dashboard */}
            <Route
              path="/"
              element={user
                ? <Navigate to={ROLE_HOME[user.role] || "/dashboard"} replace />
                : null
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}

// ─── 404 PAGE ───────────────────────────────────────────────────────────────
function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "60vh", gap: 16, textAlign: "center",
    }}>
      <div style={{ fontSize: "4rem" }}>🔍</div>
      <h1 style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.5rem" }}>
        Strona nie istnieje
      </h1>
      <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
        Nie znaleźliśmy tej strony. Sprawdź adres URL.
      </p>
      <button className="btn btn-p" onClick={() => navigate("/")}>
        ← Wróć do strony głównej
      </button>
    </div>
  );
}

// ─── ROOT ────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <ToastProvider>
          <AuthProvider>
            <AppLayout />
          </AuthProvider>
        </ToastProvider>
      </LangProvider>
    </BrowserRouter>
  );
}
