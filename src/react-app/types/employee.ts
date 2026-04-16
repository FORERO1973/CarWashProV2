export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  documentNumber: string;
  role: "operario" | "supervisor" | "admin";
  status: "activo" | "inactivo" | "vacaciones";
  hireDate: string;
  schedule: string;
  salary: number;
  photoUrl?: string;
  servicesCompleted: number;
  rating: number;
  currentTask?: string;
  createdAt: string;
  notes: string;
}

export const EMPLOYEE_ROLES = [
  { id: "operario", name: "Operario", color: "bg-primary/20 text-primary" },
  { id: "supervisor", name: "Supervisor", color: "bg-warning/20 text-warning" },
  { id: "admin", name: "Administrador", color: "bg-accent/20 text-accent" },
];

export const EMPLOYEE_STATUS = [
  { id: "activo", name: "Activo", color: "bg-success/20 text-success" },
  { id: "inactivo", name: "Inactivo", color: "bg-muted text-muted-foreground" },
  { id: "vacaciones", name: "Vacaciones", color: "bg-info/20 text-info" },
];

export const SCHEDULES = [
  "Lunes a Viernes 6:00 AM - 2:00 PM",
  "Lunes a Viernes 2:00 PM - 10:00 PM",
  "Lunes a Sábado 7:00 AM - 3:00 PM",
  "Lunes a Sábado 8:00 AM - 4:00 PM",
  "Sábados y Domingos 7:00 AM - 5:00 PM",
  "Tiempo completo",
];
