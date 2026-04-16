import { useState } from "react";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";
import { Textarea } from "@/react-app/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/react-app/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/react-app/components/ui/dialog";
import { VEHICLE_TYPES, WashService } from "@/react-app/types/wash";
import { useWash } from "@/react-app/hooks/useWash";
import { useConfig } from "@/react-app/hooks/useConfig";

interface NewWashModalProps {
  open: boolean;
  onClose: () => void;
}

export default function NewWashModal({ open, onClose }: NewWashModalProps) {
  const { addService } = useWash();
  const { config } = useConfig();
  const washTypes = config.washPricing.filter(t => t.isActive);

  const [formData, setFormData] = useState({
    plate: "",
    vehicleType: "",
    vehicleColor: "",
    clientName: "",
    clientPhone: "",
    washType: "",
    notes: "",
  });

  const selectedWashType = washTypes.find((t) => t.id === formData.washType);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.plate || !formData.washType || !formData.clientName) {
      return;
    }

    const washType = washTypes.find((t) => t.id === formData.washType)!;

    const newService: Omit<WashService, "id" | "createdAt"> = {
      plate: formData.plate.toUpperCase(),
      vehicleType: formData.vehicleType || "Sedán",
      vehicleColor: formData.vehicleColor || "N/A",
      clientName: formData.clientName,
      clientPhone: formData.clientPhone,
      washType: formData.washType as WashService["washType"],
      status: "waiting",
      operatorId: null,
      operatorName: null,
      notes: formData.notes,
      estimatedTime: washType.time,
      startTime: null,
      endTime: null,
      price: washType.price,
    };

    addService(newService);
    
    // Reset form
    setFormData({
      plate: "",
      vehicleType: "",
      vehicleColor: "",
      clientName: "",
      clientPhone: "",
      washType: "",
      notes: "",
    });
    
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-2xl">🚗</span>
            Registrar Nuevo Lavado
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Plate */}
          <div className="space-y-2">
            <Label htmlFor="plate">Placa del Vehículo *</Label>
            <Input
              id="plate"
              placeholder="ABC-123"
              value={formData.plate}
              onChange={(e) => setFormData({ ...formData, plate: e.target.value })}
              className="uppercase text-lg font-bold tracking-wider"
              required
            />
          </div>

          {/* Vehicle Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleType">Tipo de Vehículo</Label>
              <Select
                value={formData.vehicleType}
                onValueChange={(value) => setFormData({ ...formData, vehicleType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {VEHICLE_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="vehicleColor">Color</Label>
              <Input
                id="vehicleColor"
                placeholder="Ej: Negro, Blanco..."
                value={formData.vehicleColor}
                onChange={(e) => setFormData({ ...formData, vehicleColor: e.target.value })}
              />
            </div>
          </div>

          {/* Client Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName">Nombre del Cliente *</Label>
              <Input
                id="clientName"
                placeholder="Juan Pérez"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clientPhone">Teléfono</Label>
              <Input
                id="clientPhone"
                placeholder="311-555-0000"
                value={formData.clientPhone}
                onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
              />
            </div>
          </div>

          {/* Wash Type */}
          <div className="space-y-2">
            <Label>Tipo de Lavado *</Label>
            <div className="grid grid-cols-2 gap-2">
              {washTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, washType: type.id })}
                  className={`p-3 rounded-lg border-2 text-left transition-all ${
                    formData.washType === type.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="font-semibold text-sm">{type.name}</div>
                  <div className="text-xs text-muted-foreground flex justify-between mt-1">
                    <span>{formatPrice(type.price)}</span>
                    <span>~{type.time} min</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notas u Observaciones</Label>
            <Textarea
              id="notes"
              placeholder="Instrucciones especiales, daños preexistentes, etc."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={2}
            />
          </div>

          {/* Summary */}
          {selectedWashType && (
            <div className="bg-muted/50 rounded-lg p-4 border border-border">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total a cobrar:</span>
                <span className="text-xl font-bold text-primary">
                  {formatPrice(selectedWashType.price)}
                </span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-muted-foreground">Tiempo estimado:</span>
                <span className="text-sm font-medium">{selectedWashType.time} minutos</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              Registrar Lavado
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
