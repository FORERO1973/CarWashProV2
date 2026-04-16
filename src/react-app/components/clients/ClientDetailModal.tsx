import { Mail, Phone, MapPin, Car, FileText, Plus, Trash2, Edit2, Star } from "lucide-react";
import { Client, CLIENT_SEGMENTS } from "@/react-app/types/client";
import { Button } from "@/react-app/components/ui/button";
import { cn } from "@/react-app/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/react-app/components/ui/dialog";

interface ClientDetailModalProps {
  client: Client | null;
  open: boolean;
  onClose: () => void;
}

export default function ClientDetailModal({ client, open, onClose }: ClientDetailModalProps) {
  if (!client) return null;

  const segment = CLIENT_SEGMENTS.find((s) => s.id === client.segment);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: string | null) => {
    if (!date) return "Nunca";
    return new Date(date).toLocaleDateString("es-CO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Mock service history
  const serviceHistory = [
    { date: "2024-03-10", service: "Lavado Premium", vehicle: "ABC-123", amount: 55000 },
    { date: "2024-03-05", service: "Detailing Completo", vehicle: "DEF-456", amount: 150000 },
    { date: "2024-02-28", service: "Lavado Básico", vehicle: "ABC-123", amount: 35000 },
    { date: "2024-02-15", service: "Lavado Premium", vehicle: "ABC-123", amount: 55000 },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl">
              {client.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </div>
            <div>
              <DialogTitle className="flex items-center gap-2 text-xl">
                {client.name}
                {client.segment === "vip" && <Star className="w-5 h-5 text-warning fill-warning" />}
              </DialogTitle>
              <div className="flex items-center gap-2 mt-1">
                <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", segment?.color)}>
                  {segment?.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  Cliente desde {formatDate(client.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{client.totalVisits}</p>
              <p className="text-xs text-muted-foreground">Visitas Totales</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-primary">{formatPrice(client.totalSpent)}</p>
              <p className="text-xs text-muted-foreground">Total Gastado</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{client.vehicles.length}</p>
              <p className="text-xs text-muted-foreground">Vehículos</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
              Información de Contacto
            </h4>
            <div className="bg-card border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{client.email || "No registrado"}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{client.address || "No registrada"}</span>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span>{client.documentType}: {client.documentNumber || "No registrado"}</span>
              </div>
            </div>
          </div>

          {/* Vehicles */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                Vehículos ({client.vehicles.length})
              </h4>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Agregar
              </Button>
            </div>
            <div className="space-y-2">
              {client.vehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Car className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-bold">{vehicle.plate}</p>
                      <p className="text-sm text-muted-foreground">
                        {vehicle.brand} {vehicle.model} {vehicle.year} • {vehicle.color}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service History */}
          <div>
            <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
              Historial de Servicios
            </h4>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left text-xs font-medium text-muted-foreground p-3">Fecha</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-3">Servicio</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-3">Vehículo</th>
                    <th className="text-right text-xs font-medium text-muted-foreground p-3">Monto</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceHistory.map((service, idx) => (
                    <tr key={idx} className="border-t border-border">
                      <td className="p-3 text-sm">{formatDate(service.date)}</td>
                      <td className="p-3 text-sm">{service.service}</td>
                      <td className="p-3 text-sm font-medium">{service.vehicle}</td>
                      <td className="p-3 text-sm text-right font-medium">{formatPrice(service.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Notes */}
          {client.notes && (
            <div>
              <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                Notas
              </h4>
              <div className="bg-muted/50 rounded-lg p-3 text-sm">
                {client.notes}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1">
              <Edit2 className="w-4 h-4 mr-2" />
              Editar Cliente
            </Button>
            <Button className="flex-1">
              <Car className="w-4 h-4 mr-2" />
              Nuevo Lavado
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
