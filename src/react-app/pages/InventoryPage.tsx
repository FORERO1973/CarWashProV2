import { useState } from "react";
import { Plus, Search, Package, AlertTriangle, DollarSign, Layers } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import ProductCard from "@/react-app/components/inventory/ProductCard";
import NewProductModal from "@/react-app/components/inventory/NewProductModal";
import ProductDetailModal from "@/react-app/components/inventory/ProductDetailModal";
import { InventoryProvider, useInventory } from "@/react-app/hooks/useInventory";
import { Product, PRODUCT_CATEGORIES } from "@/react-app/types/inventory";
import { cn } from "@/react-app/lib/utils";

function InventoryPageContent() {
  const { products, searchProducts, getLowStockProducts } = useInventory();
  const [newProductOpen, setNewProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const filteredProducts = searchQuery
    ? searchProducts(searchQuery)
    : categoryFilter
    ? products.filter((p) => p.category === categoryFilter)
    : products;

  const lowStockProducts = getLowStockProducts();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      notation: "compact",
    }).format(price);
  };

  const stats = {
    total: products.length,
    lowStock: lowStockProducts.length,
    totalValue: products.reduce((sum, p) => sum + (p.stock * p.purchasePrice), 0),
    categories: new Set(products.map((p) => p.category)).size,
  };

  return (
    <AppLayout title="Inventario" subtitle="Gestión de productos y stock">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Productos</span>
            <p className="text-lg font-bold text-foreground flex items-center gap-1">
              <Package className="w-4 h-4 text-muted-foreground" />
              {stats.total}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Stock Bajo</span>
            <p className={cn("text-lg font-bold flex items-center gap-1", stats.lowStock > 0 ? "text-destructive" : "text-success")}>
              <AlertTriangle className="w-4 h-4" />
              {stats.lowStock}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Valor Total</span>
            <p className="text-lg font-bold text-primary flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              {formatPrice(stats.totalValue)}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Categorías</span>
            <p className="text-lg font-bold text-foreground flex items-center gap-1">
              <Layers className="w-4 h-4 text-muted-foreground" />
              {stats.categories}
            </p>
          </div>
        </div>

        <Button onClick={() => setNewProductOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Producto
        </Button>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <span className="font-semibold text-destructive">
              {lowStockProducts.length} producto(s) con stock bajo
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowStockProducts.slice(0, 5).map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className="text-xs px-2 py-1 bg-card border border-border rounded hover:border-destructive transition-colors"
              >
                {p.name} ({p.stock})
              </button>
            ))}
            {lowStockProducts.length > 5 && (
              <span className="text-xs text-muted-foreground py-1">
                +{lowStockProducts.length - 5} más
              </span>
            )}
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, SKU o código de barras..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={categoryFilter === null ? "secondary" : "outline"}
            size="sm"
            onClick={() => setCategoryFilter(null)}
          >
            Todos
          </Button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant={categoryFilter === cat.id ? "secondary" : "outline"}
              size="sm"
              onClick={() => setCategoryFilter(cat.id)}
            >
              {cat.icon} {cat.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Package className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-1">No hay productos</h3>
          <p className="text-muted-foreground text-sm mb-4">
            {searchQuery
              ? "No se encontraron productos con esa búsqueda"
              : "Agrega tu primer producto para comenzar"}
          </p>
          {!searchQuery && (
            <Button onClick={() => setNewProductOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar Producto
            </Button>
          )}
        </div>
      )}

      {/* Modals */}
      <NewProductModal open={newProductOpen} onClose={() => setNewProductOpen(false)} />
      <ProductDetailModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </AppLayout>
  );
}

export default function InventoryPage() {
  return (
    <InventoryProvider>
      <InventoryPageContent />
    </InventoryProvider>
  );
}
