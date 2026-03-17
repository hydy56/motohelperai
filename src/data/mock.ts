// src/data/mock.ts
// Sample data used by core application pages.

import type { Vehicle, Alert, ServiceRecord, OBDCode, Plan, VinReport } from '../types/index';

export const VEHICLES: Vehicle[] = [
  { id: 1, make: "BMW",        model: "3 Series", year: 2019, plate: "KR 12345", km: "142 300", vin: "WBA3A5G59DNP26082",  status: "warning", fuel: "Benzyna", alerts: [{ type: "warning", msg: "Wymiana oleju za 800 km" }, { type: "info", msg: "OC wygasa za 45 dni" }] },
  { id: 2, make: "Volkswagen", model: "Golf VII",  year: 2017, plate: "WA 98765", km: "198 500", vin: "WVWZZZ1KZAM123456",  status: "warning", fuel: "Diesel",  alerts: [{ type: "danger", msg: "B��d OBD: P0401 EGR" }, { type: "warning", msg: "Przegl�d za 30 dni" }] },
  { id: 3, make: "Toyota",     model: "Corolla",   year: 2021, plate: "GD 55432", km: "48 200",  vin: "JTDBU4EE9A9123456",  status: "ok",      fuel: "Hybryda", alerts: [] },
];

export const ALERTS: Alert[] = [
  { id: 1, type: "warning", icon: "??", title: "Wymiana oleju � BMW 3 Series",  msg: "Za 800 km. AutoPro (2.1 km)",   time: "dzisiaj 09:14" },
  { id: 2, type: "danger",  icon: "??", title: "B��d OBD � VW Golf",            msg: "Kod P0401: EGR flow",           time: "wczoraj 18:32" },
  { id: 3, type: "info",    icon: "??", title: "Ubezpieczenie wygasa",           msg: "BMW OC za 45 dni",              time: "2 dni temu" },
  { id: 4, type: "success", icon: "?", title: "Przegl�d zako�czony",            msg: "Toyota Corolla � zaliczony",    time: "5 dni temu" },
];

export const SERVICE_HISTORY: ServiceRecord[] = [
  {
    id: 1,
    date: "2025-03-15",
    service: "Wymiana oleju i filtrów",
    workshop: "AutoPro Kraków",
    price: 320,
    km: "142 300",
    parts: ["Olej Castrol 5W40 5L", "Filtr oleju Mann", "Filtr powietrza"],
  },
  {
    id: 2,
    date: "2025-01-10",
    service: "Wymiana klocków hamulcowych – przód",
    workshop: "BrakeShop Kraków",
    price: 480,
    km: "139 800",
    parts: ["Klocki Brembo F", "Klocki Brembo R"],
  },
  {
    id: 3,
    date: "2024-10-22",
    service: "Diagnostyka + reset kodów OBD",
    workshop: "AutoPro Kraków",
    price: 150,
    km: "135 200",
    parts: [],
  },
  {
    id: 4,
    date: "2024-07-05",
    service: "Wymiana opon (letnie → zimowe)",
    workshop: "Oponeo Serwis",
    price: 200,
    km: "130 100",
    parts: ["Michelin Pilot Sport 4"],
  },
  {
    id: 5,
    date: "2024-03-12",
    service: "Przegląd roczny",
    workshop: "BMW Dealer Kraków",
    price: 650,
    km: "125 000",
    parts: ["Olej silnikowy", "Filtr oleju", "Filtr kabinowy", "Świece"],
  },
  {
    id: 6,
    date: "2024-01-18",
    service: "Wymiana paska rozrządu + pompa wody",
    workshop: "MotoMaster",
    price: 1_250,
    km: "120 500",
    parts: ["Pasek rozrządu Gates", "Pompa wody SKF"],
  },
  {
    id: 7,
    date: "2023-11-02",
    service: "Serwis klimatyzacji + dopełnienie czynnika",
    workshop: "TurboFix",
    price: 280,
    km: "115 900",
    parts: ["Czynnik R1234yf"],
  },
];

export const OBD_CODES: OBDCode[] = [
  { code: "P0401", system: "Uk�ad wydechowy EGR",     severity: "medium", desc: "Niewystarczaj�cy przep�yw EGR.",                                          action: "Sprawd� zaw�r EGR, rur� EGR, czujnik MAF.",           cost: "200�600 z�",   vehicle: "VW Golf VII" },
  { code: "P0171", system: "Uk�ad paliwowy � Silnik", severity: "low",    desc: "Zbyt uboga mieszanka paliwowo-powietrzna bank 1.",                        action: "Sprawd� czujnik MAF, przewody ss�ce, wtryskiwacze.",  cost: "100�400 z�",   vehicle: "BMW 3 Series" },
  { code: "P0300", system: "Zap�on",                  severity: "high",   desc: "Wykryto przypadkowe spalanie w wielu cylindrach. Natychmiastowa diagnostyka!", action: "Sprawd� �wiece, cewki zap�onowe, kompresj�.",     cost: "300�1500 z�",  vehicle: "BMW 3 Series" },
];

export async function fetchVinReport(vin: string): Promise<VinReport> {
  await new Promise(r => setTimeout(r, 1500));
  return { vin, make: "BMW", model: "5 Series", year: 2018, engine: "2.0 TDI", km: "211 400", owners: 2, accidents: 0, valuation: "48 200 z�" };
}

export const PLANS: Plan[] = [
  { id: "Free",     role: "customer", icon: "??", color: "#6882A3", price: "0 z�",   per: "/mies.", desc: "Dla kierowcy prywatnego",          feats: ["1 pojazd", "3 VIN/mies.", "Parking Finder", "Historia serwis�w"],                                                      limit: "Limit: 1 pojazd" },
  { id: "Premium",  role: "customer", icon: "?", color: "#1A6FD4", price: "29 z�",  per: "/mies.", desc: "Kierowca z wieloma autami",         feats: ["Nielimitowane pojazdy", "OBD diagnostyka", "AI wycena", "Rezerwacje serwisu", "Historia napraw"], featured: true,     limit: "" },
];
