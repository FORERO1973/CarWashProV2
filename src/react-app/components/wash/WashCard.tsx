import { Clock, User, Car, MoreVertical, Play, CheckCircle, Truck } from "lucide-react";
import { WashService } from "@/react-app/types/wash";
import { cn } from "@/react-app/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/react-app/components/ui/dropdown-menu";
import { useWash } from "@/react-app/hooks/useWash";
import { useEmployees } from "@/react-app/hooks/useEmployees";
import { useConfig } from "@/react-app/hooks/useConfig";

interface WashCardProps {
  service: WashService;
  onSelect?: (service: WashService) => void;
}

export default function WashCard({ service, onSelect }: WashCardProps) {
  const { updateStatus } = useWash();
  const { employees } = useEmployees();
  const { config } = useConfig();
  const washType = config.washPricing.find((t) => t.id === service.washType);

  // Get active operators
  const activeOperators = employees.filter(
    (e) => (e.role === "operario" || e.role === "supervisor") && e.status === "activo"
  );
  
  const getTimeDisplay = () => {
    if (service.status === "waiting") {
      const waitingMins = Math.floor((Date.now() - new Date(service.createdAt).getTime()) / 60000);
      return `${waitingMins} min esperando`;
    }
    if (service.status === "inProgress" && service.startTime) {
      const elapsedMins = Math.floor((Date.now() - new Date(service.startTime).getTime()) / 60000);
      return `${elapsedMins}/${service.estimatedTime} min`;
    }
    if (service.status === "completed" || service.status === "delivered") {
      return "Listo";
    }
    return "";
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div
      className={cn(
        "bg-card rounded-lg p-3 border border-border hover:border-primary/50 transition-all cursor-pointer group",
        "hover:shadow-md"
      )}
      onClick={() => onSelect?.(service)}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("washId", service.id);
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-base text-foreground tracking-wide">
            {service.plate}
          </span>
          <span className={cn(
            "px-2 py-0.5 rounded text-[10px] font-semibold uppercase",
            service.washType === "detailing" && "bg-purple-500/20 text-purple-400",
            service.washType === "premium" && "bg-primary/20 text-primary",
            service.washType === "basico" && "bg-muted text-muted-foreground",
            service.washType === "express" && "bg-warning/20 text-warning",
          )}>
            {washType?.name}
          </span>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button 
              className="p-1 rounded hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {service.status === "waiting" && (
              <>
                <DropdownMenuItem className="text-xs font-medium text-muted-foreground">
                  Asignar operario:
                </DropdownMenuItem>
                {activeOperators.map((op) => (
                  <DropdownMenuItem 
                    key={op.id}
                    onClick={() => updateStatus(service.id, "inProgress", op.id, op.name)}
                  >
                    <Play className="w-3 h-3 mr-2" />
                    {op.name}
                  </DropdownMenuItem>
                ))}
              </>
            )}
            {service.status === "inProgress" && (
              <DropdownMenuItem onClick={() => updateStatus(service.id, "completed")}>
                <CheckCircle className="w-3 h-3 mr-2" />
                Marcar como finalizado
              </DropdownMenuItem>
            )}
            {service.status === "completed" && (
              <DropdownMenuItem onClick={() => updateStatus(service.id, "delivered")}>
                <Truck className="w-3 h-3 mr-2" />
                Marcar como entregado
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem>Ver detalles</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Vehicle Info */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <Car className="w-3 h-3" />
        <span>{service.vehicleType}</span>
        <span>•</span>
        <span>{service.vehicleColor}</span>
      </div>

      {/* Client */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
        <User className="w-3 h-3" />
        <span className="truncate">{service.clientName}</span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{getTimeDisplay()}</span>
        </div>
        
        {service.operatorName && (
          <span className="text-[10px] bg-accent/20 text-accent px-1.5 py-0.5 rounded">
            🧑‍🔧 {service.operatorName.split(" ")[0]}
          </span>
        )}
        
        <span className="text-xs font-semibold text-foreground">
          {formatPrice(service.price)}
        </span>
      </div>

      {/* Notes indicator */}
      {service.notes && (
        <div className="mt-2 text-[10px] text-muted-foreground bg-muted/50 px-2 py-1 rounded truncate">
          📝 {service.notes}
        </div>
      )}
    </div>
  );
}
