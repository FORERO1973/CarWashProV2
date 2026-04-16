import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AppConfig, BusinessInfo, TaxConfig, OperatingHours, ReceiptConfig, WashPricing, SystemConfig } from "@/react-app/types/config";
import { defaultConfig } from "@/react-app/data/configData";

interface ConfigContextType {
  config: AppConfig;
  isLoading: boolean;
  updateBusiness: (business: Partial<BusinessInfo>) => void;
  updateTax: (tax: Partial<TaxConfig>) => void;
  updateOperatingHours: (hours: OperatingHours[]) => void;
  updateReceipt: (receipt: Partial<ReceiptConfig>) => void;
  updateWashPricing: (pricing: WashPricing[]) => void;
  addWashService: (service: Omit<WashPricing, "id">) => void;
  deleteWashService: (id: string) => void;
  updateSystem: (system: Partial<SystemConfig>) => void;
  resetToDefaults: () => void;
  saveConfig: () => Promise<void>;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export function ConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<AppConfig>(defaultConfig);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/config")
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch config:", err);
        setIsLoading(false);
      });
  }, []);

  const saveConfig = async () => {
    try {
      await fetch("/api/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
    } catch (e) {
      console.error("Failed to save config:", e);
    }
  };

  const updateBusiness = (business: Partial<BusinessInfo>) => {
    setConfig((prev) => ({
      ...prev,
      business: { ...prev.business, ...business },
    }));
  };

  const updateTax = (tax: Partial<TaxConfig>) => {
    setConfig((prev) => ({
      ...prev,
      tax: { ...prev.tax, ...tax },
    }));
  };

  const updateOperatingHours = (hours: OperatingHours[]) => {
    setConfig((prev) => ({
      ...prev,
      operatingHours: hours,
    }));
  };

  const updateReceipt = (receipt: Partial<ReceiptConfig>) => {
    setConfig((prev) => ({
      ...prev,
      receipt: { ...prev.receipt, ...receipt },
    }));
  };

  const updateWashPricing = (pricing: WashPricing[]) => {
    setConfig((prev) => ({
      ...prev,
      washPricing: pricing,
    }));
  };

  const addWashService = (service: Omit<WashPricing, "id">) => {
    const newService: WashPricing = {
      ...service,
      id: `ws${Date.now()}`,
    };
    setConfig((prev) => ({
      ...prev,
      washPricing: [...prev.washPricing, newService],
    }));
  };

  const deleteWashService = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      washPricing: prev.washPricing.filter((s) => s.id !== id),
    }));
  };

  const updateSystem = (system: Partial<SystemConfig>) => {
    setConfig((prev) => ({
      ...prev,
      system: { ...prev.system, ...system },
    }));
  };

  const resetToDefaults = () => {
    setConfig(defaultConfig);
  };

  return (
    <ConfigContext.Provider
      value={{
        config,
        isLoading,
        updateBusiness,
        updateTax,
        updateOperatingHours,
        updateReceipt,
        updateWashPricing,
        addWashService,
        deleteWashService,
        updateSystem,
        resetToDefaults,
        saveConfig,
      }}
    >
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfig() {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
}
