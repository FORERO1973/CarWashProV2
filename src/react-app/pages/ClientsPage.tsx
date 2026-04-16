import { useState } from "react";
import { Plus, Search, Users, Star } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import ClientCard from "@/react-app/components/clients/ClientCard";
import NewClientModal from "@/react-app/components/clients/NewClientModal";
import ClientDetailModal from "@/react-app/components/clients/ClientDetailModal";
import { ClientProvider, useClients } from "@/react-app/hooks/useClients";
import { Client, CLIENT_SEGMENTS } from "@/react-app/types/client";

function ClientsPageContent() {
  const { clients, searchClients } = useClients();
  const [newClientOpen, setNewClientOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [segmentFilter, setSegmentFilter] = useState<string | null>(null);

  const filteredClients = searchQuery
    ? searchClients(searchQuery)
    : segmentFilter
    ? clients.filter((c) => c.segment === segmentFilter)
    : clients;

  const stats = {
    total: clients.length,
    vip: clients.filter((c) => c.segment === "vip").length,
    vehicles: clients.reduce((sum, c) => sum + c.vehicles.length, 0),
    totalRevenue: clients.reduce((sum, c) => sum + c.totalSpent, 0),
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      notation: "compact",
    }).format(price);
  };

  return (
    <AppLayout title="Clientes" subtitle="Gestión de clientes y vehículos">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Total Clientes</span>
            <p className="text-lg font-bold text-foreground">{stats.total}</p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Clientes VIP</span>
            <p className="text-lg font-bold text-warning flex items-center gap-1">
              <Star className="w-4 h-4 fill-warning" />
              {stats.vip}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Vehículos</span>
            <p className="text-lg font-bold text-primary">{stats.vehicles}</p>
          </div>
          <div className="bg-card border border-border rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground">Ingresos Totales</span>
            <p className="text-lg font-bold text-success">{formatPrice(stats.totalRevenue)}</p>
          </div>
        </div>

        <Button onClick={() => setNewClientOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Cliente
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, teléfono, email o placa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={segmentFilter === null ? "secondary" : "outline"}
            size="sm"
            onClick={() => setSegmentFilter(null)}
          >
            Todos
          </Button>
          {CLIENT_SEGMENTS.map((seg) => (
            <Button
              key={seg.id}
              variant={segmentFilter === seg.id ? "secondary" : "outline"}
              size="sm"
              onClick={() => setSegmentFilter(seg.id)}
            >
              {seg.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Client Grid */}
      {filteredClients.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              onSelect={setSelectedClient}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-1">No hay clientes</h3>
          <p className="text-muted-foreground text-sm mb-4">
            {searchQuery
              ? "No se encontraron clientes con esa búsqueda"
              : "Agrega tu primer cliente para comenzar"}
          </p>
          {!searchQuery && (
            <Button onClick={() => setNewClientOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar Cliente
            </Button>
          )}
        </div>
      )}

      {/* Modals */}
      <NewClientModal open={newClientOpen} onClose={() => setNewClientOpen(false)} />
      <ClientDetailModal
        client={selectedClient}
        open={!!selectedClient}
        onClose={() => setSelectedClient(null)}
      />
    </AppLayout>
  );
}

export default function ClientsPage() {
  return (
    <ClientProvider>
      <ClientsPageContent />
    </ClientProvider>
  );
}
