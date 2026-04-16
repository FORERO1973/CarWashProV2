export interface WashService {
  id: string;
  plate: string;
  vehicleType: string;
  vehicleColor: string;
  clientName: string;
  clientPhone: string;
  washType: "basico" | "premium" | "detailing" | "express";
  status: "waiting" | "inProgress" | "completed" | "delivered";
  operatorId: string | null;
  operatorName: string | null;
  notes: string;
  estimatedTime: number; // minutes
  startTime: string | null;
  endTime: string | null;
  createdAt: string;
  price: number;
}

export interface WashColumn {
  id: "waiting" | "inProgress" | "completed" | "delivered";
  title: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const WASH_COLUMNS: WashColumn[] = [
  { 
    id: "waiting", 
    title: "En Espera", 
    color: "text-warning",
    bgColor: "bg-warning",
    borderColor: "border-warning/30"
  },
  { 
    id: "inProgress", 
    title: "En Proceso", 
    color: "text-primary",
    bgColor: "bg-primary",
    borderColor: "border-primary/30"
  },
  { 
    id: "completed", 
    title: "Finalizado", 
    color: "text-success",
    bgColor: "bg-success",
    borderColor: "border-success/30"
  },
  { 
    id: "delivered", 
    title: "Entregado", 
    color: "text-muted-foreground",
    bgColor: "bg-muted-foreground",
    borderColor: "border-muted/50"
  },
];

export const WASH_TYPES = [
  { id: "express", name: "Express", price: 25000, time: 15 },
  { id: "basico", name: "Básico", price: 35000, time: 30 },
  { id: "premium", name: "Premium", price: 55000, time: 45 },
  { id: "detailing", name: "Detailing", price: 150000, time: 120 },
];

export const VEHICLE_TYPES = [
  "Sedán",
  "SUV",
  "Camioneta",
  "Pickup",
  "Deportivo",
  "Van",
  "Moto",
];
