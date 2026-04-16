export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  sku: string;
  barcode?: string;
  unit: string;
  purchasePrice: number;
  salePrice: number;
  stock: number;
  minStock: number;
  maxStock: number;
  imageUrl?: string;
  supplier?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  type: "entrada" | "salida" | "ajuste";
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  reference?: string;
  createdAt: string;
  createdBy: string;
}

export const PRODUCT_CATEGORIES = [
  { id: "quimicos", name: "Químicos", icon: "🧪", color: "bg-purple-500/20 text-purple-400" },
  { id: "accesorios", name: "Accesorios", icon: "🧽", color: "bg-blue-500/20 text-blue-400" },
  { id: "consumibles", name: "Consumibles", icon: "📦", color: "bg-green-500/20 text-green-400" },
  { id: "herramientas", name: "Herramientas", icon: "🔧", color: "bg-orange-500/20 text-orange-400" },
  { id: "electricos", name: "Eléctricos", icon: "⚡", color: "bg-yellow-500/20 text-yellow-400" },
];

export const UNITS = [
  { id: "unidad", name: "Unidad" },
  { id: "litro", name: "Litro" },
  { id: "galon", name: "Galón" },
  { id: "kilo", name: "Kilogramo" },
  { id: "metro", name: "Metro" },
  { id: "paquete", name: "Paquete" },
  { id: "caja", name: "Caja" },
];

export const MOVEMENT_TYPES = [
  { id: "entrada", name: "Entrada", color: "text-success" },
  { id: "salida", name: "Salida", color: "text-destructive" },
  { id: "ajuste", name: "Ajuste", color: "text-warning" },
];
