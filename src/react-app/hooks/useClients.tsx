import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Client, Vehicle } from "@/react-app/types/client";

interface ClientContextType {
  clients: Client[];
  isLoading: boolean;
  addClient: (client: Omit<Client, "id" | "createdAt" | "totalVisits" | "totalSpent" | "lastVisit">) => Promise<void>;
  updateClient: (id: string, data: Partial<Client>) => Promise<void>;
  deleteClient: (id: string) => Promise<void>;
  addVehicle: (clientId: string, vehicle: Omit<Vehicle, "id">) => Promise<void>;
  removeVehicle: (clientId: string, vehicleId: string) => Promise<void>;
  getClientById: (id: string) => Client | undefined;
  searchClients: (query: string) => Client[];
}

const ClientContext = createContext<ClientContextType | null>(null);

export function ClientProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data) => {
        setClients(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load clients from backend:", err);
        setIsLoading(false);
      });
  }, []);

  const addClient = async (client: Omit<Client, "id" | "createdAt" | "totalVisits" | "totalSpent" | "lastVisit">) => {
    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(client),
      });
      if (res.ok) {
        const newClient = await res.json();
        setClients((prev) => [newClient, ...prev]);
      }
    } catch (e) {
      console.error("Failed to add client:", e);
    }
  };

  const updateClient = async (id: string, data: Partial<Client>) => {
    // Optimistic Update
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...data } : c))
    );

    try {
      await fetch(`/api/clients/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.error("Failed to update client:", e);
    }
  };

  const deleteClient = async (id: string) => {
    // Phase 1 fast implementation: optimistic UI update, backend delete missing if not implemented.
    setClients((prev) => prev.filter((c) => c.id !== id));
    // To do: implement backend delete
  };

  const addVehicle = async (clientId: string, vehicle: Omit<Vehicle, "id">) => {
    const newVehicle: Vehicle = {
      ...vehicle,
      id: `v${Date.now()}`,
    };
    
    // Optimistic Update
    setClients((prev) =>
      prev.map((c) =>
        c.id === clientId
          ? { ...c, vehicles: [...c.vehicles, newVehicle] }
          : c
      )
    );

    const client = clients.find(c => c.id === clientId);
    if (!client) return;
    
    try {
      await fetch(`/api/clients/${clientId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicles: [...client.vehicles, newVehicle] }),
      });
    } catch(e) {
       console.error("Failed to add vehicle:", e);
    }
  };

  const removeVehicle = async (clientId: string, vehicleId: string) => {
    // Optimistic Update
    setClients((prev) =>
      prev.map((c) =>
        c.id === clientId
          ? { ...c, vehicles: c.vehicles.filter((v) => v.id !== vehicleId) }
          : c
      )
    );

    const client = clients.find(c => c.id === clientId);
    if (!client) return;

    try {
      await fetch(`/api/clients/${clientId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicles: client.vehicles.filter((v) => v.id !== vehicleId) }),
      });
    } catch(e) {
       console.error("Failed to remove vehicle:", e);
    }
  };

  const getClientById = (id: string) => {
    return clients.find((c) => c.id === id);
  };

  const searchClients = (query: string) => {
    const q = query.toLowerCase();
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.documentNumber.includes(q) ||
        c.vehicles.some((v) => v.plate.toLowerCase().includes(q))
    );
  };

  return (
    <ClientContext.Provider
      value={{
        clients,
        isLoading,
        addClient,
        updateClient,
        deleteClient,
        addVehicle,
        removeVehicle,
        getClientById,
        searchClients,
      }}
    >
      {children}
    </ClientContext.Provider>
  );
}

export function useClients() {
  const context = useContext(ClientContext);
  if (!context) {
    throw new Error("useClients must be used within a ClientProvider");
  }
  return context;
}
