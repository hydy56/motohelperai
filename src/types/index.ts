// src/types/index.ts
// ─── Wszystkie typy współdzielone w aplikacji ────────────────────────────────

// ─── UŻYTKOWNIK ───────────────────────────────────────────────────────────────
export type UserRole = 'customer' | 'mechanic' | 'fleet';
export type UserPlan = 'Free' | 'Premium' | 'Business' | 'Fleet';
export type Lang     = 'pl' | 'en' | 'it';

export interface User {
  id:        string;
  name:      string;
  email:     string;
  role:      UserRole;
  plan:      UserPlan;
  avatarUrl?: string;
  phone?:    string;
}

// ─── POJAZD ───────────────────────────────────────────────────────────────────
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

// ─── FLOTA ────────────────────────────────────────────────────────────────────
export interface FleetTruck {
  id:          number;
  make:        string;
  model:       string;
  year:        number;
  plate:       string;
  km:          string;
  driver:      string;
  route:       string;
  status:      VehicleStatus;
  fuel:        FuelType;
  nextService: number;
  cargo:       string;
}

// ─── ALERTY ───────────────────────────────────────────────────────────────────
export type AlertType = 'info' | 'warning' | 'danger' | 'success';

export interface Alert {
  id:    number;
  type:  AlertType;
  icon:  string;
  title: string;
  msg:   string;
  time:  string;
}

// ─── ZLECENIA WARSZTATU ───────────────────────────────────────────────────────
export type OrderStatus = 'waiting' | 'in_progress' | 'done' | 'cancelled';

export interface WorkshopOrder {
  id:       string;
  client:   string;
  car:      string;
  plate:    string;
  status:   OrderStatus;
  service:  string;
  price:    number;
  eta:      string;
  mechanic: string;
}

// ─── SERWIS ───────────────────────────────────────────────────────────────────
export interface ServiceRecord {
  id:       number;
  date:     string;
  service:  string;
  workshop: string;
  price:    number;
  km:       string;
  parts:    string[];
}

// ─── REZERWACJE ───────────────────────────────────────────────────────────────
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Booking {
  id:       number;
  date:     string;
  workshop: string;
  service:  string;
  car:      string;
  status:   BookingStatus;
  price:    number;
}

// ─── VIN ──────────────────────────────────────────────────────────────────────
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

// ─── PLANY ────────────────────────────────────────────────────────────────────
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

// ─── OBD ──────────────────────────────────────────────────────────────────────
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

export interface OBDLiveParam {
  param:  string;
  value:  string;
  unit:   string;
  status: 'ok' | 'warn' | 'crit';
  min:    number;
  max:    number;
  icon:   string;
}

// ─── UBEZPIECZENIA ────────────────────────────────────────────────────────────
export type InsuranceStatus = 'active' | 'expiring' | 'expired';
export type InsuranceType   = 'OC' | 'AC' | 'NNW' | 'Assistance' | 'GAP';

export interface InsurancePolicy {
  id:       number;
  type:     InsuranceType;
  vehicle:  string;
  insurer:  string;
  policy:   string;
  start:    string;
  end:      string;
  premium:  number;
  status:   InsuranceStatus;
  daysLeft: number;
}

export interface InsuranceOffer {
  insurer:   string;
  logo:      string;
  price:     number;
  rating:    number;
  promo:     string;
  highlight: boolean;
}

// ─── PARKING ──────────────────────────────────────────────────────────────────
export type ParkingStatus = 'free' | 'filling' | 'full';

export interface ParkingSpot {
  id:     number;
  name:   string;
  dist:   string;
  free:   number;
  total:  number;
  price:  string;
  open:   string;
  status: ParkingStatus;
}

// ─── POWIADOMIENIA ────────────────────────────────────────────────────────────
export type NotifCategory = 'obd' | 'service' | 'insurance' | 'booking' | 'ai' | 'savings' | 'system';

export interface Notification {
  id:   number;
  read: boolean;
  type: AlertType;
  icon: string;
  title: string;
  msg:  string;
  time: string;
  cat:  NotifCategory;
}

// ─── CZAT ─────────────────────────────────────────────────────────────────────
export interface Mechanic {
  id:        number;
  name:      string;
  workshop:  string;
  avatar:    string;
  rating:    number;
  specialty: string;
  online:    boolean;
  lastMsg:   string;
  lastTime:  string;
}

export type MsgSender = 'user' | 'mechanic';

export interface ChatMessage {
  id:   number;
  from: MsgSender;
  text: string;
  time: string;
}

// ─── PALIWO ───────────────────────────────────────────────────────────────────
export interface FuelEntry {
  id:        number;
  date:      string;
  liters:    number;
  price:     number;
  pricePerL: number;
  km:        string;
  station:   string;
}

export interface CostCategory {
  cat:    string;
  amount: number;
  icon:   string;
  color:  string;
  pct:    number;
}

// ─── STRONY / ROUTER ─────────────────────────────────────────────────────────
export type PageKey = 
  | 'landing' | 'dashboard' | 'garage' | 'vin' | 'obd'
  | 'history' | 'booking' | 'insurance' | 'fuel' | 'analytics'
  | 'sell' | 'parking' | 'chat' | 'notifications' | 'plan'
  | 'profile' | 'workshop' | 'fleet' | 'drivers' | 'invoices'
  | 'vehicle' | 'access-denied';

export interface PageMeta {
  title: string;
  icon:  string;
  group: string | null;
}

// ─── KONTEKSTY ────────────────────────────────────────────────────────────────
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

// ─── HOOKS ────────────────────────────────────────────────────────────────────
export interface FormState<T extends Record<string, unknown>> {
  values:  T;
  errors:  Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  set:     (field: keyof T, value: unknown) => void;
  blur:    (field: keyof T) => void;
  submit:  (cb: (values: T) => void) => (e: React.FormEvent) => void;
}
