import { AppConfig, DEFAULT_OPERATING_HOURS } from "@/react-app/types/config";

export const defaultConfig: AppConfig = {
  business: {
    name: "AquaWash Pro",
    slogan: "Limpieza profesional para tu vehículo",
    nit: "900.123.456-7",
    address: "Carrera 15 #100-20, Local 101",
    city: "Bogotá, Colombia",
    phone: "(601) 555-0100",
    whatsapp: "+57 311 555 0100",
    email: "contacto@aquawashpro.co",
    website: "www.aquawashpro.co",
    logoUrl: "",
  },
  tax: {
    ivaEnabled: true,
    ivaRate: 19,
    includeIvaInPrices: true,
  },
  operatingHours: DEFAULT_OPERATING_HOURS,
  receipt: {
    showLogo: true,
    showNit: true,
    showAddress: true,
    showPhone: true,
    footerMessage: "¡Gracias por su preferencia! Vuelva pronto.",
    consecutiveNumber: 1001,
  },
  washPricing: [
    { id: "express", name: "Express", price: 25000, time: 15, isActive: true },
    { id: "basico", name: "Básico", price: 35000, time: 30, isActive: true },
    { id: "premium", name: "Premium", price: 55000, time: 45, isActive: true },
    { id: "detailing", name: "Detailing", price: 150000, time: 120, isActive: true },
  ],
  system: {
    currency: "COP",
    currencySymbol: "$",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24h",
    language: "es-CO",
    theme: "dark",
  },
};
