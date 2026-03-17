// src/data/mock.ts
import type {
  Vehicle, FleetTruck, Alert, WorkshopOrder, ServiceRecord,
  Booking, Plan, OBDCode, OBDLiveParam, InsurancePolicy,
  InsuranceOffer, ParkingSpot, Notification, Mechanic,
  ChatMessage, FuelEntry, CostCategory, VinReport,
} from '../types/index';

export const VEHICLES: Vehicle[] = [
  { id: 1, make: "BMW",        model: "3 Series", year: 2019, plate: "KR 12345", km: "142 300", vin: "WBA3A5G59DNP26082",  status: "warning", fuel: "Benzyna", alerts: [{ type: "warning", msg: "Wymiana oleju za 800 km" }, { type: "info", msg: "OC wygasa za 45 dni" }] },
  { id: 2, make: "Volkswagen", model: "Golf VII",  year: 2017, plate: "WA 98765", km: "198 500", vin: "WVWZZZ1KZAM123456",  status: "warning", fuel: "Diesel",  alerts: [{ type: "danger", msg: "Błąd OBD: P0401 EGR" }, { type: "warning", msg: "Przegląd za 30 dni" }] },
  { id: 3, make: "Toyota",     model: "Corolla",   year: 2021, plate: "GD 55432", km: "48 200",  vin: "JTDBU4EE9A9123456",  status: "ok",      fuel: "Hybryda", alerts: [] },
];

export const FLEET_TRUCKS: FleetTruck[] = [
  { id: 1, make: "Volvo",    model: "FH16",   year: 2022, plate: "PO 44521", km: "312 400", driver: "Adam Nowak",     route: "Warszawa → Berlin",  status: "ok",      fuel: "Diesel", nextService: 1200, cargo: "Elektronika 18t" },
  { id: 2, make: "Scania",   model: "R500",   year: 2021, plate: "KR 77832", km: "287 900", driver: "Marek Wiśniew.", route: "Kraków → Wien",      status: "warning", fuel: "Diesel", nextService: 300,  cargo: "FMCG 22t" },
  { id: 3, make: "MAN",      model: "TGX 18", year: 2020, plate: "WA 23190", km: "421 000", driver: "Piotr Zalewski", route: "Gdańsk → Stockholm", status: "ok",      fuel: "Diesel", nextService: 4500, cargo: "Meble 15t" },
  { id: 4, make: "Mercedes", model: "Actros", year: 2023, plate: "GD 88102", km: "98 300",  driver: "Tomasz Kubiak",  route: "Łódź → Hamburg",     status: "ok",      fuel: "Diesel", nextService: 6200, cargo: "Chemia 20t" },
  { id: 5, make: "DAF",      model: "XF 480", year: 2019, plate: "WR 55901", km: "534 200", driver: "Sławek Dąbrow.", route: "Wrocław → Paris",    status: "danger",  fuel: "Diesel", nextService: 0,    cargo: "Postój — awaria" },
];

export const ALERTS: Alert[] = [
  { id: 1, type: "warning", icon: "🔧", title: "Wymiana oleju — BMW 3 Series",  msg: "Za 800 km. AutoPro (2.1 km)",   time: "dzisiaj 09:14" },
  { id: 2, type: "danger",  icon: "⚠️", title: "Błąd OBD — VW Golf",            msg: "Kod P0401: EGR flow",           time: "wczoraj 18:32" },
  { id: 3, type: "info",    icon: "📋", title: "Ubezpieczenie wygasa",           msg: "BMW OC za 45 dni",              time: "2 dni temu" },
  { id: 4, type: "success", icon: "✅", title: "Przegląd zakończony",            msg: "Toyota Corolla — zaliczony",    time: "5 dni temu" },
];

export const WORKSHOP_ORDERS: WorkshopOrder[] = [
  { id: "WO-1042", client: "Jan Kowalski",     car: "BMW 3 Series 2019",  plate: "KR 12345", status: "in_progress", service: "Wymiana oleju + filtrów",    price: 320,  eta: "dzisiaj 14:00", mechanic: "Tomasz K." },
  { id: "WO-1041", client: "Anna Malinowska",  car: "Toyota Corolla 2021", plate: "GD 55432", status: "waiting",     service: "Diagnostyka OBD",            price: 150,  eta: "dzisiaj 15:30", mechanic: "Paweł W." },
  { id: "WO-1040", client: "Piotr Wiśniewski", car: "VW Golf VII 2017",    plate: "WA 98765", status: "done",        service: "Wymiana klocków hamulc.",    price: 480,  eta: "wczoraj",       mechanic: "Tomasz K." },
  { id: "WO-1039", client: "Maria Nowak",      car: "Audi A4 2020",        plate: "PO 11223", status: "waiting",     service: "Klimatyzacja — serwis",      price: 280,  eta: "jutro 09:00",   mechanic: "Paweł W." },
  { id: "WO-1038", client: "Robert Dąbrowski", car: "Ford Focus 2018",     plate: "WR 44551", status: "done",        service: "Skrzynia biegów",            price: 1200, eta: "2 dni temu",    mechanic: "Tomasz K." },
];

