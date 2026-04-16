import { WASH_SERVICES, ADDON_PRODUCTS } from "@/react-app/types/sales";
import { useSales } from "@/react-app/hooks/useSales";
import { cn } from "@/react-app/lib/utils";

export default function ServiceGrid() {
  const { addToCart, cart } = useSales();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getCartQuantity = (itemId: string) => {
    const item = cart.find((i) => i.id === itemId);
    return item?.quantity || 0;
  };

  return (
    <div className="space-y-6">
      {/* Services */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Servicios de Lavado
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {WASH_SERVICES.map((service) => {
            const qty = getCartQuantity(service.id);
            return (
              <button
                key={service.id}
                onClick={() => addToCart({ id: service.id, type: "service", name: service.name, price: service.price })}
                className={cn(
                  "relative p-4 rounded-xl border-2 text-left transition-all hover:scale-[1.02] active:scale-[0.98]",
                  qty > 0
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-border bg-card hover:border-primary/50"
                )}
              >
                {qty > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                    {qty}
                  </span>
                )}
                <span className="text-2xl block mb-2">{service.icon}</span>
                <p className="font-semibold text-sm leading-tight mb-1">{service.name}</p>
                <p className="text-xs text-muted-foreground mb-2">{service.duration}</p>
                <p className="text-primary font-bold">{formatPrice(service.price)}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Addons */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Productos Adicionales
        </h3>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2">
          {ADDON_PRODUCTS.map((product) => {
            const qty = getCartQuantity(product.id);
            return (
              <button
                key={product.id}
                onClick={() => addToCart({ id: product.id, type: "product", name: product.name, price: product.price })}
                className={cn(
                  "relative p-3 rounded-lg border-2 text-center transition-all hover:scale-[1.02] active:scale-[0.98]",
                  qty > 0
                    ? "border-accent bg-accent/10"
                    : "border-border bg-card hover:border-accent/50"
                )}
              >
                {qty > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-[10px] font-bold">
                    {qty}
                  </span>
                )}
                <span className="text-xl block mb-1">{product.icon}</span>
                <p className="text-xs font-medium leading-tight mb-1">{product.name}</p>
                <p className="text-xs text-primary font-bold">{formatPrice(product.price)}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
