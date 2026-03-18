// src/data/mock.ts
// Sample data used by core application pages.

import type { Vehicle, Alert, ServiceRecord, OBDCode, Plan, VinReport } from '../types/index';

export const VEHICLES: Vehicle[] = [
  { id: 1, make: "BMW",        model: "3 Series", year: 2019, plate: "KR 12345", km: "142 300", vin: "WBA3A5G59DNP26082",  status: "warning", fuel: "Gasoline", alerts: [{ type: "warning", msg: "Oil change due in 800 km" }, { type: "info", msg: "Insurance expires in 45 days" }] },
  { id: 2, make: "Volkswagen", model: "Golf VII",  year: 2017, plate: "WA 98765", km: "198 500", vin: "WVWZZZ1KZAM123456",  status: "warning", fuel: "Diesel",  alerts: [{ type: "danger", msg: "OBD error: P0401 EGR" }, { type: "warning", msg: "Inspection due in 30 days" }] },
  { id: 3, make: "Toyota",     model: "Corolla",   year: 2021, plate: "GD 55432", km: "48 200",  vin: "JTDBU4EE9A9123456",  status: "ok",      fuel: "Hybrid", alerts: [] },
];

export const ALERTS: Alert[] = [
  { id: 1, type: "warning", icon: "⚠️", title: "Oil change due — BMW 3 Series",  msg: "In 800 km. AutoPro (2.1 km)",   time: "today 09:14" },
  { id: 2, type: "danger",  icon: "❌", title: "OBD error — VW Golf",            msg: "Code P0401: EGR flow",           time: "yesterday 18:32" },
  { id: 3, type: "info",    icon: "ℹ️", title: "Insurance expiring",           msg: "BMW insurance expires in 45 days",              time: "2 days ago" },
  { id: 4, type: "success", icon: "✅", title: "Inspection passed",            msg: "Toyota Corolla — all clear",    time: "5 days ago" },
];

export const SERVICE_HISTORY: ServiceRecord[] = [
  {
    id: 1,
    date: "2025-03-15",
    service: "Oil & filter change",
    workshop: "AutoPro Kraków",
    price: 320,
    km: "142 300",
    parts: ["Castrol 5W40 oil", "Mann oil filter", "Cabin filter"],
  },
  {
    id: 2,
    date: "2025-01-10",
    service: "Brake pads replacement (front)",
    workshop: "BrakeShop Kraków",
    price: 480,
    km: "139 800",
    parts: ["Brembo front pads", "Brembo rear pads"],
  },
  {
    id: 3,
    date: "2024-10-22",
    service: "Diagnostics + OBD code reset",
    workshop: "AutoPro Kraków",
    price: 150,
    km: "135 200",
    parts: [],
  },
  {
    id: 4,
    date: "2024-07-05",
    service: "Tire change (summer → winter)",
    workshop: "Oponeo Service",
    price: 200,
    km: "130 100",
    parts: ["Michelin Pilot Sport 4"],
  },
  {
    id: 5,
    date: "2024-03-12",
    service: "Annual inspection",
    workshop: "BMW Dealer Kraków",
    price: 650,
    km: "125 000",
    parts: ["Engine oil", "Oil filter", "Cabin filter", "Spark plugs"],
  },
  {
    id: 6,
    date: "2024-01-18",
    service: "Timing belt & water pump replacement",
    workshop: "MotoMaster",
    price: 1_250,
    km: "120 500",
    parts: ["Gates timing belt", "SKF water pump"],
  },
  {
    id: 7,
    date: "2023-11-02",
    service: "AC service + refrigerant top-up",
    workshop: "TurboFix",
    price: 280,
    km: "115 900",
    parts: ["R1234yf refrigerant"],
  },
];

export const OBD_CODES: OBDCode[] = [
  { code: "P0401", system: "EGR system",     severity: "medium", desc: "Insufficient EGR flow.",                                          action: "Check EGR valve, EGR pipe, MAF sensor.",           cost: "200–600 zł",   vehicle: "VW Golf VII" },
  { code: "P0171", system: "Fuel system – engine", severity: "low",    desc: "Fuel mixture too lean bank 1.",                        action: "Check MAF sensor, intake hoses, injectors.",  cost: "100–400 zł",   vehicle: "BMW 3 Series" },
  { code: "P0300", system: "Ignition",                  severity: "high",   desc: "Random/multiple cylinder misfire detected. Immediate diagnostics!", action: "Check spark plugs, coils, compression.",     cost: "300–1500 zł",  vehicle: "BMW 3 Series" },
];

export async function fetchVinReport(vin: string): Promise<VinReport> {
  await new Promise(r => setTimeout(r, 1500));
  return { vin, make: "BMW", model: "5 Series", year: 2018, engine: "2.0 TDI", km: "211 400", owners: 2, accidents: 0, valuation: "48 200 zł" };
}

export const PLANS: Plan[] = [
  { id: "Free",     role: "customer", icon: "👤", color: "#6882A3", price: "0 zł",   per: "/mies.", desc: "Free for drivers",          feats: ["1 vehicle", "3 VIN/mo.", "Parking Finder", "Service history"],                                                      limit: "Limit: 1 vehicle" },
  { id: "Premium",  role: "customer", icon: "★", color: "#1A6FD4", price: "29 zł",  per: "/mies.", desc: "For drivers with multiple cars",         feats: ["Unlimited vehicles", "OBD diagnostics", "AI valuation", "Service bookings", "Service history"], featured: true,     limit: "" },
];