export const SERVICE_HISTORY: ServiceRecord[] = [
  { id: 1, date: "15.03.2025", service: "Wymiana oleju i filtrów",        workshop: "AutoPro Kraków",    price: 320,  km: "142 300", parts: ["Olej Castrol 5W40 5L", "Filtr oleju Mann", "Filtr powietrza"] },
  { id: 2, date: "10.01.2025", service: "Wymiana klocków hamulcowych",    workshop: "BrakeShop Kraków",  price: 480,  km: "139 800", parts: ["Klocki Brembo F", "Klocki Brembo R"] },
  { id: 3, date: "22.10.2024", service: "Diagnostyka + reset kodów OBD",  workshop: "AutoPro Kraków",    price: 150,  km: "135 200", parts: [] },
  { id: 4, date: "05.07.2024", service: "Wymiana opon lato → zima",       workshop: "Oponeo Serwis",     price: 200,  km: "130 100", parts: ["Michelin Pilot Sport 4 x4"] },
  { id: 5, date: "12.03.2024", service: "Przegląd roczny",                workshop: "BMW Dealer Kraków", price: 650,  km: "125 000", parts: ["Olej", "Filtr oleju", "Filtr kabinowy", "Świece"] },
];

export const BOOKINGS: Booking[] = [
  { id: 1, date: "22.04.2025 10:00", workshop: "AutoPro Kraków",   service: "Wymiana oleju",     car: "BMW 3 Series", status: "confirmed", price: 320 },
  { id: 2, date: "30.04.2025 14:00", workshop: "BrakeShop Kraków", service: "Kontrola hamulców", car: "VW Golf VII",  status: "pending",   price: 0 },
];

export async function fetchVinReport(vin: string): Promise<VinReport> {
  await new Promise(r => setTimeout(r, 1500));
  return { vin, make: "BMW", model: "5 Series", year: 2018, engine: "2.0 TDI", km: "211 400", owners: 2, accidents: 0, valuation: "48 200 zł" };
}

export const PLANS: Plan[] = [
  { id: "Free",     role: "customer", icon: "🚗", color: "#6882A3", price: "0 zł",   per: "/mies.", desc: "Dla kierowcy prywatnego",          feats: ["1 pojazd", "3 VIN/mies.", "Parking Finder", "Historia serwisów"],                                                      limit: "Limit: 1 pojazd" },
  { id: "Premium",  role: "customer", icon: "⭐", color: "#1A6FD4", price: "29 zł",  per: "/mies.", desc: "Kierowca z wieloma autami",         feats: ["Nielimitowane pojazdy", "OBD diagnostyka", "AI wycena", "Rezerwacje serwisu", "Historia napraw"], featured: true,     limit: "" },
  { id: "Business", role: "mechanic", icon: "🔧", color: "#0F4FA0", price: "199 zł", per: "/mies.", desc: "Panel warsztatu / mechanika",       feats: ["Panel zleceń WO", "Baza klientów CRM", "Photo-Approval", "Smart SMS", "Statystyki warsztatu", "Fakturowanie"],       limit: "Do 5 mechaników" },
  { id: "Fleet",    role: "fleet",    icon: "🚛", color: "#0A2D6B", price: "499 zł", per: "/mies.", desc: "Zarządzanie flotą ciężarówek",      feats: ["GPS tracking w czasie rzeczywistym", "Alerty serwisowe floty", "Raporty przebiegów", "Zarządzanie kierowcami"],      limit: "Do 50 pojazdów" },
];

export const OBD_CODES: OBDCode[] = [
  { code: "P0401", system: "Układ wydechowy EGR",     severity: "medium", desc: "Niewystarczający przepływ EGR.",                                          action: "Sprawdź zawór EGR, rurę EGR, czujnik MAF.",           cost: "200–600 zł",   vehicle: "VW Golf VII" },
  { code: "P0171", system: "Układ paliwowy — Silnik", severity: "low",    desc: "Zbyt uboga mieszanka paliwowo-powietrzna bank 1.",                        action: "Sprawdź czujnik MAF, przewody ssące, wtryskiwacze.",  cost: "100–400 zł",   vehicle: "BMW 3 Series" },
  { code: "P0300", system: "Zapłon",                  severity: "high",   desc: "Wykryto przypadkowe spalanie w wielu cylindrach. Natychmiastowa diagnostyka!", action: "Sprawdź świece, cewki zapłonowe, kompresję.",     cost: "300–1500 zł",  vehicle: "BMW 3 Series" },
];

