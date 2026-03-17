// src/config/pages.js
// Centralna konfiguracja stron — metadane, ścieżki, uprawnienia
// Wydzielone z App.jsx żeby nie powodować błędów parsera Babel

export const PAGE_META = {
  landing:        { title: 'MotoHelperAI',        icon: '🏠', group: null },
  dashboard:      { title: 'Dashboard',            icon: '🏠', group: null },
  garage:         { title: 'Mój Garaż',            icon: '🚗', group: 'Pojazdy' },
  vehicle:        { title: 'Szczegóły pojazdu',    icon: '🚗', group: 'Pojazdy' },
  vin:            { title: 'Sprawdź VIN',          icon: '🔍', group: 'Pojazdy' },
  'vin-detail':   { title: 'Raport VIN',           icon: '🔍', group: 'Pojazdy' },
  obd:            { title: 'Diagnostyka OBD',      icon: '🔌', group: 'Pojazdy' },
  history:        { title: 'Historia serwisów',    icon: '📋', group: 'Serwis' },
  booking:        { title: 'Rezerwacje',           icon: '📅', group: 'Serwis' },
  insurance:      { title: 'Ubezpieczenia',        icon: '🛡️', group: 'Finanse' },
  fuel:           { title: 'Paliwo & Koszty',      icon: '⛽', group: 'Finanse' },
  analytics:      { title: 'Analityka',            icon: '📊', group: 'Finanse' },
  sell:           { title: 'Sprzedaj auto',        icon: '💰', group: 'Finanse' },
  parking:        { title: 'Parking Finder',       icon: '🅿️', group: 'Narzędzia' },
  chat:           { title: 'Czat z mechanikiem',   icon: '💬', group: 'Narzędzia' },
  notifications:  { title: 'Powiadomienia',        icon: '🔔', group: 'Narzędzia' },
  plan:           { title: 'Zmień pakiet',         icon: '🔄', group: null },
  profile:        { title: 'Mój profil',           icon: '👤', group: null },
  workshop:       { title: 'Panel Warsztatu',      icon: '🔧', group: null },
  fleet:          { title: 'Panel Floty',          icon: '🚛', group: null },
  drivers:        { title: 'Kierowcy',             icon: '👤', group: 'Flota' },
  invoices:       { title: 'Faktury',              icon: '🧾', group: 'Warsztat' },
  'access-denied':{ title: 'Brak dostępu',        icon: '🚫', group: null },
};

// Strony które NIE wymagają logowania
export const PUBLIC_ROUTES = new Set(["landing", "login", "register", "vin"]);

// Strony traktowane jako "korzeń" — brak przycisku Wstecz
export const ROOT_VIEWS = new Set(['landing', 'dashboard', 'login', 'register', 'access-denied']);

// Mapowanie roli → strona domyślna po zalogowaniu
export const ROLE_HOME = {
  customer: "dashboard",
  mechanic: "workshop",
  fleet:    "fleet",
};
