export interface Vehicle {
  id: string;
  plate: string;
  type: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  imageUrl?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  documentType: "CC" | "NIT" | "CE";
  documentNumber: string;
  address: string;
  segment: "regular" | "frecuente" | "vip";
  vehicles: Vehicle[];
  totalVisits: number;
  totalSpent: number;
  lastVisit: string | null;
  createdAt: string;
  notes: string;
}

export const DOCUMENT_TYPES = [
  { id: "CC", name: "Cédula de Ciudadanía" },
  { id: "NIT", name: "NIT" },
  { id: "CE", name: "Cédula de Extranjería" },
];

export const CLIENT_SEGMENTS = [
  { id: "regular", name: "Regular", color: "bg-muted text-muted-foreground" },
  { id: "frecuente", name: "Frecuente", color: "bg-primary/20 text-primary" },
  { id: "vip", name: "VIP", color: "bg-warning/20 text-warning" },
];

export const VEHICLE_BRANDS = [
  "Chevrolet",
  "Renault",
  "Mazda",
  "Toyota",
  "Nissan",
  "Kia",
  "Hyundai",
  "Ford",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Volkswagen",
  "Honda",
  "Suzuki",
  "Otro",
];
