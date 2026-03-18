// src/App.tsx
import { Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { AuthProvider, LangProvider, useAuth, useLang } from "./contexts/index.tsx";
import { ToastProvider } from "./components/ui/index.tsx";

import Navbar        from "./components/layout/Navbar.tsx";
import BottomNav     from "./components/layout/BottomNav.tsx";
import InstallBanner from "./components/layout/InstallBanner.tsx";
import Footer from "./components/layout/Footer.tsx";

import { ROUTES }                    from "./config/router.tsx";
import { PAGE_META, ROOT_VIEWS, ROLE_HOME } from "./config/pages.ts";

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
      <span style={{ color: "var(--muted)", fontSize: ".85rem" }}>Loading...</span>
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
    return <Navigate to="/access-denied" replace />;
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

  // Wyciąg segment ścieżki i zamień na klucz metadanych
  // /garage/1 → "vehicle", /vin/WBA... → "vin-detail", /garage → "garage"
  const rawPath  = location.pathname;
  const segments = rawPath.split('/').filter(Boolean);
  const baseSeg  = segments[0] || 'landing';
  const hasSub   = segments.length > 1;

  const path =
    baseSeg === 'garage' && hasSub ? 'vehicle'    :
    baseSeg === 'vin'    && hasSub ? 'vin-detail'  :
    baseSeg || 'landing';

  const isAuthPage = baseSeg === 'login' || baseSeg === 'register';
  const meta       = PAGE_META[path] || { title: baseSeg, icon: '📄', group: null };
  const canGoBack  = !ROOT_VIEWS.has(path);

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

      <Footer />
    </>
  );
}

// ─── 404 PAGE ───────────────────────────────────────────────────────────────
function NotFound() {
  const navigate = useNavigate();
  const { t } = useLang();
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "60vh", gap: 16, textAlign: "center",
    }}>
      <div style={{ fontSize: "4rem" }}>🔍</div>
      <h1 style={{ fontFamily: "var(--fd)", fontWeight: 800, fontSize: "1.5rem" }}>
        {t("notfound_title")}
      </h1>
      <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
        {t("notfound_desc")}
      </p>
      <button className="btn btn-p" onClick={() => navigate("/")}>
        ← {t("notfound_back")}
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