export const OBD_LIVE: OBDLiveParam[] = [
  { param: "Obroty silnika",       value: "820",   unit: "RPM",  status: "ok",   min: 600,  max: 1000, icon: "⚙️" },
  { param: "Temperatura silnika",  value: "87",    unit: "°C",   status: "ok",   min: 80,   max: 95,   icon: "🌡️" },
  { param: "Ładunek silnika",      value: "23",    unit: "%",    status: "ok",   min: 0,    max: 100,  icon: "📊" },
  { param: "Napięcie akumulatora", value: "12.6",  unit: "V",    status: "ok",   min: 12.0, max: 14.8, icon: "🔋" },
  { param: "Ciśnienie oleju",      value: "3.2",   unit: "bar",  status: "ok",   min: 2.0,  max: 5.0,  icon: "🛢️" },
  { param: "Temp. płynu chłodz.",  value: "89",    unit: "°C",   status: "ok",   min: 80,   max: 105,  icon: "💧" },
  { param: "Przepływ MAF",         value: "4.2",   unit: "g/s",  status: "warn", min: 3.0,  max: 12.0, icon: "💨" },
  { param: "Ciśnienie doładow.",   value: "0.8",   unit: "bar",  status: "ok",   min: 0.5,  max: 1.8,  icon: "🔩" },
];

export const INSURANCE_POLICIES: InsurancePolicy[] = [
  { id: 1, type: "OC", vehicle: "BMW 3 Series",   insurer: "PZU SA",         policy: "PZU/OC/2024/441892", start: "15.04.2024", end: "14.04.2025", premium: 1240, status: "expiring", daysLeft: 34 },
  { id: 2, type: "AC", vehicle: "BMW 3 Series",   insurer: "Allianz Polska", policy: "ALZ/AC/2024/228891", start: "15.04.2024", end: "14.04.2025", premium: 2800, status: "expiring", daysLeft: 34 },
  { id: 3, type: "OC", vehicle: "VW Golf VII",    insurer: "Warta SA",       policy: "WAR/OC/2024/776234", start: "01.08.2024", end: "31.07.2025", premium: 980,  status: "active",   daysLeft: 122 },
  { id: 4, type: "OC", vehicle: "Toyota Corolla", insurer: "Generali",       policy: "GEN/OC/2024/334521", start: "10.11.2024", end: "09.11.2025", premium: 760,  status: "active",   daysLeft: 233 },
];

export const INSURANCE_OFFERS: InsuranceOffer[] = [
  { insurer: "PZU SA",         logo: "🔵", price: 1180, rating: 4.5, promo: "OC+AC pakiet -15%",    highlight: false },
  { insurer: "Allianz Polska", logo: "🔷", price: 1090, rating: 4.7, promo: "Bonus za brak szkód",  highlight: true  },
  { insurer: "Warta SA",       logo: "🟡", price: 1240, rating: 4.4, promo: "Assistance 24/7",       highlight: false },
  { insurer: "Link4",          logo: "🟢", price: 980,  rating: 4.3, promo: "Najtaniej online",      highlight: false },
  { insurer: "Generali",       logo: "🔴", price: 1150, rating: 4.6, promo: "GAP w cenie",           highlight: false },
];

