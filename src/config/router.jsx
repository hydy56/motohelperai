// src/config/router.jsx
// Centralna definicja tras React Router v6
// Lazy loading dla każdej strony = szybki start aplikacji

import { lazy } from "react";

// Auth pages — ładowane od razu (małe, często potrzebne)
import LandingPage  from "../pages/LandingPage.jsx";
import LoginPage    from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";

// App pages — lazy loaded (ładowane tylko gdy potrzebne)
const Dashboard          = lazy(() => import("../pages/Dashboard.jsx"));
const GaragePage         = lazy(() => import("../pages/GaragePage.jsx"));
const VinPage            = lazy(() => import("../pages/VinPage.jsx"));
const ProfilePage        = lazy(() => import("../pages/ProfilePage.jsx"));
const ServiceHistoryPage = lazy(() => import("../pages/ServiceHistoryPage.jsx"));
const BookingPage        = lazy(() => import("../pages/BookingPage.jsx"));
const WorkshopPanel      = lazy(() => import("../pages/WorkshopPanel.jsx"));
const FleetPage          = lazy(() => import("../pages/FleetPage.jsx"));
const PlanSwitcher       = lazy(() => import("../pages/PlanSwitcher.jsx"));
const OBDPage            = lazy(() => import("../pages/OBDPage.jsx"));
const InsurancePage      = lazy(() => import("../pages/InsurancePage.jsx"));
const ParkingPage        = lazy(() => import("../pages/ParkingPage.jsx"));
const NotificationsPage  = lazy(() => import("../pages/NotificationsPage.jsx"));
const ChatPage           = lazy(() => import("../pages/ChatPage.jsx"));
const FuelPage           = lazy(() => import("../pages/FuelPage.jsx"));
const SellCarPage        = lazy(() => import("../pages/SellCarPage.jsx"));
const AnalyticsPage      = lazy(() => import("../pages/AnalyticsPage.jsx"));
const DriversPage        = lazy(() => import("../pages/DriversPage.jsx"));
const InvoicesPage       = lazy(() => import("../pages/InvoicesPage.jsx"));

// Definicja tras:
// - path:     URL w przeglądarce
// - element:  komponent do wyrenderowania
// - auth:     czy wymaga zalogowania
// - roles:    jeśli ustawione, tylko te role mają dostęp (null = wszystkie)
export const ROUTES = [
  // Publiczne
  { path: "/",          element: LandingPage,        auth: false, roles: null },
  { path: "/login",     element: LoginPage,          auth: false, roles: null },
  { path: "/register",  element: RegisterPage,       auth: false, roles: null },
  { path: "/vin",       element: VinPage,            auth: false, roles: null },

  // Wspólne (każda rola)
  { path: "/dashboard",      element: Dashboard,          auth: true, roles: null },
  { path: "/profile",        element: ProfilePage,        auth: true, roles: null },
  { path: "/plan",           element: PlanSwitcher,       auth: true, roles: null },
  { path: "/notifications",  element: NotificationsPage,  auth: true, roles: null },
  { path: "/chat",           element: ChatPage,           auth: true, roles: null },
  { path: "/analytics",      element: AnalyticsPage,      auth: true, roles: null },
  { path: "/parking",        element: ParkingPage,        auth: true, roles: null },

  // Customer
  { path: "/garage",    element: GaragePage,         auth: true, roles: ["customer"] },
  { path: "/history",   element: ServiceHistoryPage, auth: true, roles: ["customer"] },
  { path: "/booking",   element: BookingPage,        auth: true, roles: ["customer"] },
  { path: "/obd",       element: OBDPage,            auth: true, roles: ["customer"] },
  { path: "/insurance", element: InsurancePage,      auth: true, roles: ["customer"] },
  { path: "/fuel",      element: FuelPage,           auth: true, roles: ["customer"] },
  { path: "/sell",      element: SellCarPage,        auth: true, roles: ["customer"] },

  // Mechanic / Business
  { path: "/workshop",  element: WorkshopPanel,      auth: true, roles: ["mechanic"] },
  { path: "/invoices",  element: InvoicesPage,       auth: true, roles: ["mechanic"] },

  // Fleet
  { path: "/fleet",     element: FleetPage,          auth: true, roles: ["fleet"] },
  { path: "/drivers",   element: DriversPage,        auth: true, roles: ["fleet"] },
];
