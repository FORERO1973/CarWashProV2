import { useState } from "react";
import { Package, Edit2, Trash2, Plus, Minus, RefreshCw, AlertTriangle, History } from "lucide-react";
import { Product, PRODUCT_CATEGORIES, UNITS, MOVEMENT_TYPES, StockMovement } from "@/react-app/types/inventory";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/react-app/components/ui/select";
import { cn } from "@/react-app/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/react-app/components/ui/dialog";
import { useInventory } from "@/react-app/hooks/useInventory";

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export default function ProductDetailModal({ product, open, onClose }: ProductDetailModalProps) {
  const { adjustStock, movements } = useInventory();
  const [showAdjust, setShowAdjust] = useState(false);
  const [adjustType, setAdjustType] = useState<StockMovement["type"]>("entrada");
  const [adjustQty, setAdjustQty] = useState(1);
  const [adjustReason, setAdjustReason] = useState("");

  if (!product) return null;

  const category = PRODUCT_CATEGORIES.find((c) => c.id === product.category);
  const unit = UNITS.find((u) => u.id === product.unit);
  const isLowStock = product.stock <= product.minStock;
  const stockPercentage = Math.min((product.stock / product.maxStock) * 100, 100);
  const profitMargin = product.salePrice > 0 
    ? ((product.salePrice - product.purchasePrice) / product.purchasePrice * 100).toFixed(1)
    : 0;

  const productMovements = movements.filter((m) => m.productId === product.id).slice(0, 5);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("es-CO", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStockColor = () => {
    if (product.stock <= product.minStock) return "bg-destructive";
    if (product.stock <= product.minStock * 2) return "bg-warning";
    return "bg-success";
  };

  const handleAdjust = () => {
    if (adjustQty > 0 && adjustReason) {
      adjustStock(product.id, adjustQty, adjustType, adjustReason);
      setShowAdjust(false);
      setAdjustQty(1);
      setAdjustReason("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="w-8 h-8 text-muted-foreground" />
              )}
            </div>
            <div>
              <DialogTitle className="text-xl">{product.name}</DialogTitle>
              <div className="flex items-center gap-2 mt-1">
                <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", category?.color)}>
                  {category?.icon} {category?.name}
                </span>
                <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Low Stock Warning */}
          {isLowStock && (
            <div className="flex items-center gap-3 p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <div>
                <p className="font-medium text-destructive">Stock bajo</p>
                <p className="text-sm text-muted-foreground">
                  El inventario está por debajo del mínimo recomendado ({product.minStock} {unit?.name})
                </p>
              </div>
            </div>
          )}

          {/* Stock & Prices */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className={cn("text-2xl font-bold", isLowStock ? "text-destructive" : "text-foreground")}>
                {product.stock}
              </p>
              <p className="text-xs text-muted-foreground">{unit?.name} en Stock</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-foreground">{formatPrice(product.purchasePrice)}</p>
              <p className="text-xs text-muted-foreground">Precio Compra</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-success">{formatPrice(product.salePrice)}</p>
              <p className="text-xs text-muted-foreground">Precio Venta</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-primary">{profitMargin}%</p>
              <p className="text-xs text-muted-foreground">Margen</p>
            </div>
          </div>

          {/* Stock Bar */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium">Nivel de Inventario</span>
              <span className="text-muted-foreground">
                {product.stock} / {product.maxStock} {unit?.name}
              </span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all", getStockColor())}
                style={{ width: `${stockPercentage}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Mín: {product.minStock}</span>
              <span>Máx: {product.maxStock}</span>
            </div>
          </div>

          {/* Stock Adjustment */}
          {!showAdjust ? (
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => { setAdjustType("entrada"); setShowAdjust(true); }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Entrada
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => { setAdjustType("salida"); setShowAdjust(true); }}
              >
                <Minus className="w-4 h-4 mr-2" />
                Salida
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => { setAdjustType("ajuste"); setShowAdjust(true); }}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Ajuste
              </Button>
            </div>
          ) : (
            <div className="bg-muted/30 rounded-lg p-4 border border-border space-y-3">
              <div className="flex items-center gap-2">
                <Select value={adjustType} onValueChange={(v) => setAdjustType(v as StockMovement["type"])}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MOVEMENT_TYPES.map((t) => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  min="1"
                  value={adjustQty}
                  onChange={(e) => setAdjustQty(parseInt(e.target.value) || 1)}
                  className="w-24"
                />
                <span className="text-sm text-muted-foreground">{unit?.name}</span>
              </div>
              <Input
                placeholder="Razón del movimiento (compra, uso, corrección...)"
                value={adjustReason}
                onChange={(e) => setAdjustReason(e.target.value)}
              />
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowAdjust(false)}>
                  Cancelar
                </Button>
                <Button size="sm" onClick={handleAdjust}>
                  Confirmar
                </Button>
              </div>
            </div>
          )}

          {/* Description */}
          {product.description && (
            <div>
              <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                Descripción
              </h4>
              <p className="text-sm">{product.description}</p>
            </div>
          )}

          {/* Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                Información
              </h4>
              <div className="bg-card border border-border rounded-lg p-3 space-y-2 text-sm">
                {product.barcode && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Código de Barras</span>
                    <span>{product.barcode}</span>
                  </div>
                )}
                {product.supplier && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Proveedor</span>
                    <span>{product.supplier}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Última actualización</span>
                  <span>{formatDate(product.updatedAt)}</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                Movimientos Recientes
              </h4>
              <div className="bg-card border border-border rounded-lg p-3 space-y-2 text-sm max-h-32 overflow-y-auto">
                {productMovements.length > 0 ? (
                  productMovements.map((m) => (
                    <div key={m.id} className="flex items-center justify-between">
                      <span className={cn("font-medium", MOVEMENT_TYPES.find((t) => t.id === m.type)?.color)}>
                        {m.type === "entrada" ? "+" : m.type === "salida" ? "-" : "="}{m.quantity}
                      </span>
                      <span className="text-muted-foreground text-xs truncate ml-2">{m.reason}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-2">Sin movimientos</p>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1">
              <Edit2 className="w-4 h-4 mr-2" />
              Editar
            </Button>
            <Button variant="outline" className="text-destructive hover:bg-destructive/10">
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar
            </Button>
            <Button className="flex-1">
              <History className="w-4 h-4 mr-2" />
              Historial Completo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
