import { Car, Users, DollarSign, Clock } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import MetricCard from "@/react-app/components/dashboard/MetricCard";
import WashStatusBoard from "@/react-app/components/dashboard/WashStatusBoard";
import QuickActions from "@/react-app/components/dashboard/QuickActions";
import RecentActivity from "@/react-app/components/dashboard/RecentActivity";
import TodaySchedule from "@/react-app/components/dashboard/TodaySchedule";
import { useWash } from "@/react-app/hooks/useWash";
import { useSales } from "@/react-app/hooks/useSales";
import { useClients } from "@/react-app/hooks/useClients";

export default function Dashboard() {
  const { services, getServicesByStatus } = useWash();
  const { sales } = useSales();
  const { clients } = useClients();

  // Calculate real metrics
  const today = new Date().toDateString();
  
  const todayWashes = services.filter(
    (s) => new Date(s.createdAt).toDateString() === today
  );
  
  const completedToday = todayWashes.filter(
    (s) => s.status === "completed" || s.status === "delivered"
  );

  const todaySales = sales.filter(
    (s) => new Date(s.createdAt).toDateString() === today
  );

  const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);

  const waitingCount = getServicesByStatus("waiting").length;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const metrics = [
    {
      title: "Lavados Hoy",
      value: todayWashes.length.toString(),
      change: `${completedToday.length} completados`,
      trend: "up" as const,
      icon: Car,
      iconColor: "bg-primary",
    },
    {
      title: "Ingresos del Día",
      value: formatPrice(todayRevenue),
      change: `${todaySales.length} ventas`,
      trend: todayRevenue > 0 ? "up" as const : "neutral" as const,
      icon: DollarSign,
      iconColor: "bg-success",
    },
    {
      title: "Total Clientes",
      value: clients.length.toString(),
      change: "Registrados",
      trend: "neutral" as const,
      icon: Users,
      iconColor: "bg-accent",
    },
    {
      title: "En Espera",
      value: waitingCount.toString(),
      change: waitingCount > 0 ? "En cola" : "Sin espera",
      trend: waitingCount > 3 ? "down" as const : "neutral" as const,
      icon: Clock,
      iconColor: "bg-warning",
    },
  ];

  const todayFormatted = new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <AppLayout title="Dashboard" subtitle={todayFormatted.charAt(0).toUpperCase() + todayFormatted.slice(1)}>
      {/* Quick Actions */}
      <div className="mb-6">
        <QuickActions />
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric, idx) => (
          <MetricCard key={idx} {...metric} />
        ))}
      </div>

      {/* Wash Status Board */}
      <div className="mb-6">
        <WashStatusBoard />
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        <TodaySchedule />
      </div>
    </AppLayout>
  );
}
