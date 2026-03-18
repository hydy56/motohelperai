// src/types/index.ts
// Shared type definitions for the core application.

// ��� USER ���������������������������������������������������������������������
export type UserRole = 'customer' | 'mechanic' | 'fleet';
export type UserPlan = 'Free' | 'Premium' | 'Business' | 'Fleet';

export interface User {
  id:        string;
  name:      string;
  email:     string;
  role:      UserRole;
  plan:      UserPlan;
  avatarUrl?: string;
  phone?:    string;
}

// ��� VEHICLE ������������������������������������������������������������������
export type VehicleStatus = 'ok' | 'warning' | 'danger';
export type FuelType      = 'Benzyna' | 'Diesel' | 'Hybryda' | 'Elektryk' | 'LPG';

export interface VehicleAlert {
  type: AlertType;
  msg:  string;
}

export interface Vehicle {
  id:      number;
  make:    string;
  model:   string;
  year:    number;
  plate:   string;
  km:      string;
  vin:     string;
  status:  VehicleStatus;
  fuel:    FuelType;
  alerts:  VehicleAlert[];
}

// ��� ALERTS �������������������������������������������������������������������
export type AlertType = 'info' | 'warning' | 'danger' | 'success';

export interface Alert {
  id:    number;
  type:  AlertType;
  icon:  string;
  title: string;
  msg:   string;
  time:  string;
  read?: boolean;
}

// ��� SERVICE HISTORY �����������������������������������������������������������
export interface ServiceRecord {
  id:       number;
  date:     string;
  service:  string;
  workshop: string;
  price:    number;
  km:       string;
  parts:    string[];
}

// ��� VIN REPORT ���������������������������������������������������������������
export interface VinReport {
  vin:       string;
  make:      string;
  model:     string;
  year:      number;
  engine:    string;
  km:        string;
  owners:    number;
  accidents: number;
  valuation: string;
}

// ��� PLANS ��������������������������������������������������������������������
export interface Plan {
  id:       UserPlan;
  role:     UserRole;
  icon:     string;
  color:    string;
  price:    string;
  per:      string;
  desc:     string;
  feats:    string[];
  featured?: boolean;
  limit:    string;
}

// ��� OBD ����������������������������������������������������������������������
export type OBDSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface OBDCode {
  code:     string;
  system:   string;
  severity: OBDSeverity;
  desc:     string;
  action:   string;
  cost:     string;
  vehicle:  string;
}

// ��� ROUTING ������������������������������������������������������������������
export type PageKey =
  | 'landing' | 'dashboard' | 'garage' | 'vehicle' | 'vin'
  | 'history' | 'plan' | 'profile' | 'access-denied' | 'login' | 'register';

export interface PageMeta {
  title: string;
  icon:  string;
  group: string | null;
}

// ��� CONTEXT ������������������������������������������������������������������
export interface AuthContextValue {
  user:       User | null;
  login:      (u: User) => void;
  logout:     () => void;
  switchPlan: (plan: UserPlan) => void;
}

export interface LangContextValue {
  lang:    Lang;
  setLang: (l: Lang) => void;
  t:       (key: string) => string;
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';
export type ToastFn   = (msg: string, type?: ToastType) => void;

// ��� HOOKS �������������������������������������������������������������������
export interface FormState<T extends Record<string, unknown>> {
  values:  T;
  errors:  Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  set:     (field: keyof T, value: unknown) => void;
  blur:    (field: keyof T) => void;
  submit:  (cb: (values: T) => void) => (e: React.FormEvent) => void;
}

// ��� LANG ���������������������������������������������������������������������
export type Lang     = 'pl' | 'en' | 'it';
