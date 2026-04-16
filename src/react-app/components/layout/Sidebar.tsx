import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Car,
  Users,
  UserCog,
  Package,
  Receipt,
  Settings,
  Droplets,
  Moon,
  Sun,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/react-app/lib/utils";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  isDark: boolean;
  onThemeToggle: () => void;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Car, label: "Lavados", path: "/lavados", badge: "5" },
  { icon: Users, label: "Clientes", path: "/clientes" },
  { icon: UserCog, label: "Empleados", path: "/empleados" },
  { icon: Package, label: "Inventario", path: "/inventario" },
  { icon: Receipt, label: "Ventas", path: "/ventas" },
  { icon: Settings, label: "Configuración", path: "/configuracion" },
];

export default function Sidebar({ isCollapsed, onToggle, isDark, onThemeToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 flex flex-col",
        isCollapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
            <Droplets className="w-6 h-6 text-white" />
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-lg tracking-tight text-sidebar-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                AquaWash
              </h1>
              <p className="text-[10px] text-sidebar-foreground/60 uppercase tracking-widest">Pro</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-md"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )
            }
          >
            <item.icon className={cn("w-5 h-5 flex-shrink-0", isCollapsed && "mx-auto")} />
            {!isCollapsed && (
              <>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-accent text-accent-foreground">
                    {item.badge}
                  </span>
                )}
              </>
            )}
            {isCollapsed && item.badge && (
              <span className="absolute -top-1 -right-1 w-5 h-5 text-[10px] font-bold rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-sidebar-border space-y-1">
        <button
          onClick={onThemeToggle}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all w-full"
        >
          {isDark ? (
            <Sun className={cn("w-5 h-5", isCollapsed && "mx-auto")} />
          ) : (
            <Moon className={cn("w-5 h-5", isCollapsed && "mx-auto")} />
          )}
          {!isCollapsed && <span>{isDark ? "Modo Claro" : "Modo Oscuro"}</span>}
        </button>
        
        <button
          onClick={onToggle}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all w-full"
        >
          <ChevronLeft className={cn("w-5 h-5 transition-transform", isCollapsed && "mx-auto rotate-180")} />
          {!isCollapsed && <span>Colapsar</span>}
        </button>

        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive/80 hover:bg-destructive/10 hover:text-destructive transition-all w-full">
          <LogOut className={cn("w-5 h-5", isCollapsed && "mx-auto")} />
          {!isCollapsed && <span>Cerrar Sesión</span>}
        </button>
      </div>
    </aside>
  );
}
