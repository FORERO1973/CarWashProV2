import { Phone, Mail, Calendar, Star, Clock, MoreVertical, Wrench } from "lucide-react";
import { Employee, EMPLOYEE_ROLES, EMPLOYEE_STATUS } from "@/react-app/types/employee";
import { cn } from "@/react-app/lib/utils";

interface EmployeeCardProps {
  employee: Employee;
  onSelect: (employee: Employee) => void;
}

export default function EmployeeCard({ employee, onSelect }: EmployeeCardProps) {
  const role = EMPLOYEE_ROLES.find((r) => r.id === employee.role);
  const status = EMPLOYEE_STATUS.find((s) => s.id === employee.status);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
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

  return (
    <div
      onClick={() => onSelect(employee)}
      className="bg-card rounded-xl border border-border p-4 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-14 h-14 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-lg relative",
            getRoleGradient(employee.role)
          )}>
            {getInitials(employee.name)}
            {/* Status indicator */}
            <span className={cn(
              "absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-card",
              employee.status === "activo" ? "bg-success" :
              employee.status === "vacaciones" ? "bg-info" : "bg-muted-foreground"
            )} />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{employee.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", role?.color)}>
                {role?.name}
              </span>
              <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", status?.color)}>
                {status?.name}
              </span>
            </div>
          </div>
        </div>
        <button className="p-1.5 rounded-lg hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Contact */}
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Phone className="w-3.5 h-3.5" />
          <span>{employee.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="w-3.5 h-3.5" />
          <span className="truncate">{employee.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span className="truncate">{employee.schedule}</span>
        </div>
      </div>

      {/* Current Task */}
      {employee.currentTask && employee.status === "activo" && (
        <div className="mb-4 p-2 bg-primary/10 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 text-sm">
            <Wrench className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary font-medium">{employee.currentTask}</span>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between pt-3 border-t border-border text-xs">
        <div className="flex items-center gap-1 text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>{employee.servicesCompleted} servicios</span>
        </div>
        {employee.rating > 0 && (
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-warning fill-warning" />
            <span className="font-medium">{employee.rating.toFixed(1)}</span>
          </div>
        )}
        <div className="text-muted-foreground">
          {formatPrice(employee.salary)}/mes
        </div>
      </div>
    </div>
  );
}
