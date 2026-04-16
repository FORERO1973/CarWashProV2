import { useState } from "react";
import { DollarSign, Receipt, History } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import { Button } from "@/react-app/components/ui/button";
import ServiceGrid from "@/react-app/components/sales/ServiceGrid";
import CartPanel from "@/react-app/components/sales/CartPanel";
import CheckoutModal from "@/react-app/components/sales/CheckoutModal";
import ReceiptModal from "@/react-app/components/sales/ReceiptModal";
import { SalesProvider, useSales } from "@/react-app/hooks/useSales";
import { Sale, PAYMENT_METHODS } from "@/react-app/types/sales";
import { cn } from "@/react-app/lib/utils";

function SalesPageContent() {
  const { getTodayRevenue, getTodaySalesCount, getTodaySales } = useSales();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [completedSale, setCompletedSale] = useState<Sale | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const todaySales = getTodaySales();

  const handleSaleComplete = (sale: Sale) => {
    setCheckoutOpen(false);
    setCompletedSale(sale);
  };

  return (
    <AppLayout title="Punto de Venta" subtitle="Ventas y facturación">
      <div className="h-[calc(100vh-8rem)] flex gap-6">
        {/* Main Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Stats Bar */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-xl px-4 py-2">
              <span className="text-xs text-primary/80">Ventas Hoy</span>
              <p className="text-2xl font-bold text-primary flex items-center gap-2">
                <Receipt className="w-5 h-5" />
                {getTodaySalesCount()}
              </p>
            </div>
            <div className="bg-gradient-to-br from-success/20 to-success/10 border border-success/30 rounded-xl px-4 py-2">
              <span className="text-xs text-success/80">Ingresos Hoy</span>
              <p className="text-2xl font-bold text-success flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                {formatPrice(getTodayRevenue())}
              </p>
            </div>
            <Button
              variant="outline"
              className={cn(showHistory && "bg-muted")}
              onClick={() => setShowHistory(!showHistory)}
            >
              <History className="w-4 h-4 mr-2" />
              {showHistory ? "Ver POS" : "Historial"}
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {showHistory ? (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold mb-4">Ventas del Día</h3>
                {todaySales.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Receipt className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay ventas registradas hoy</p>
                  </div>
                ) : (
                  todaySales.map((sale) => {
                    const paymentMethod = PAYMENT_METHODS.find((m) => m.id === sale.paymentMethod);
                    return (
                      <div
                        key={sale.id}
                        className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-colors cursor-pointer"
                        onClick={() => setCompletedSale(sale)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Receipt className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold">{sale.clientName || "Cliente General"}</p>
                              <p className="text-xs text-muted-foreground">
                                {sale.vehiclePlate && `🚗 ${sale.vehiclePlate} · `}
                                {formatTime(sale.createdAt)}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-primary">{formatPrice(sale.total)}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                              {paymentMethod?.icon} {paymentMethod?.name}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {sale.items.map((item, i) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-0.5 bg-muted rounded-full"
                            >
                              {item.quantity}x {item.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <ServiceGrid />
            )}
          </div>
        </div>

        {/* Cart Sidebar */}
        {!showHistory && (
          <div className="w-80 bg-card border border-border rounded-2xl overflow-hidden flex-shrink-0 hidden lg:flex flex-col">
            <CartPanel onCheckout={() => setCheckoutOpen(true)} />
          </div>
        )}
      </div>

      {/* Mobile Cart Button */}
      {!showHistory && (
        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2">
          <Button
            size="lg"
            className="shadow-lg shadow-primary/30 h-14 px-8"
            onClick={() => setCheckoutOpen(true)}
          >
            <DollarSign className="w-5 h-5 mr-2" />
            Ver Carrito
          </Button>
        </div>
      )}

      {/* Modals */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onComplete={handleSaleComplete}
      />
      <ReceiptModal
        sale={completedSale}
        open={!!completedSale}
        onClose={() => setCompletedSale(null)}
      />
    </AppLayout>
  );
}

export default function SalesPage() {
  return (
    <SalesProvider>
      <SalesPageContent />
    </SalesProvider>
  );
}
