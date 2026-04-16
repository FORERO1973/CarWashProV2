import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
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
import { Client, Vehicle, DOCUMENT_TYPES, CLIENT_SEGMENTS, VEHICLE_BRANDS } from "@/react-app/types/client";
import { VEHICLE_TYPES } from "@/react-app/types/wash";
import { useClients } from "@/react-app/hooks/useClients";

interface NewClientModalProps {
  open: boolean;
  onClose: () => void;
}

export default function NewClientModal({ open, onClose }: NewClientModalProps) {
  const { addClient } = useClients();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    documentType: "CC" as Client["documentType"],
    documentNumber: "",
    address: "",
    segment: "regular" as Client["segment"],
    notes: "",
  });
  
  const [vehicles, setVehicles] = useState<Omit<Vehicle, "id">[]>([]);
  const [newVehicle, setNewVehicle] = useState({
    plate: "",
    type: "",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    color: "",
  });
  const [showVehicleForm, setShowVehicleForm] = useState(false);

  const handleAddVehicle = () => {
    if (newVehicle.plate && newVehicle.brand) {
      setVehicles([...vehicles, { ...newVehicle }]);
      setNewVehicle({
        plate: "",
        type: "",
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        color: "",
      });
      setShowVehicleForm(false);
    }
  };

  const handleRemoveVehicle = (index: number) => {
    setVehicles(vehicles.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
      return;
    }

    addClient({
      ...formData,
      vehicles: vehicles.map((v, i) => ({ ...v, id: `temp-${i}` })),
    });
    
    // Reset
    setFormData({
      name: "",
      email: "",
      phone: "",
      documentType: "CC",
      documentNumber: "",
      address: "",
      segment: "regular",
      notes: "",
    });
    setVehicles([]);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-2xl">👤</span>
            Nuevo Cliente
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {/* Personal Info */}
          <div>
            <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
              Información Personal
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-2">
                <Label htmlFor="name">Nombre Completo *</Label>
                <Input
                  id="name"
                  placeholder="Juan Carlos Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="documentType">Tipo de Documento</Label>
                <Select
                  value={formData.documentType}
                  onValueChange={(value) => setFormData({ ...formData, documentType: value as Client["documentType"] })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DOCUMENT_TYPES.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="documentNumber">Número de Documento</Label>
                <Input
                  id="documentNumber"
                  placeholder="1234567890"
                  value={formData.documentNumber}
                  onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
              Contacto
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  placeholder="311-555-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="cliente@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  placeholder="Calle 100 #15-20, Bogotá"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Segment */}
          <div>
            <Label>Segmento</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {CLIENT_SEGMENTS.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, segment: seg.id as Client["segment"] })}
                  className={`p-3 rounded-lg border-2 text-center transition-all ${
                    formData.segment === seg.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span className="font-medium text-sm">{seg.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Vehicles */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                Vehículos ({vehicles.length})
              </h4>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowVehicleForm(true)}
              >
                <Plus className="w-4 h-4 mr-1" />
                Agregar
              </Button>
            </div>

            {vehicles.length > 0 && (
              <div className="space-y-2 mb-3">
                {vehicles.map((v, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border"
                  >
                    <div>
                      <span className="font-bold">{v.plate}</span>
                      <span className="text-sm text-muted-foreground ml-2">
                        {v.brand} {v.model} • {v.color}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveVehicle(idx)}
                      className="p-1 text-destructive hover:bg-destructive/10 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {showVehicleForm && (
              <div className="p-4 bg-muted/30 rounded-lg border border-border space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Placa *</Label>
                    <Input
                      placeholder="ABC-123"
                      value={newVehicle.plate}
                      onChange={(e) => setNewVehicle({ ...newVehicle, plate: e.target.value.toUpperCase() })}
                      className="uppercase"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Tipo</Label>
                    <Select
                      value={newVehicle.type}
                      onValueChange={(value) => setNewVehicle({ ...newVehicle, type: value })}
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
                  <div className="space-y-1">
                    <Label className="text-xs">Marca *</Label>
                    <Select
                      value={newVehicle.brand}
                      onValueChange={(value) => setNewVehicle({ ...newVehicle, brand: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar..." />
                      </SelectTrigger>
                      <SelectContent>
                        {VEHICLE_BRANDS.map((brand) => (
                          <SelectItem key={brand} value={brand}>
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Modelo</Label>
                    <Input
                      placeholder="Corolla"
                      value={newVehicle.model}
                      onChange={(e) => setNewVehicle({ ...newVehicle, model: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Año</Label>
                    <Input
                      type="number"
                      min="1990"
                      max={new Date().getFullYear() + 1}
                      value={newVehicle.year}
                      onChange={(e) => setNewVehicle({ ...newVehicle, year: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Color</Label>
                    <Input
                      placeholder="Negro"
                      value={newVehicle.color}
                      onChange={(e) => setNewVehicle({ ...newVehicle, color: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => setShowVehicleForm(false)}>
                    Cancelar
                  </Button>
                  <Button type="button" size="sm" onClick={handleAddVehicle}>
                    Agregar Vehículo
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notas</Label>
            <Textarea
              id="notes"
              placeholder="Observaciones sobre el cliente..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={2}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              Guardar Cliente
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
