import { Clock, Droplets, CheckCircle2, Car } from "lucide-react";
import { useNavigate } from "react-router";
import { cn } from "@/react-app/lib/utils";
import { useWash } from "@/react-app/hooks/useWash";
import { WASH_COLUMNS } from "@/react-app/types/wash";

const columnIcons = {
  waiting: Clock,
  inProgress: Droplets,
  completed: CheckCircle2,
  delivered: Car,
};

export default function WashStatusBoard() {
  const navigate = useNavigate();
  const { services, getServicesByStatus } = useWash();

  const getTimeDisplay = (service: typeof services[0]) => {
    if (service.status === "waiting") {
      const waitTime = Math.floor((Date.now() - new Date(service.createdAt).getTime()) / 60000);
      return `${waitTime} min`;
    }
    if (service.status === "inProgress" && service.startTime) {
      const elapsed = Math.floor((Date.now() - new Date(service.startTime).getTime()) / 60000);
      return `${elapsed} min`;
    }
    if (service.status === "completed" || service.status === "delivered") {
      return "Listo";
    }
    return "-";
  };

  const getWashTypeName = (type: string) => {
    const names: Record<string, string> = {
      express: "Express",
      basico: "Básico",
      premium: "Premium",
      detailing: "Detailing",
    };
    return names[type] || type;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Tablero de Lavados
          </h3>
          <p className="text-sm text-muted-foreground">Estado en tiempo real</p>
        </div>
        <button 
          onClick={() => navigate("/lavados")}
          className="text-sm text-primary hover:underline font-medium"
        >
          Ver todos →
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {WASH_COLUMNS.map((col) => {
          const Icon = columnIcons[col.id];
          const columnServices = getServicesByStatus(col.id).slice(0, 3);
          
          return (
            <div key={col.id} className={cn("rounded-lg border-2 p-3", col.borderColor, "bg-muted/20")}>
              <div className="flex items-center gap-2 mb-3">
                <div className={cn("p-1.5 rounded-lg", col.bgColor)}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-sm">{col.title}</span>
                <span className="ml-auto text-xs bg-muted px-2 py-0.5 rounded-full">
                  {getServicesByStatus(col.id).length}
                </span>
              </div>

              <div className="space-y-2">
                {columnServices.length === 0 ? (
                  <div className="text-xs text-muted-foreground text-center py-4 bg-card/50 rounded-lg border border-dashed border-border">
                    Sin vehículos
                  </div>
                ) : (
                  columnServices.map((service) => (
                    <div
                      key={service.id}
                      className="bg-card rounded-lg p-3 border border-border hover:border-primary/50 transition-colors cursor-pointer"
                      onClick={() => navigate("/lavados")}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-sm text-foreground">{service.plate}</span>
                        <span className="text-xs text-muted-foreground">{getTimeDisplay(service)}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <p className="truncate">{service.clientName}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="px-1.5 py-0.5 bg-primary/10 text-primary rounded text-[10px] font-medium">
                            {getWashTypeName(service.washType)}
                          </span>
                          {service.operatorName && (
                            <span className="text-[10px]">🧑‍🔧 {service.operatorName}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
