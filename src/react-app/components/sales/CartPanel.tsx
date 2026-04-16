import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { useSales } from "@/react-app/hooks/useSales";
import { Button } from "@/react-app/components/ui/button";
import { cn } from "@/react-app/lib/utils";

interface CartPanelProps {
  onCheckout: () => void;
}

export default function CartPanel({ onCheckout }: CartPanelProps) {
  const { cart, updateQuantity, removeFromCart, clearCart, getCartTotals } = useSales();
  const { subtotal, tax, total } = getCartTotals();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-6">
        <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
          <ShoppingCart className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-semibold mb-1">Carrito vacío</h3>
        <p className="text-sm text-muted-foreground">
          Selecciona servicios o productos para agregar
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold flex items-center gap-2">
          <ShoppingCart className="w-4 h-4" />
          Carrito ({cart.length})
        </h3>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:text-destructive">
          <Trash2 className="w-4 h-4 mr-1" />
          Limpiar
        </Button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {cart.map((item) => (
          <div
            key={item.id}
            className={cn(
              "p-3 rounded-lg border",
              item.type === "service" ? "bg-primary/5 border-primary/20" : "bg-accent/5 border-accent/20"
            )}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatPrice(item.price)} c/u
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-muted-foreground hover:text-destructive p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-7 h-7 rounded-md bg-muted flex items-center justify-center hover:bg-muted/80"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-7 h-7 rounded-md bg-muted flex items-center justify-center hover:bg-muted/80"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <p className="font-bold text-primary">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="border-t border-border p-4 space-y-3 bg-muted/30">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">IVA (19%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
          <span>Total</span>
          <span className="text-primary">{formatPrice(total)}</span>
        </div>

        <Button className="w-full h-12 text-base" onClick={onCheckout}>
          💳 Cobrar {formatPrice(total)}
        </Button>
      </div>
    </div>
  );
}
