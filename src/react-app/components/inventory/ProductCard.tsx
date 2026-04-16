import { Package, AlertTriangle, TrendingUp, TrendingDown, MoreVertical } from "lucide-react";
import { Product, PRODUCT_CATEGORIES, UNITS } from "@/react-app/types/inventory";
import { cn } from "@/react-app/lib/utils";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const category = PRODUCT_CATEGORIES.find((c) => c.id === product.category);
  const unit = UNITS.find((u) => u.id === product.unit);
  const isLowStock = product.stock <= product.minStock;
  const stockPercentage = Math.min((product.stock / product.maxStock) * 100, 100);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getStockColor = () => {
    if (product.stock <= product.minStock) return "bg-destructive";
    if (product.stock <= product.minStock * 2) return "bg-warning";
    return "bg-success";
  };

  return (
    <div
      onClick={() => onSelect(product)}
      className="bg-card rounded-xl border border-border p-4 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <Package className="w-6 h-6 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-foreground line-clamp-1">{product.name}</h3>
            <button className="p-1.5 rounded-lg hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", category?.color)}>
              {category?.icon} {category?.name}
            </span>
            <span className="text-xs text-muted-foreground">{product.sku}</span>
          </div>
        </div>
      </div>

      {/* Stock Bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-muted-foreground">Stock</span>
          <div className="flex items-center gap-1">
            {isLowStock && <AlertTriangle className="w-3 h-3 text-destructive" />}
            <span className={cn("font-medium", isLowStock ? "text-destructive" : "text-foreground")}>
              {product.stock} {unit?.name}
            </span>
          </div>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full transition-all", getStockColor())}
            style={{ width: `${stockPercentage}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground mt-0.5">
          <span>Mín: {product.minStock}</span>
          <span>Máx: {product.maxStock}</span>
        </div>
      </div>

      {/* Prices */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <TrendingDown className="w-3 h-3" />
            <span>Compra:</span>
            <span className="font-medium text-foreground">{formatPrice(product.purchasePrice)}</span>
          </div>
        </div>
        {product.salePrice > 0 && (
          <div className="text-xs">
            <div className="flex items-center gap-1 text-muted-foreground">
              <TrendingUp className="w-3 h-3" />
              <span>Venta:</span>
              <span className="font-medium text-success">{formatPrice(product.salePrice)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
