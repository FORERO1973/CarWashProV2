import { Car, Users, Package, Receipt } from "lucide-react";
import { useNavigate } from "react-router";
import { cn } from "@/react-app/lib/utils";

const actions = [
  { icon: Car, label: "Nuevo Lavado", color: "bg-primary hover:bg-primary/90", primary: true, path: "/lavados" },
  { icon: Users, label: "Nuevo Cliente", color: "bg-card hover:bg-muted border border-border", path: "/clientes" },
  { icon: Package, label: "Inventario", color: "bg-card hover:bg-muted border border-border", path: "/inventario" },
  { icon: Receipt, label: "Nueva Venta", color: "bg-card hover:bg-muted border border-border", path: "/ventas" },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action, idx) => (
        <button
          key={idx}
          onClick={() => navigate(action.path)}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
            action.color,
            action.primary ? "text-primary-foreground shadow-md" : "text-foreground"
          )}
        >
          <action.icon className="w-4 h-4" />
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  );
}
