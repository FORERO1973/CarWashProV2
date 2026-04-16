import { Clock, User, Car } from "lucide-react";
import { useNavigate } from "react-router";
import { useWash } from "@/react-app/hooks/useWash";

export default function TodaySchedule() {
  const navigate = useNavigate();
  const { services } = useWash();

  // Get today's services (waiting and in progress)
  const today = new Date().toDateString();
  const todayServices = services.filter((s) => {
    const serviceDate = new Date(s.createdAt).toDateString();
    return serviceDate === today && (s.status === "waiting" || s.status === "inProgress");
  });

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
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

  const getStatusBadge = (status: string) => {
    if (status === "waiting") {
      return <span className="text-[10px] px-1.5 py-0.5 bg-warning/20 text-warning rounded">En espera</span>;
    }
    return <span className="text-[10px] px-1.5 py-0.5 bg-primary/20 text-primary rounded">En proceso</span>;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          En Cola Hoy
        </h3>
        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
          {todayServices.length} pendientes
        </span>
      </div>

      <div className="space-y-3">
        {todayServices.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Car className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="text-sm">No hay vehículos en cola</p>
            <button
              onClick={() => navigate("/lavados")}
              className="text-xs text-primary hover:underline mt-2"
            >
              Registrar nuevo lavado →
            </button>
          </div>
        ) : (
          todayServices.slice(0, 5).map((service) => (
            <div
              key={service.id}
              onClick={() => navigate("/lavados")}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="flex flex-col items-center justify-center w-14 h-14 bg-primary/10 rounded-lg">
                <Clock className="w-4 h-4 text-primary mb-0.5" />
                <span className="text-xs font-bold text-primary">{formatTime(service.createdAt)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <User className="w-3 h-3 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground truncate">{service.clientName}</span>
                </div>
                <p className="text-xs text-muted-foreground">{getWashTypeName(service.washType)}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-mono font-bold text-foreground">🚗 {service.plate}</span>
                  {getStatusBadge(service.status)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
