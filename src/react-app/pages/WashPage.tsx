import { useState } from "react";
import { Plus, Filter, RefreshCw } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import { Button } from "@/react-app/components/ui/button";
import KanbanBoard from "@/react-app/components/wash/KanbanBoard";
import NewWashModal from "@/react-app/components/wash/NewWashModal";
import { useWash } from "@/react-app/hooks/useWash";
import { cn } from "@/react-app/lib/utils";

export default function WashPage() {
  const [newWashOpen, setNewWashOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { services, isLoading, fetchWashes } = useWash();

  const stats = {
    waiting: services.filter((s) => s.status === "waiting").length,
    inProgress: services.filter((s) => s.status === "inProgress").length,
    completed: services.filter((s) => s.status === "completed").length,
    todayRevenue: services
      .filter((s) => s.status === "delivered")
      .reduce((sum, s) => sum + s.price, 0),
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AppLayout title="Proceso de Lavado" subtitle="Gestión en tiempo real">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">En Espera</span>
            <p className="text-lg font-bold text-warning">{stats.waiting}</p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">En Proceso</span>
            <p className="text-lg font-bold text-primary">{stats.inProgress}</p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Listos</span>
            <p className="text-lg font-bold text-success">{stats.completed}</p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Entregados Hoy</span>
            <p className="text-lg font-bold text-foreground">{formatPrice(stats.todayRevenue)}</p>
          </div>
        </div>

        <div className="flex gap-2 relative">
          {filterOpen && (
             <div className="absolute top-full mt-2 right-0 md:right-auto z-10 w-64 p-3 bg-card border border-border shadow-lg rounded-xl animate-in fade-in zoom-in-95 duration-200">
                <input
                  type="text"
                  placeholder="Buscar por placa o cliente..."
                  className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
             </div>
          )}
          <Button 
            variant={searchQuery ? "default" : "outline"}
            size="sm" 
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filtrar {searchQuery && "(1)"}
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => fetchWashes()}
            disabled={isLoading}
          >
            <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
            Actualizar
          </Button>
          <Button onClick={() => setNewWashOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Lavado
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      <KanbanBoard onNewWash={() => setNewWashOpen(true)} searchQuery={searchQuery} />

      {/* New Wash Modal */}
      <NewWashModal open={newWashOpen} onClose={() => setNewWashOpen(false)} />
    </AppLayout>
  );
}
