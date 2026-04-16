import { Car, Mail, Phone, Calendar, DollarSign, MoreVertical, Star } from "lucide-react";
import { Client, CLIENT_SEGMENTS } from "@/react-app/types/client";
import { cn } from "@/react-app/lib/utils";

interface ClientCardProps {
  client: Client;
  onSelect: (client: Client) => void;
}

export default function ClientCard({ client, onSelect }: ClientCardProps) {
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
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      onClick={() => onSelect(client)}
      className="bg-card rounded-xl border border-border p-4 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
            {client.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
          </div>
          <div>
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              {client.name}
              {client.segment === "vip" && <Star className="w-4 h-4 text-warning fill-warning" />}
            </h3>
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", segment?.color)}>
              {segment?.name}
            </span>
          </div>
        </div>
        <button className="p-1.5 rounded-lg hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Contact Info */}
      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="w-3.5 h-3.5" />
          <span>{client.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="w-3.5 h-3.5" />
          <span className="truncate">{client.email}</span>
        </div>
      </div>

      {/* Vehicles */}
      <div className="flex items-center gap-2 mb-3">
        <Car className="w-3.5 h-3.5 text-muted-foreground" />
        <div className="flex flex-wrap gap-1">
          {client.vehicles.slice(0, 3).map((v) => (
            <span
              key={v.id}
              className="text-xs bg-muted px-2 py-0.5 rounded font-medium"
            >
              {v.plate}
            </span>
          ))}
          {client.vehicles.length > 3 && (
            <span className="text-xs text-muted-foreground">
              +{client.vehicles.length - 3} más
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between pt-3 border-t border-border text-xs">
        <div className="flex items-center gap-1 text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>{client.totalVisits} visitas</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <DollarSign className="w-3 h-3" />
          <span>{formatPrice(client.totalSpent)}</span>
        </div>
        <div className="text-muted-foreground">
          Última: {formatDate(client.lastVisit)}
        </div>
      </div>
    </div>
  );
}
