// src/data/mock.ts
// Sample data used by core application pages.

import type { Vehicle, Alert, ServiceRecord, OBDCode, Plan, VinReport } from '../types/index';

import { transliterate } from '../utils/transliterate';
import { T } from '../i18n/index';

function getLang() {
  try {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('mh_lang') : null;
    return stored || 'en';
  } catch {
    return 'en';
  }
}

export function getMockVehicles(): Vehicle[] {
  // Always use English for vehicles
  return VEHICLES;
}

export const VEHICLES: Vehicle[] = [
  { id: 1, make: "BMW", model: "3 Series", year: 2019, plate: "B-12345", km: "142,300", vin: "WBA8D9G51J1234567", status: "warning", fuel: "Gasoline", alerts: [
    { type: "warning", msg: "Oil change due soon. Book service at AutoPro Berlin.", icon: "⚠️", title: "Oil Change Reminder", time: "today 09:14" },
    { type: "info", msg: "Insurance expires in 45 days. Renew online.", icon: "ℹ️", title: "Insurance Expiry", time: "2 days ago" }
  ] },
  { id: 2, make: "Volkswagen", model: "Golf VII", year: 2017, plate: "W-98765", km: "198,500", vin: "WVWZZZ1KZAM123456", status: "warning", fuel: "Diesel", alerts: [
    { type: "danger", msg: "OBD error: P0401 EGR. Schedule diagnostics.", icon: "❌", title: "Engine Warning", time: "yesterday 18:32" },
    { type: "warning", msg: "Inspection due in 30 days. Book appointment.", icon: "⚠️", title: "Inspection Reminder", time: "last week" }
  ] },
  { id: 3, make: "Toyota", model: "Corolla", year: 2021, plate: "T-54321", km: "48,200", vin: "JTDBU4EE9A9123456", status: "ok", fuel: "Hybrid", alerts: [] },
];

export function getMockAlerts(): Alert[] {
  // All alerts are realistic, professional English
  return [
    { id: 1, type: "warning", icon: "⚠️", title: "Oil Change Reminder", msg: "Oil change due soon. Book service at AutoPro Berlin.", time: "today 09:14" },
    { id: 2, type: "danger", icon: "❌", title: "Engine Warning", msg: "OBD error: P0401 EGR. Schedule diagnostics.", time: "yesterday 18:32" },
    { id: 3, type: "info", icon: "ℹ️", title: "Insurance Expiry", msg: "Insurance expires in 45 days. Renew online.", time: "2 days ago" },
    { id: 4, type: "success", icon: "✅", title: "Inspection Passed", msg: "Annual inspection passed. No issues found.", time: "last week" },
  ];
}

export const SERVICE_HISTORY: ServiceRecord[] = [
  {
    id: 1,
    date: "2025-03-15",
    service: "Oil & filter change",
    workshop: "AutoPro Milan",
    price: 320,
    km: "142,300",
    parts: ["Castrol 5W40 oil", "Mann oil filter", "Cabin filter"],
  },
  {
    id: 2,
    date: "2025-01-10",
    service: "Brake pads replacement (front)",
    workshop: "BrakeShop Milan",
    price: 480,
    km: "139,800",
    parts: ["Brembo front pads", "Brembo rear pads"],
  },
  {
    id: 3,
    date: "2024-10-22",
    service: "Diagnostics + OBD code reset",
    workshop: "AutoPro Milan",
    price: 150,
    km: "135,200",
    parts: [],
  },
  {
    id: 4,
    date: "2024-07-05",
    service: "Tire change (summer to winter)",
    workshop: "TirePro Milan",
    price: 200,
    km: "130,100",
    parts: ["Michelin Pilot Sport 4"],
  },
  {
    id: 5,
    date: "2024-03-12",
    service: "Annual inspection",
    workshop: "BMW Dealer Milan",
    price: 650,
    km: "125,000",
    parts: ["Engine oil", "Oil filter", "Cabin filter", "Spark plugs"],
  },
  {
    id: 6,
    date: "2024-01-18",
    service: "Timing belt & water pump replacement",
    workshop: "MotoMaster Milan",
    price: 1250,
    km: "120,500",
    parts: ["Gates timing belt", "SKF water pump"],
  },
  {
    id: 7,
    date: "2023-11-02",
    service: "AC service + refrigerant top-up",
    workshop: "TurboFix Milan",
    price: 280,
    km: "115,900",
    parts: ["R1234yf refrigerant"],
  },
];

export const OBD_CODES: OBDCode[] = [
  { code: "P0401", system: transliterate("EGR system"),     severity: "medium", desc: transliterate("Insufficient EGR flow."),                                          action: transliterate("Check EGR valve, EGR pipe, MAF sensor."),           cost: transliterate("€200-600"),   vehicle: transliterate("VW Golf VII") },
  { code: "P0171", system: transliterate("Fuel system - engine"), severity: "low",    desc: transliterate("Fuel mixture too lean bank 1."),                        action: transliterate("Check MAF sensor, intake hoses, injectors."),  cost: transliterate("€100-400"),   vehicle: transliterate("BMW 3 Series") },
  { code: "P0300", system: transliterate("Ignition"),                  severity: "high",   desc: transliterate("Random/multiple cylinder misfire detected. Immediate diagnostics!"), action: transliterate("Check spark plugs, coils, compression."),     cost: transliterate("€300-1500"),  vehicle: transliterate("BMW 3 Series") },
];

export async function fetchVinReport(vin: string): Promise<VinReport> {
  await new Promise(r => setTimeout(r, 1500));
  return { vin: transliterate(vin), make: transliterate("BMW"), model: transliterate("5 Series"), year: 2018, engine: transliterate("2.0 TDI"), km: transliterate("211,400"), owners: 2, accidents: 0, valuation: transliterate("€48,200") };
}

export const PLANS: Plan[] = [
  { id: "Free",     role: "customer", icon: "👤", color: "#6882A3", price: "€0",   per: "/month", desc: "Free for drivers", feats: ["1 vehicle", "3 VIN/mo.", "Parking Finder", "Service history"], limit: "Limit: 1 vehicle" },
  { id: "Premium",  role: "customer", icon: "★", color: "#1A6FD4", price: "€29",  per: "/month", desc: "For drivers with multiple cars", feats: ["Unlimited vehicles", "OBD diagnostics", "AI valuation", "Service bookings", "Service history"], featured: true, limit: "" },
];
