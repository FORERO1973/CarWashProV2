import { useState } from "react";
import { Plus, Search, Users, Star, UserCheck } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import EmployeeCard from "@/react-app/components/employees/EmployeeCard";
import NewEmployeeModal from "@/react-app/components/employees/NewEmployeeModal";
import EmployeeDetailModal from "@/react-app/components/employees/EmployeeDetailModal";
import { EmployeeProvider, useEmployees } from "@/react-app/hooks/useEmployees";
import { Employee, EMPLOYEE_ROLES } from "@/react-app/types/employee";

function EmployeesPageContent() {
  const { employees, searchEmployees } = useEmployees();
  const [newEmployeeOpen, setNewEmployeeOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string | null>(null);

  const filteredEmployees = searchQuery
    ? searchEmployees(searchQuery)
    : roleFilter
    ? employees.filter((e) => e.role === roleFilter)
    : employees;

  const stats = {
    total: employees.length,
    active: employees.filter((e) => e.status === "activo").length,
    avgRating: employees.filter((e) => e.rating > 0).reduce((sum, e) => sum + e.rating, 0) / 
               employees.filter((e) => e.rating > 0).length || 0,
    totalServices: employees.reduce((sum, e) => sum + e.servicesCompleted, 0),
  };

  return (
    <AppLayout title="Empleados" subtitle="Gestión del equipo de trabajo">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Total</span>
            <p className="text-lg font-bold text-foreground flex items-center gap-1">
              <Users className="w-4 h-4 text-muted-foreground" />
              {stats.total}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Activos</span>
            <p className="text-lg font-bold text-success flex items-center gap-1">
              <UserCheck className="w-4 h-4" />
              {stats.active}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Calificación Prom.</span>
            <p className="text-lg font-bold text-warning flex items-center gap-1">
              <Star className="w-4 h-4 fill-warning" />
              {stats.avgRating.toFixed(1)}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Servicios Totales</span>
            <p className="text-lg font-bold text-primary">{stats.totalServices.toLocaleString()}</p>
          </div>
        </div>

        <Button onClick={() => setNewEmployeeOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Empleado
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, teléfono o cédula..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={roleFilter === null ? "secondary" : "outline"}
            size="sm"
            onClick={() => setRoleFilter(null)}
          >
            Todos
          </Button>
          {EMPLOYEE_ROLES.map((role) => (
            <Button
              key={role.id}
              variant={roleFilter === role.id ? "secondary" : "outline"}
              size="sm"
              onClick={() => setRoleFilter(role.id)}
            >
              {role.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Employee Grid */}
      {filteredEmployees.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onSelect={setSelectedEmployee}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-1">No hay empleados</h3>
          <p className="text-muted-foreground text-sm mb-4">
            {searchQuery
              ? "No se encontraron empleados con esa búsqueda"
              : "Agrega tu primer empleado para comenzar"}
          </p>
          {!searchQuery && (
            <Button onClick={() => setNewEmployeeOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar Empleado
            </Button>
          )}
        </div>
      )}

      {/* Modals */}
      <NewEmployeeModal open={newEmployeeOpen} onClose={() => setNewEmployeeOpen(false)} />
      <EmployeeDetailModal
        employee={selectedEmployee}
        open={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </AppLayout>
  );
}

export default function EmployeesPage() {
  return (
    <EmployeeProvider>
      <EmployeesPageContent />
    </EmployeeProvider>
  );
}
