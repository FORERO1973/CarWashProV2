import { Mail, Phone, Calendar, Star, Clock, DollarSign, FileText, Edit2, Trash2, Award } from "lucide-react";
import { Employee, EMPLOYEE_ROLES, EMPLOYEE_STATUS } from "@/react-app/types/employee";
import { Button } from "@/react-app/components/ui/button";
import { cn } from "@/react-app/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/react-app/components/ui/dialog";

interface EmployeeDetailModalProps {
  employee: Employee | null;
  open: boolean;
  onClose: () => void;
}

export default function EmployeeDetailModal({ employee, open, onClose }: EmployeeDetailModalProps) {
  if (!employee) return null;

  const role = EMPLOYEE_ROLES.find((r) => r.id === employee.role);
  const status = EMPLOYEE_STATUS.find((s) => s.id === employee.status);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("es-CO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).slice(0, 2).join("");
  };

  const getRoleGradient = (roleId: string) => {
    switch (roleId) {
      case "admin":
        return "from-accent to-purple-600";
      case "supervisor":
        return "from-warning to-orange-600";
      default:
        return "from-primary to-cyan-600";
    }
  };

  // Mock recent services
  const recentServices = [
    { date: "2024-04-15", vehicle: "ABC-123", service: "Detailing Completo", duration: "45 min" },
    { date: "2024-04-15", vehicle: "DEF-456", service: "Lavado Premium", duration: "25 min" },
    { date: "2024-04-14", vehicle: "GHI-789", service: "Lavado Básico", duration: "15 min" },
    { date: "2024-04-14", vehicle: "JKL-012", service: "Lavado Premium", duration: "30 min" },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-16 h-16 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-xl relative",
              getRoleGradient(employee.role)
            )}>
              {getInitials(employee.name)}
              <span className={cn(
                "absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full border-2 border-background",
                employee.status === "activo" ? "bg-success" :
                employee.status === "vacaciones" ? "bg-info" : "bg-muted-foreground"
              )} />
            </div>
            <div>
              <DialogTitle className="text-xl">{employee.name}</DialogTitle>
              <div className="flex items-center gap-2 mt-1">
                <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", role?.color)}>
                  {role?.name}
                </span>
                <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", status?.color)}>
                  {status?.name}
                </span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{employee.servicesCompleted}</p>
              <p className="text-xs text-muted-foreground">Servicios</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center gap-1">
                <Star className="w-5 h-5 text-warning fill-warning" />
                <span className="text-2xl font-bold">{employee.rating > 0 ? employee.rating.toFixed(1) : "N/A"}</span>
              </div>
              <p className="text-xs text-muted-foreground">Calificación</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-primary">{formatPrice(employee.salary)}</p>
              <p className="text-xs text-muted-foreground">Salario</p>
            </div>
            <div className="bg-muted/50 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-foreground">
                {Math.floor((Date.now() - new Date(employee.hireDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))}
              </p>
              <p className="text-xs text-muted-foreground">Años</p>
            </div>
          </div>

          {/* Contact & Job Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                Contacto
              </h4>
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{employee.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{employee.email || "No registrado"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span>CC: {employee.documentNumber}</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                Información Laboral
              </h4>
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{employee.schedule}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Desde {formatDate(employee.hireDate)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <span>{formatPrice(employee.salary)}/mes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Services */}
          {employee.role !== "admin" && (
            <div>
              <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                Servicios Recientes
              </h4>
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left text-xs font-medium text-muted-foreground p-3">Fecha</th>
                      <th className="text-left text-xs font-medium text-muted-foreground p-3">Vehículo</th>
                      <th className="text-left text-xs font-medium text-muted-foreground p-3">Servicio</th>
                      <th className="text-right text-xs font-medium text-muted-foreground p-3">Duración</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentServices.map((service, idx) => (
                      <tr key={idx} className="border-t border-border">
                        <td className="p-3 text-sm">{formatDate(service.date)}</td>
                        <td className="p-3 text-sm font-medium">{service.vehicle}</td>
                        <td className="p-3 text-sm">{service.service}</td>
                        <td className="p-3 text-sm text-right">{service.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Notes */}
          {employee.notes && (
            <div>
              <h4 className="font-medium mb-2 text-sm text-muted-foreground uppercase tracking-wide">
                Notas
              </h4>
              <div className="bg-muted/50 rounded-lg p-3 text-sm">
                {employee.notes}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" className="flex-1">
              <Edit2 className="w-4 h-4 mr-2" />
              Editar
            </Button>
            <Button variant="outline" className="text-destructive hover:bg-destructive/10">
              <Trash2 className="w-4 h-4 mr-2" />
              Eliminar
            </Button>
            <Button className="flex-1">
              <Award className="w-4 h-4 mr-2" />
              Ver Rendimiento
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
