import { useState, createContext, useContext, ReactNode, useEffect } from "react";
import { Sale, CartItem, TAX_RATE } from "@/react-app/types/sales";

interface SalesContextType {
  sales: Sale[];
  isLoading: boolean;
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotals: () => { subtotal: number; tax: number; total: number };
  completeSale: (
    paymentMethod: Sale["paymentMethod"],
    clientName?: string,
    vehiclePlate?: string,
    cashReceived?: number
  ) => Promise<Sale>;
  getTodaySales: () => Sale[];
  getTodayRevenue: () => number;
  getTodaySalesCount: () => number;
}

const SalesContext = createContext<SalesContextType | null>(null);

export function SalesProvider({ children }: { children: ReactNode }) {
  const [sales, setSales] = useState<Sale[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/sales")
      .then((res) => res.json())
      .then((data) => {
        setSales(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch sales:", err);
        setIsLoading(false);
      });
  }, []);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setCart([]);

  const getCartTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const completeSale = async (
    paymentMethod: Sale["paymentMethod"],
    clientName?: string,
    vehiclePlate?: string,
    cashReceived?: number
  ): Promise<Sale> => {
    const { subtotal, tax, total } = getCartTotals();
    const newSale = {
      id: `sale${Date.now()}`,
      items: [...cart],
      subtotal,
      tax,
      total,
      clientName,
      vehiclePlate,
      paymentMethod,
      cashReceived: paymentMethod === "efectivo" ? cashReceived : undefined,
      change: paymentMethod === "efectivo" && cashReceived ? cashReceived - total : undefined,
      status: "completada" as const,
      createdAt: new Date().toISOString(),
      createdBy: "Carlos Admin",
    };

    try {
       const res = await fetch("/api/sales", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newSale)
       });
       const savedSale = await res.json();
       setSales((prev) => [savedSale, ...prev]);
       clearCart();
       return savedSale;
    } catch(err) {
       console.error("Error creating sale", err);
       throw err;
    }
  };

  const getTodaySales = () => {
    const today = new Date().toISOString().split("T")[0];
    return sales.filter((s) => s.createdAt.startsWith(today) && s.status === "completada");
  };

  const getTodayRevenue = () => {
    return getTodaySales().reduce((sum, s) => sum + s.total, 0);
  };

  const getTodaySalesCount = () => getTodaySales().length;

  return (
    <SalesContext.Provider
      value={{
        sales,
        isLoading,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotals,
        completeSale,
        getTodaySales,
        getTodayRevenue,
        getTodaySalesCount,
      }}
    >
      {children}
    </SalesContext.Provider>
  );
}

export function useSales() {
  const context = useContext(SalesContext);
  if (!context) {
    throw new Error("useSales must be used within a SalesProvider");
  }
  return context;
}
