// src/config/pages.ts
import type { PageMeta, UserRole } from '../types/index';

export const PAGE_META: Record<string, PageMeta> = {
  landing:       { title: 'MotoHelperAI',     icon: '🏠', group: null },
  dashboard:     { title: 'Dashboard',         icon: '🏠', group: null },
  garage:        { title: 'Garage',            icon: '🚗', group: 'Vehicles' },
  vehicle:       { title: 'Vehicle details',   icon: '🚗', group: 'Vehicles' },
  vin:           { title: 'VIN Check',         icon: '🔍', group: 'Vehicles' },
  'vin-detail':  { title: 'VIN Report',        icon: '🔍', group: 'Vehicles' },
  notifications: { title: 'Notifications',     icon: '🔔', group: 'Notifications' },
  history:       { title: 'Service history',    icon: '📋', group: 'Service' },
  plan:          { title: 'Plan',              icon: '🔄', group: null },
  profile:       { title: 'Profile',           icon: '👤', group: null },
  'access-denied': { title: 'Access denied',    icon: '🚫', group: null },
};

export const PUBLIC_ROUTES = new Set(["landing", "login", "register", "vin", "access-denied"]);

export const ROOT_VIEWS = new Set(["landing", "dashboard", "login", "register", "access-denied"]);

export const ROLE_HOME: Record<UserRole, string> = {
  customer: '/dashboard',
  mechanic: '/dashboard',
  fleet:    '/dashboard',
};
