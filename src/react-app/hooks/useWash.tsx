import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from "react";
import { WashService } from "@/react-app/types/wash";

interface WashContextType {
  services: WashService[];
  isLoading: boolean;
  addService: (service: Omit<WashService, "id" | "createdAt">) => Promise<void>;
  updateStatus: (id: string, newStatus: WashService["status"], operatorId?: string, operatorName?: string) => Promise<void>;
  getServicesByStatus: (status: WashService["status"]) => WashService[];
  fetchWashes: () => Promise<void>;
}

const WashContext = createContext<WashContextType | null>(null);

export function WashProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<WashService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchWashes = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/washes");
      const data = await res.json();
      setServices(data);
    } catch (err) {
      console.error("Failed to load washes from backend:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWashes();
  }, [fetchWashes]);

  const addService = async (service: Omit<WashService, "id" | "createdAt">) => {
    try {
      const res = await fetch("/api/washes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(service),
      });
      if (res.ok) {
        const newService = await res.json();
        setServices((prev) => [newService, ...prev]);
      }
    } catch (e) {
      console.error("Failed to add wash:", e);
    }
  };

  const updateStatus = async (id: string, newStatus: WashService["status"], operatorId?: string, operatorName?: string) => {
    // Optimistic Update
    setServices((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        return {
          ...s,
          status: newStatus,
          operatorId: newStatus === "inProgress" ? (operatorId || s.operatorId) : s.operatorId,
          operatorName: newStatus === "inProgress" ? (operatorName || s.operatorName) : s.operatorName,
          startTime: newStatus === "inProgress" && !s.startTime ? new Date().toISOString() : s.startTime,
          endTime: newStatus === "completed" ? new Date().toISOString() : s.endTime,
        };
      })
    );

    // Backend Request
    try {
      await fetch(`/api/washes/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, operatorId, operatorName }),
      });
    } catch (e) {
      console.error("Failed to update status:", e);
    }
  };

  const getServicesByStatus = (status: WashService["status"]) => {
    return services.filter((s) => s.status === status);
  };

  return (
    <WashContext.Provider value={{ services, isLoading, addService, updateStatus, getServicesByStatus, fetchWashes }}>
      {children}
    </WashContext.Provider>
  );
}

export function useWash() {
  const context = useContext(WashContext);
  if (!context) {
    throw new Error("useWash must be used within a WashProvider");
  }
  return context;
}
