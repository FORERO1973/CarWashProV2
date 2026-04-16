import { Car, CreditCard, UserPlus, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";
import { cn } from "@/react-app/lib/utils";
import { useWash } from "@/react-app/hooks/useWash";
import { useSales } from "@/react-app/hooks/useSales";
import { useClients } from "@/react-app/hooks/useClients";
import { useInventory } from "@/react-app/hooks/useInventory";

interface Activity {
  icon: typeof Car;
  iconBg: string;
  title: string;
  description: string;
  time: string;
  path: string;
}

export default function RecentActivity() {
  const navigate = useNavigate();
  const { services } = useWash();
  const { sales } = useSales();
  const { clients } = useClients();
  const { products } = useInventory();

  const formatTimeAgo = (isoString: string) => {
    const diff = Date.now() - new Date(isoString).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Ahora";
    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours}h`;
    return `Hace ${days}d`;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Build activities from real data
  const activities: Activity[] = [];

  // Recent completed washes
  const recentWashes = services
    .filter((s) => s.status === "completed" || s.status === "delivered")
    .slice(0, 2);

  recentWashes.forEach((wash) => {
    activities.push({
      icon: Car,
      iconBg: "bg-primary/10 text-primary",
      title: "Lavado completado",
      description: `Vehículo ${wash.plate} - ${wash.washType.charAt(0).toUpperCase() + wash.washType.slice(1)}`,
      time: formatTimeAgo(wash.endTime || wash.createdAt),
      path: "/lavados",
    });
  });

  // Recent sales
  const recentSales = sales.slice(0, 2);
  recentSales.forEach((sale) => {
    activities.push({
      icon: CreditCard,
      iconBg: "bg-success/10 text-success",
      title: "Pago recibido",
      description: `${formatPrice(sale.total)} - ${sale.paymentMethod.charAt(0).toUpperCase() + sale.paymentMethod.slice(1)}`,
      time: formatTimeAgo(sale.createdAt),
      path: "/ventas",
    });
  });

  // Recent clients
  const recentClients = clients.slice(0, 1);
  recentClients.forEach((client) => {
    activities.push({
      icon: UserPlus,
      iconBg: "bg-accent/10 text-accent",
      title: "Cliente registrado",
      description: `${client.name} - ${client.vehicles.length} vehículo(s)`,
      time: formatTimeAgo(client.createdAt),
      path: "/clientes",
    });
  });

  // Low stock alerts
  const lowStockProducts = products.filter((p) => p.stock <= p.minStock);
  if (lowStockProducts.length > 0) {
    const product = lowStockProducts[0];
    activities.push({
      icon: AlertTriangle,
      iconBg: "bg-warning/10 text-warning",
      title: "Stock bajo",
      description: `${product.name} - ${product.stock} unidades`,
      time: "Alerta",
      path: "/inventario",
    });
  }

  // Sort by most recent (use order added which approximates recency)
  const displayActivities = activities.slice(0, 5);

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Actividad Reciente
        </h3>
      </div>

      <div className="space-y-4">
        {displayActivities.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p className="text-sm">Sin actividad reciente</p>
          </div>
        ) : (
          displayActivities.map((activity, idx) => (
            <div 
              key={idx} 
              onClick={() => navigate(activity.path)}
              className="flex items-start gap-3 cursor-pointer hover:bg-muted/30 p-2 -m-2 rounded-lg transition-colors"
            >
              <div className={cn("p-2 rounded-lg flex-shrink-0", activity.iconBg)}>
                <activity.icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{activity.title}</p>
                <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
