// src/config/router.tsx
// Centralna definicja tras React Router v6
// Lazy loading dla każdej strony = szybki start aplikacji

import { lazy } from "react";

// Auth pages — ładowane od razu (małe, często potrzebne)
import LandingPage      from "../pages/LandingPage.tsx";
import LoginPage        from "../pages/LoginPage.tsx";
import RegisterPage     from "../pages/RegisterPage.tsx";
import AccessDeniedPage from "../pages/AccessDeniedPage.tsx";

// App pages — lazy loaded (ładowane tylko gdy potrzebne)
const Dashboard          = lazy(() => import("../pages/Dashboard.tsx"));
const GaragePage         = lazy(() => import("../pages/GaragePage.tsx"));
const VehicleDetailPage  = lazy(() => import("../pages/VehicleDetailPage.tsx"));
const VinPage            = lazy(() => import("../pages/VinPage.tsx"));
const VinDetailPage      = lazy(() => import("../pages/VinDetailPage.tsx"));
const ProfilePage        = lazy(() => import("../pages/ProfilePage.tsx"));
const ServiceHistoryPage = lazy(() => import("../pages/ServiceHistoryPage.tsx"));
const BookingPage        = lazy(() => import("../pages/BookingPage.tsx"));
const WorkshopPanel      = lazy(() => import("../pages/WorkshopPanel.tsx"));
const FleetPage          = lazy(() => import("../pages/FleetPage.tsx"));
const PlanSwitcher       = lazy(() => import("../pages/PlanSwitcher.tsx"));
const OBDPage            = lazy(() => import("../pages/OBDPage.tsx"));
const InsurancePage      = lazy(() => import("../pages/InsurancePage.tsx"));
const ParkingPage        = lazy(() => import("../pages/ParkingPage.tsx"));
const NotificationsPage  = lazy(() => import("../pages/NotificationsPage.tsx"));
const ChatPage           = lazy(() => import("../pages/ChatPage.tsx"));
const FuelPage           = lazy(() => import("../pages/FuelPage.tsx"));
const SellCarPage        = lazy(() => import("../pages/SellCarPage.tsx"));
const AnalyticsPage      = lazy(() => import("../pages/AnalyticsPage.tsx"));
const DriversPage        = lazy(() => import("../pages/DriversPage.tsx"));
const InvoicesPage       = lazy(() => import("../pages/InvoicesPage.tsx"));

// Definicja tras:
// - path:     URL w przeglądarce
// - element:  komponent do wyrenderowania
// - auth:     czy wymaga zalogowania
// - roles:    jeśli ustawione, tylko te role mają dostęp (null = wszystkie)
import type { ComponentType } from 'react';
import type { UserRole } from '../types/index';

interface RouteConfig {
  path:    string;
  element: ComponentType;
  auth:    boolean;
  roles:   UserRole[] | null;
}

export const ROUTES: RouteConfig[] = [
  // Publiczne
  { path: "/",              element: LandingPage,        auth: false, roles: null },
  { path: "/login",         element: LoginPage,          auth: false, roles: null },
  { path: "/register",      element: RegisterPage,       auth: false, roles: null },
  { path: "/vin",           element: VinPage,            auth: false, roles: null },
  { path: "/vin/:vin",      element: VinDetailPage,      auth: false, roles: null },
  { path: "/access-denied", element: AccessDeniedPage,   auth: false, roles: null },

  // Wspólne (każda rola)
  { path: "/dashboard",      element: Dashboard,          auth: true, roles: null },
  { path: "/profile",        element: ProfilePage,        auth: true, roles: null },
  { path: "/plan",           element: PlanSwitcher,       auth: true, roles: null },
  { path: "/notifications",  element: NotificationsPage,  auth: true, roles: null },
  { path: "/chat",           element: ChatPage,           auth: true, roles: null },
  { path: "/analytics",      element: AnalyticsPage,      auth: true, roles: null },
  { path: "/parking",        element: ParkingPage,        auth: true, roles: null },

  // Customer
  { path: "/garage",         element: GaragePage,         auth: true, roles: ["customer"] },
  { path: "/garage/:id",     element: VehicleDetailPage,  auth: true, roles: ["customer"] },
  { path: "/history",        element: ServiceHistoryPage, auth: true, roles: ["customer"] },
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
