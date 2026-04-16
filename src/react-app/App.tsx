import { BrowserRouter as Router, Routes, Route } from "react-router";
import Dashboard from "@/react-app/pages/Dashboard";
import WashPage from "@/react-app/pages/WashPage";
import ClientsPage from "@/react-app/pages/ClientsPage";
import EmployeesPage from "@/react-app/pages/EmployeesPage";
import InventoryPage from "@/react-app/pages/InventoryPage";
import SalesPage from "@/react-app/pages/SalesPage";
import ConfigPage from "@/react-app/pages/ConfigPage";
import { WashProvider } from "@/react-app/hooks/useWash";
import { SalesProvider } from "@/react-app/hooks/useSales";
import { ClientProvider } from "@/react-app/hooks/useClients";
import { InventoryProvider } from "@/react-app/hooks/useInventory";
import { EmployeeProvider } from "@/react-app/hooks/useEmployees";
import { ConfigProvider } from "@/react-app/hooks/useConfig";

export default function App() {
  return (
    <ConfigProvider>
      <EmployeeProvider>
        <WashProvider>
          <SalesProvider>
            <ClientProvider>
              <InventoryProvider>
                <Router>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/lavados" element={<WashPage />} />
                    <Route path="/clientes" element={<ClientsPage />} />
                    <Route path="/empleados" element={<EmployeesPage />} />
                    <Route path="/inventario" element={<InventoryPage />} />
                    <Route path="/ventas" element={<SalesPage />} />
                    <Route path="/configuracion" element={<ConfigPage />} />
                  </Routes>
                </Router>
              </InventoryProvider>
            </ClientProvider>
          </SalesProvider>
        </WashProvider>
      </EmployeeProvider>
    </ConfigProvider>
  );
}
