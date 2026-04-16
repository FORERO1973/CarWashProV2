import { Clock, Droplets, CheckCircle2, Car, Plus } from "lucide-react";
import { cn } from "@/react-app/lib/utils";
import { WashService, WASH_COLUMNS } from "@/react-app/types/wash";
import { useWash } from "@/react-app/hooks/useWash";
import { useEmployees } from "@/react-app/hooks/useEmployees";
import WashCard from "./WashCard";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/react-app/components/ui/dialog";

const columnIcons = {
  waiting: Clock,
  inProgress: Droplets,
  completed: CheckCircle2,
  delivered: Car,
};

interface KanbanBoardProps {
  onNewWash: () => void;
  searchQuery?: string;
}

export default function KanbanBoard({ onNewWash, searchQuery = "" }: KanbanBoardProps) {
  const { getServicesByStatus, updateStatus } = useWash();
  const { employees } = useEmployees();
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [assignDialog, setAssignDialog] = useState<{ open: boolean; serviceId: string | null }>({
    open: false,
    serviceId: null,
  });

  // Get active operators (operarios and supervisors that are active)
  const activeOperators = employees.filter(
    (e) => (e.role === "operario" || e.role === "supervisor") && e.status === "activo"
  );

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, columnId: WashService["status"]) => {
    e.preventDefault();
    setDragOverColumn(null);
    const washId = e.dataTransfer.getData("washId");
    
    if (columnId === "inProgress") {
      // Need to assign an operator
      setAssignDialog({ open: true, serviceId: washId });
    } else {
      updateStatus(washId, columnId);
    }
  };

  const handleAssignOperator = (operatorId: string, operatorName: string) => {
    if (assignDialog.serviceId) {
      updateStatus(assignDialog.serviceId, "inProgress", operatorId, operatorName);
    }
    setAssignDialog({ open: false, serviceId: null });
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
        {WASH_COLUMNS.map((column) => {
          const Icon = columnIcons[column.id];
          const rawServices = getServicesByStatus(column.id);
          const services = rawServices.filter(s =>
            s.plate.toLowerCase().includes(searchQuery.toLowerCase()) || 
            (s.clientName && s.clientName.toLowerCase().includes(searchQuery.toLowerCase()))
          );
          const isFirst = column.id === "waiting";

          return (
            <div
              key={column.id}
              className={cn(
                "rounded-xl border-2 p-4 transition-all min-h-[500px] flex flex-col",
                column.borderColor,
                dragOverColumn === column.id && "ring-2 ring-primary ring-offset-2 ring-offset-background"
              )}
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={cn("p-2 rounded-lg", column.bgColor)}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{column.title}</h3>
                    <p className="text-[10px] text-muted-foreground">{services.length} vehículos</p>
                  </div>
                </div>
                
                {isFirst && (
                  <button
                    onClick={onNewWash}
                    className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Cards */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {services.map((service) => (
                  <WashCard key={service.id} service={service} />
                ))}
                
                {services.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-32 text-muted-foreground border-2 border-dashed border-border rounded-lg">
                    <Icon className="w-8 h-8 mb-2 opacity-50" />
                    <p className="text-xs">Sin vehículos</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Operator Assignment Dialog */}
      <Dialog open={assignDialog.open} onOpenChange={(open) => setAssignDialog({ open, serviceId: null })}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Asignar Operario</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2 py-4">
            {activeOperators.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No hay operarios disponibles
              </p>
            ) : (
              activeOperators.map((operator) => (
                <button
                  key={operator.id}
                  onClick={() => handleAssignOperator(operator.id, operator.name)}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {operator.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium block">{operator.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {operator.role === "supervisor" ? "Supervisor" : "Operario"} • ⭐ {operator.rating}
                    </span>
                  </div>
                </button>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
