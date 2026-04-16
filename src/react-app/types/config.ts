export interface BusinessInfo {
  name: string;
  slogan: string;
  nit: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  logoUrl: string;
}

export interface TaxConfig {
  ivaEnabled: boolean;
  ivaRate: number; // percentage (19 for Colombia)
  includeIvaInPrices: boolean;
}

export interface OperatingHours {
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  dayName: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface ReceiptConfig {
  showLogo: boolean;
  showNit: boolean;
  showAddress: boolean;
  showPhone: boolean;
  footerMessage: string;
  consecutiveNumber: number;
}

export interface WashPricing {
  id: string;
  name: string;
  price: number;
  time: number; // minutes
  isActive: boolean;
}

export interface SystemConfig {
  currency: string;
  currencySymbol: string;
  dateFormat: string;
  timeFormat: string;
  language: string;
  theme: "light" | "dark" | "system";
}

export interface AppConfig {
  business: BusinessInfo;
  tax: TaxConfig;
  operatingHours: OperatingHours[];
  receipt: ReceiptConfig;
  washPricing: WashPricing[];
  system: SystemConfig;
}

export const DEFAULT_OPERATING_HOURS: OperatingHours[] = [
  { dayOfWeek: 0, dayName: "Domingo", isOpen: false, openTime: "08:00", closeTime: "18:00" },
  { dayOfWeek: 1, dayName: "Lunes", isOpen: true, openTime: "07:00", closeTime: "19:00" },
  { dayOfWeek: 2, dayName: "Martes", isOpen: true, openTime: "07:00", closeTime: "19:00" },
  { dayOfWeek: 3, dayName: "Miércoles", isOpen: true, openTime: "07:00", closeTime: "19:00" },
  { dayOfWeek: 4, dayName: "Jueves", isOpen: true, openTime: "07:00", closeTime: "19:00" },
  { dayOfWeek: 5, dayName: "Viernes", isOpen: true, openTime: "07:00", closeTime: "19:00" },
  { dayOfWeek: 6, dayName: "Sábado", isOpen: true, openTime: "07:00", closeTime: "18:00" },
];

export const CONFIG_SECTIONS = [
  { id: "business", name: "Datos del Negocio", icon: "🏢" },
  { id: "tax", name: "Impuestos", icon: "📊" },
  { id: "hours", name: "Horarios", icon: "🕐" },
  { id: "services", name: "Servicios", icon: "🚗" },
  { id: "receipt", name: "Recibos", icon: "🧾" },
  { id: "system", name: "Sistema", icon: "⚙️" },
];
