export interface CartItem {
  id: string;
  type: "service" | "product";
  name: string;
  price: number;
  quantity: number;
}

export interface Sale {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  clientName?: string;
  clientId?: string;
  vehiclePlate?: string;
  paymentMethod: "efectivo" | "tarjeta" | "transferencia";
  cashReceived?: number;
  change?: number;
  status: "completada" | "anulada";
  createdAt: string;
  createdBy: string;
  notes?: string;
}

export const WASH_SERVICES = [
  { id: "ws1", name: "Lavado Express", price: 25000, duration: "20 min", icon: "💨" },
  { id: "ws2", name: "Lavado Completo", price: 45000, duration: "45 min", icon: "🚿" },
  { id: "ws3", name: "Lavado Premium", price: 70000, duration: "1 hora", icon: "✨" },
  { id: "ws4", name: "Lavado Full Detail", price: 120000, duration: "2 horas", icon: "💎" },
  { id: "ws5", name: "Lavado Motor", price: 35000, duration: "30 min", icon: "🔧" },
  { id: "ws6", name: "Lavado Chasis", price: 40000, duration: "40 min", icon: "🔩" },
  { id: "ws7", name: "Aspirado Interior", price: 20000, duration: "15 min", icon: "🧹" },
  { id: "ws8", name: "Polichado", price: 80000, duration: "1.5 horas", icon: "🪞" },
];

export const ADDON_PRODUCTS = [
  { id: "ap1", name: "Ambientador Premium", price: 15000, icon: "🌸" },
  { id: "ap2", name: "Silicona Tablero", price: 8000, icon: "✨" },
  { id: "ap3", name: "Cera Protectora", price: 25000, icon: "🛡️" },
  { id: "ap4", name: "Limpia Vidrios", price: 5000, icon: "🪟" },
  { id: "ap5", name: "Protector Llantas", price: 12000, icon: "⚫" },
  { id: "ap6", name: "Shampoo Tapicería", price: 18000, icon: "🧴" },
];

export const TAX_RATE = 0.19; // 19% IVA Colombia

export const PAYMENT_METHODS = [
  { id: "efectivo", name: "Efectivo", icon: "💵", color: "bg-success" },
  { id: "tarjeta", name: "Tarjeta", icon: "💳", color: "bg-primary" },
  { id: "transferencia", name: "Transferencia", icon: "📱", color: "bg-info" },
];
