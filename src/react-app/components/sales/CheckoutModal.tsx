import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/react-app/components/ui/dialog";
import { useSales } from "@/react-app/hooks/useSales";
import { PAYMENT_METHODS, Sale } from "@/react-app/types/sales";
import { cn } from "@/react-app/lib/utils";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  onComplete: (sale: Sale) => void;
}

export default function CheckoutModal({ open, onClose, onComplete }: CheckoutModalProps) {
  const { getCartTotals, completeSale, cart } = useSales();
  const { subtotal, tax, total } = getCartTotals();

  const [paymentMethod, setPaymentMethod] = useState<Sale["paymentMethod"]>("efectivo");
  const [clientName, setClientName] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [cashReceived, setCashReceived] = useState("");

  const cashAmount = parseFloat(cashReceived) || 0;
  const change = cashAmount - total;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const quickAmounts = [50000, 100000, 150000, 200000];

  const canComplete = paymentMethod !== "efectivo" || cashAmount >= total;

  const handleComplete = async () => {
    try {
      const sale = await completeSale(
        paymentMethod,
        clientName || undefined,
        vehiclePlate || undefined,
        paymentMethod === "efectivo" ? cashAmount : undefined
      );
      setClientName("");
      setVehiclePlate("");
      setCashReceived("");
      setPaymentMethod("efectivo");
      onComplete(sale);
    } catch(err) {
      console.error(err);
    }
  };

  const handleClose = () => {
    setClientName("");
    setVehiclePlate("");
    setCashReceived("");
    setPaymentMethod("efectivo");
    onClose();
  };

  if (cart.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-2xl">💳</span>
            Finalizar Venta
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-4">
          {/* Summary */}
          <div className="bg-muted/50 rounded-xl p-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Artículos: {cart.length}</span>
              <span>Subtotal: {formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">IVA (19%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between text-2xl font-bold pt-2 border-t border-border">
              <span>Total</span>
              <span className="text-primary">{formatPrice(total)}</span>
            </div>
          </div>

          {/* Client Info (optional) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Cliente (opcional)</Label>
              <Input
                placeholder="Nombre del cliente"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Placa (opcional)</Label>
              <Input
                placeholder="ABC-123"
                value={vehiclePlate}
                onChange={(e) => setVehiclePlate(e.target.value.toUpperCase())}
                className="font-mono"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label>Método de Pago</Label>
            <div className="grid grid-cols-3 gap-2">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id as Sale["paymentMethod"])}
                  className={cn(
                    "p-3 rounded-xl border-2 transition-all text-center",
                    paymentMethod === method.id
                      ? `border-primary ${method.color}/20`
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <span className="text-2xl block mb-1">{method.icon}</span>
                  <span className="text-sm font-medium">{method.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cash Payment */}
          {paymentMethod === "efectivo" && (
            <div className="space-y-3 p-4 bg-success/5 border border-success/20 rounded-xl">
              <div className="space-y-2">
                <Label>Efectivo Recibido</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={cashReceived}
                  onChange={(e) => setCashReceived(e.target.value)}
                  className="text-xl font-bold text-center h-14"
                />
              </div>
              <div className="flex gap-2">
                {quickAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setCashReceived(amount.toString())}
                    className="flex-1 py-2 px-3 text-sm font-medium bg-muted rounded-lg hover:bg-muted/80"
                  >
                    {formatPrice(amount)}
                  </button>
                ))}
              </div>
              {cashAmount > 0 && (
                <div className={cn(
                  "flex justify-between items-center p-3 rounded-lg",
                  change >= 0 ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                )}>
                  <span className="font-medium">Cambio:</span>
                  <span className="text-xl font-bold">{formatPrice(Math.max(0, change))}</span>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1" onClick={handleClose}>
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
            <Button
              className="flex-1 h-12"
              onClick={handleComplete}
              disabled={!canComplete}
            >
              <Check className="w-4 h-4 mr-2" />
              Confirmar Venta
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
