import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Product, StockMovement } from "@/react-app/types/inventory";

interface InventoryContextType {
  products: Product[];
  movements: StockMovement[];
  isLoading: boolean;
  addProduct: (product: Omit<Product, "id" | "createdAt" | "updatedAt">) => Promise<void>;
  updateProduct: (id: string, data: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  adjustStock: (productId: string, quantity: number, type: StockMovement["type"], reason: string) => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  getLowStockProducts: () => Product[];
  searchProducts: (query: string) => Product[];
}

const InventoryContext = createContext<InventoryContextType | null>(null);

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch Products
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products from backend:", err);
        setIsLoading(false);
      });

    // Fetch Movements
    fetch("/api/movements")
      .then((res) => res.json())
      .then((data) => {
        setMovements(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const addProduct = async (product: Omit<Product, "id" | "createdAt" | "updatedAt">) => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });
      if (res.ok) {
        const newProduct = await res.json();
        setProducts((prev) => [newProduct, ...prev]);
      }
    } catch (e) {
      console.error("Failed to add product:", e);
    }
  };

  const updateProduct = async (id: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
      )
    );

    try {
      await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.error("Failed to update product:", e);
    }
  };

  const deleteProduct = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    // TODO: implement DELETE
  };

  const adjustStock = async (
    productId: string,
    quantity: number,
    type: StockMovement["type"],
    reason: string
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const previousStock = product.stock;
    let newStock = previousStock;

    if (type === "entrada") {
      newStock = previousStock + quantity;
    } else if (type === "salida") {
      newStock = Math.max(0, previousStock - quantity);
    } else {
      newStock = quantity; // ajuste directo
    }

    // Actualizamos optimísticamente el producto
    updateProduct(productId, { stock: newStock });

    const movement = {
      id: `m${Date.now()}`,
      productId,
      type,
      quantity,
      previousStock,
      newStock,
      reason,
      createdAt: new Date().toISOString(),
      createdBy: "Carlos Admin",
    };

    setMovements((prev) => [movement as StockMovement, ...prev]);

    try {
      // Registrar movimiento de stock remotamente
      await fetch("/api/movements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movement),
      });
    } catch (err) {
      console.error("Failed to register stock movement", err);
    }
  };

  const getProductById = (id: string) => {
    return products.find((p) => p.id === id);
  };

  const getLowStockProducts = () => {
    return products.filter((p) => p.stock <= p.minStock && p.isActive);
  };

  const searchProducts = (query: string) => {
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.barcode && p.barcode.includes(q))
    );
  };

  return (
    <InventoryContext.Provider
      value={{
        products,
        movements,
        isLoading,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,
        getProductById,
        getLowStockProducts,
        searchProducts,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory must be used within an InventoryProvider");
  }
  return context;
}