export const PARKING_SPOTS: ParkingSpot[] = [
  { id: 1, name: "Parking Galeria Krakowska", dist: "0.3 km", free: 24, total: 420, price: "3 zł/h", open: "24h",    status: "free"    },
  { id: 2, name: "Parking Stare Miasto P1",   dist: "0.5 km", free: 8,  total: 80,  price: "4 zł/h", open: "24h",    status: "filling" },
  { id: 3, name: "Parking Dworzec Główny",    dist: "0.8 km", free: 0,  total: 200, price: "2 zł/h", open: "05–23h", status: "full"    },
  { id: 4, name: "Parking Rynek Podziemny",   dist: "1.1 km", free: 56, total: 120, price: "5 zł/h", open: "07–22h", status: "free"    },
  { id: 5, name: "Strefa Płatnego Parkow. A", dist: "0.2 km", free: 12, total: 60,  price: "4 zł/h", open: "08–20h", status: "filling" },
  { id: 6, name: "Parking Szpital Miejski",   dist: "1.4 km", free: 88, total: 150, price: "1 zł/h", open: "24h",    status: "free"    },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 1,  read: false, type: "danger",  icon: "⚠️", title: "Błąd OBD wykryty",           msg: "VW Golf — kod P0401 EGR. Zalecana diagnostyka.",      time: "przed chwilą",   cat: "obd" },
  { id: 2,  read: false, type: "warning", icon: "🔧", title: "Wymiana oleju zbliża się",   msg: "BMW 3 Series — za 800 km. Zarezerwuj serwis.",        time: "2h temu",        cat: "service" },
  { id: 3,  read: false, type: "warning", icon: "📋", title: "OC wygasa za 34 dni",        msg: "BMW 3 Series — ubezpieczenie do 14.04.2025.",          time: "wczoraj",        cat: "insurance" },
  { id: 4,  read: true,  type: "success", icon: "✅", title: "Rezerwacja potwierdzona",    msg: "AutoPro Kraków — 22.04.2025 godz. 10:00.",            time: "2 dni temu",     cat: "booking" },
  { id: 5,  read: true,  type: "info",    icon: "💰", title: "Wycena AI gotowa",           msg: "Toyota Corolla — szacunkowa wartość: 68 400 zł.",     time: "3 dni temu",     cat: "ai" },
  { id: 6,  read: true,  type: "warning", icon: "🔋", title: "Niskie napięcie akumulatora",msg: "BMW — 12.1V w nocy. Rozważ wymianę akumulatora.",     time: "4 dni temu",     cat: "obd" },
  { id: 7,  read: true,  type: "info",    icon: "📅", title: "Przegląd techniczny",        msg: "Toyota Corolla — badanie techniczne za 90 dni.",      time: "tydzień temu",   cat: "service" },
  { id: 8,  read: true,  type: "success", icon: "🎉", title: "Zaoszczędzono 240 zł",       msg: "Znaleziono tańszy serwis dla VW Golf.",               time: "2 tygodnie temu", cat: "savings" },
];

export const MECHANICS: Mechanic[] = [
  { id: 1, name: "Tomasz Kowalski",  workshop: "AutoPro Kraków",   avatar: "TK", rating: 4.9, specialty: "BMW, Audi, silniki",      online: true,  lastMsg: "Zaraz sprawdzę...", lastTime: "5 min" },
  { id: 2, name: "Paweł Wiśniewski", workshop: "AutoPro Kraków",   avatar: "PW", rating: 4.7, specialty: "Elektryka, OBD",          online: true,  lastMsg: "OK, mogę jutro.",   lastTime: "1h" },
  { id: 3, name: "Marek Nowak",      workshop: "BrakeShop Kraków", avatar: "MN", rating: 4.8, specialty: "Hamulce, zawieszenie",    online: false, lastMsg: "Dzień dobry!",      lastTime: "wczoraj" },
];

export const CHAT_HISTORY: Record<number, ChatMessage[]> = {
  1: [
    { id: 1, from: "mechanic", text: "Dzień dobry! W czym mogę pomóc?",                                       time: "09:00" },
    { id: 2, from: "user",     text: "Cześć, mam błąd P0401 w VW Golf VII. Co to oznacza?",                   time: "09:02" },
    { id: 3, from: "mechanic", text: "To problem z zaworem EGR. Zazwyczaj koszty naprawy wynoszą 200-500 zł.", time: "09:04" },
    { id: 4, from: "user",     text: "Czy jutro rano jest wolny termin?",                                      time: "09:05" },
    { id: 5, from: "mechanic", text: "Tak, mam wolne jutro o 9:00. Czy pasuje?",                               time: "09:06" },
  ],
};

export const FUEL_LOG: FuelEntry[] = [
  { id: 1, date: "10.03.2025", liters: 52, price: 312, pricePerL: 6.00, km: "142 100", station: "Orlen Kraków" },
  { id: 2, date: "24.02.2025", liters: 48, price: 278, pricePerL: 5.79, km: "138 600", station: "BP Wielicka" },
  { id: 3, date: "08.02.2025", liters: 55, price: 330, pricePerL: 6.00, km: "134 200", station: "Shell A4" },
  { id: 4, date: "21.01.2025", liters: 50, price: 285, pricePerL: 5.70, km: "130 500", station: "Orlen Kraków" },
  { id: 5, date: "05.01.2025", liters: 45, price: 252, pricePerL: 5.60, km: "127 100", station: "Circle K" },
];

export const COST_BREAKDOWN: CostCategory[] = [
  { cat: "Paliwo",        amount: 1457, icon: "⛽", color: "#1A6FD4", pct: 41 },
  { cat: "Serwisy",       amount: 1600, icon: "🔧", color: "#0F4FA0", pct: 45 },
  { cat: "Ubezpieczenie", amount: 340,  icon: "📋", color: "#6882A3", pct: 10 },
  { cat: "Parking",       amount: 120,  icon: "🅿️", color: "#A0BDE0", pct: 4  },
];
