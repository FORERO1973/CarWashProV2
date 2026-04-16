import { Check, Printer } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import {
  Dialog,
  DialogContent,
} from "@/react-app/components/ui/dialog";
import { Sale, PAYMENT_METHODS } from "@/react-app/types/sales";

interface ReceiptModalProps {
  sale: Sale | null;
  open: boolean;
  onClose: () => void;
}

export default function ReceiptModal({ sale, open, onClose }: ReceiptModalProps) {
  if (!sale) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("es-CO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const paymentMethod = PAYMENT_METHODS.find((m) => m.id === sale.paymentMethod);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm p-0 overflow-hidden">
        {/* Success Header */}
        <div className="bg-success text-success-foreground p-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
            <Check className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold">¡Venta Exitosa!</h2>
          <p className="text-success-foreground/80 text-sm">{formatDateTime(sale.createdAt)}</p>
        </div>

        {/* Receipt Content */}
        <div className="p-6 space-y-4">
          {/* Client Info */}
          {(sale.clientName || sale.vehiclePlate) && (
            <div className="text-center text-sm border-b border-dashed border-border pb-4">
              {sale.clientName && <p className="font-medium">{sale.clientName}</p>}
              {sale.vehiclePlate && (
                <p className="font-mono text-muted-foreground">🚗 {sale.vehiclePlate}</p>
              )}
            </div>
          )}

          {/* Items */}
          <div className="space-y-2">
            {sale.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span>
                  {item.quantity}x {item.name}
                </span>
                <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="border-t border-dashed border-border pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(sale.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">IVA (19%)</span>
              <span>{formatPrice(sale.tax)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-2">
              <span>Total</span>
              <span className="text-primary">{formatPrice(sale.total)}</span>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-muted/50 rounded-lg p-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Método:</span>
              <span className="flex items-center gap-1">
                {paymentMethod?.icon} {paymentMethod?.name}
              </span>
            </div>
            {sale.cashReceived && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recibido:</span>
                  <span>{formatPrice(sale.cashReceived)}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Cambio:</span>
                  <span className="text-success">{formatPrice(sale.change || 0)}</span>
                </div>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={onClose}>
              Cerrar
            </Button>
            <Button variant="outline" className="flex-1">
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-muted-foreground pt-2">
            ¡Gracias por su visita! 🚗✨
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
