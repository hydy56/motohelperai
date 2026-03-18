// src/config/router.tsx
// Centralized route definitions for React Router v6
// Lazy loading for application pages improves initial load.

import { lazy } from "react";

// Public pages (small, often needed)
const LandingPage = lazy(() => import("../pages/LandingPage.tsx"));
const LoginPage = lazy(() => import("../pages/LoginPage.tsx"));
const RegisterPage = lazy(() => import("../pages/RegisterPage.tsx"));
const AccessDeniedPage = lazy(() => import("../pages/AccessDeniedPage.tsx"));

// App pages — lazy loaded when needed
const Dashboard = lazy(() => import("../pages/Dashboard.tsx"));
const GaragePage = lazy(() => import("../pages/GaragePage.tsx"));
const VehicleDetailPage = lazy(() => import("../pages/VehicleDetailPage.tsx"));
const VinPage = lazy(() => import("../pages/VinPage.tsx"));
const VinDetailPage = lazy(() => import("../pages/VinDetailPage.tsx"));
const ProfilePage = lazy(() => import("../pages/ProfilePage.tsx"));
const PlanSwitcher = lazy(() => import("../pages/PlanSwitcher.tsx"));
const ServiceHistoryPage = lazy(() => import("../pages/ServiceHistoryPage.tsx"));
const NotificationsPage = lazy(() => import("../pages/NotificationsPage.tsx"));

import type { ComponentType } from "react";
import type { UserRole } from "../types/index";

interface RouteConfig {
  path: string;
  element: ComponentType;
  auth: boolean;
  roles: UserRole[] | null;
}

export const ROUTES: RouteConfig[] = [
  // Public
  { path: "/", element: LandingPage, auth: false, roles: null },
  { path: "/login", element: LoginPage, auth: false, roles: null },
  { path: "/register", element: RegisterPage, auth: false, roles: null },
  { path: "/vin", element: VinPage, auth: false, roles: null },
  { path: "/vin/:vin", element: VinDetailPage, auth: false, roles: null },
  { path: "/access-denied", element: AccessDeniedPage, auth: false, roles: null },

  // Authenticated
  { path: "/dashboard", element: Dashboard, auth: true, roles: null },
  { path: "/profile", element: ProfilePage, auth: true, roles: null },
  { path: "/plan", element: PlanSwitcher, auth: true, roles: null },
  { path: "/garage", element: GaragePage, auth: true, roles: null },
  { path: "/garage/:id", element: VehicleDetailPage, auth: true, roles: null },
  { path: "/history", element: ServiceHistoryPage, auth: true, roles: null },
  { path: "/notifications", element: NotificationsPage, auth: true, roles: null },
];
