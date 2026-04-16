import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Employee } from "@/react-app/types/employee";

interface EmployeeContextType {
  employees: Employee[];
  isLoading: boolean;
  addEmployee: (employee: Omit<Employee, "id" | "createdAt" | "servicesCompleted" | "rating">) => Promise<void>;
  updateEmployee: (id: string, data: Partial<Employee>) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;
  getEmployeeById: (id: string) => Employee | undefined;
  getActiveOperators: () => Employee[];
  searchEmployees: (query: string) => Employee[];
}

const EmployeeContext = createContext<EmployeeContextType | null>(null);

export function EmployeeProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employees")
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load employees from backend:", err);
        setIsLoading(false);
      });
  }, []);

  const addEmployee = async (employee: Omit<Employee, "id" | "createdAt" | "servicesCompleted" | "rating">) => {
    try {
      const res = await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employee),
      });
      if (res.ok) {
        const newEmployee = await res.json();
        setEmployees((prev) => [newEmployee, ...prev]);
      }
    } catch (e) {
      console.error("Failed to add employee:", e);
    }
  };

  const updateEmployee = async (id: string, data: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...data } : e))
    );

    try {
      await fetch(`/api/employees/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.error("Failed to update employee:", e);
    }
  };

  const deleteEmployee = async (id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    // TODO: Implement DELETE on backend if needed
  };

  const getEmployeeById = (id: string) => {
    return employees.find((e) => e.id === id);
  };

  const getActiveOperators = () => {
    return employees.filter(
      (e) => e.role === "operario" && e.status === "activo"
    );
  };

  const searchEmployees = (query: string) => {
    const q = query.toLowerCase();
    return employees.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.phone.includes(q) ||
        e.documentNumber.includes(q)
    );
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        isLoading,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        getEmployeeById,
        getActiveOperators,
        searchEmployees,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployees must be used within an EmployeeProvider");
  }
  return context;
}
