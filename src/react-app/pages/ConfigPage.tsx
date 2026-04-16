import { useState } from "react";
import { Save, RotateCcw, Building2, Receipt, Clock, Car, Calculator, Settings, Plus, Trash2 } from "lucide-react";
import AppLayout from "@/react-app/components/layout/AppLayout";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";
import { Textarea } from "@/react-app/components/ui/textarea";
import { Switch } from "@/react-app/components/ui/switch";
import { useConfig } from "@/react-app/hooks/useConfig";
import { CONFIG_SECTIONS } from "@/react-app/types/config";
import { cn } from "@/react-app/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/react-app/components/ui/dialog";

function ConfigPageContent() {
  const { config, updateBusiness, updateTax, updateOperatingHours, updateReceipt, updateWashPricing, addWashService, deleteWashService, updateSystem, resetToDefaults, saveConfig } = useConfig();
  const [activeSection, setActiveSection] = useState("business");
  const [saved, setSaved] = useState(false);
  const [newServiceOpen, setNewServiceOpen] = useState(false);
  const [newService, setNewService] = useState({ name: "", price: 25000, time: 30 });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSave = async () => {
    await saveConfig();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sectionIcons: Record<string, React.ReactNode> = {
    business: <Building2 className="w-4 h-4" />,
    tax: <Calculator className="w-4 h-4" />,
    hours: <Clock className="w-4 h-4" />,
    services: <Car className="w-4 h-4" />,
    receipt: <Receipt className="w-4 h-4" />,
    system: <Settings className="w-4 h-4" />,
  };

  return (
    <AppLayout title="Configuración" subtitle="Parámetros y ajustes del sistema">
      <div className="flex gap-6 h-[calc(100vh-10rem)]">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-card border border-border rounded-xl p-2 space-y-1">
            {CONFIG_SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left",
                  activeSection === section.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {sectionIcons[section.id]}
                <span>{section.name}</span>
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-4 space-y-2">
            <Button className="w-full" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {saved ? "¡Guardado!" : "Guardar Cambios"}
            </Button>
            <Button variant="outline" className="w-full" onClick={resetToDefaults}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Restaurar
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 bg-card border border-border rounded-xl p-6 overflow-y-auto">
          {/* Business Section */}
          {activeSection === "business" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-1">Datos del Negocio</h3>
                <p className="text-sm text-muted-foreground">Información de tu empresa que aparecerá en recibos y documentos</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                  <Label>Nombre del Negocio</Label>
                  <Input
                    value={config.business.name}
                    onChange={(e) => updateBusiness({ name: e.target.value })}
                    placeholder="Nombre de tu autolavado"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Eslogan</Label>
                  <Input
                    value={config.business.slogan}
                    onChange={(e) => updateBusiness({ slogan: e.target.value })}
                    placeholder="Tu frase promocional"
                  />
                </div>
                <div className="space-y-2">
                  <Label>NIT</Label>
                  <Input
                    value={config.business.nit}
                    onChange={(e) => updateBusiness({ nit: e.target.value })}
                    placeholder="900.123.456-7"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Teléfono</Label>
                  <Input
                    value={config.business.phone}
                    onChange={(e) => updateBusiness({ phone: e.target.value })}
                    placeholder="(601) 555-0100"
                  />
                </div>
                <div className="space-y-2">
                  <Label>WhatsApp</Label>
                  <Input
                    value={config.business.whatsapp}
                    onChange={(e) => updateBusiness({ whatsapp: e.target.value })}
                    placeholder="+57 311 555 0100"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={config.business.email}
                    onChange={(e) => updateBusiness({ email: e.target.value })}
                    placeholder="contacto@ejemplo.com"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Dirección</Label>
                  <Input
                    value={config.business.address}
                    onChange={(e) => updateBusiness({ address: e.target.value })}
                    placeholder="Dirección completa"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Ciudad</Label>
                  <Input
                    value={config.business.city}
                    onChange={(e) => updateBusiness({ city: e.target.value })}
                    placeholder="Bogotá, Colombia"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Sitio Web</Label>
                  <Input
                    value={config.business.website}
                    onChange={(e) => updateBusiness({ website: e.target.value })}
                    placeholder="www.tuautolavado.com"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tax Section */}
          {activeSection === "tax" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-1">Configuración de Impuestos</h3>
                <p className="text-sm text-muted-foreground">Configura el IVA y otros impuestos aplicables</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Habilitar IVA</p>
                    <p className="text-sm text-muted-foreground">Aplicar impuesto al valor agregado</p>
                  </div>
                  <Switch
                    checked={config.tax.ivaEnabled}
                    onCheckedChange={(checked) => updateTax({ ivaEnabled: checked })}
                  />
                </div>

                {config.tax.ivaEnabled && (
                  <>
                    <div className="space-y-2">
                      <Label>Porcentaje de IVA</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={config.tax.ivaRate}
                          onChange={(e) => updateTax({ ivaRate: parseInt(e.target.value) || 0 })}
                          className="w-24"
                        />
                        <span className="text-muted-foreground">%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                      <div>
                        <p className="font-medium">IVA incluido en precios</p>
                        <p className="text-sm text-muted-foreground">Los precios mostrados ya incluyen IVA</p>
                      </div>
                      <Switch
                        checked={config.tax.includeIvaInPrices}
                        onCheckedChange={(checked) => updateTax({ includeIvaInPrices: checked })}
                      />
                    </div>
                  </>
                )}

                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-sm">
                    <strong>Nota:</strong> En Colombia, el IVA estándar es del 19%. Consulta con tu contador para verificar las obligaciones tributarias de tu negocio.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Operating Hours Section */}
          {activeSection === "hours" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-1">Horarios de Operación</h3>
                <p className="text-sm text-muted-foreground">Define los días y horas de atención al público</p>
              </div>

              <div className="space-y-3">
                {config.operatingHours.map((day, idx) => (
                  <div
                    key={day.dayOfWeek}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-lg border transition-colors",
                      day.isOpen
                        ? "bg-card border-border"
                        : "bg-muted/30 border-border/50"
                    )}
                  >
                    <Switch
                      checked={day.isOpen}
                      onCheckedChange={(checked) => {
                        const newHours = [...config.operatingHours];
                        newHours[idx] = { ...day, isOpen: checked };
                        updateOperatingHours(newHours);
                      }}
                    />
                    <span className={cn("w-24 font-medium", !day.isOpen && "text-muted-foreground")}>
                      {day.dayName}
                    </span>
                    {day.isOpen ? (
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={day.openTime}
                          onChange={(e) => {
                            const newHours = [...config.operatingHours];
                            newHours[idx] = { ...day, openTime: e.target.value };
                            updateOperatingHours(newHours);
                          }}
                          className="w-32"
                        />
                        <span className="text-muted-foreground">a</span>
                        <Input
                          type="time"
                          value={day.closeTime}
                          onChange={(e) => {
                            const newHours = [...config.operatingHours];
                            newHours[idx] = { ...day, closeTime: e.target.value };
                            updateOperatingHours(newHours);
                          }}
                          className="w-32"
                        />
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">Cerrado</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Services/Pricing Section */}
          {activeSection === "services" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Servicios y Precios</h3>
                  <p className="text-sm text-muted-foreground">Configura los tipos de lavado y sus tarifas</p>
                </div>
                <Button onClick={() => setNewServiceOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Servicio
                </Button>
              </div>

              <div className="space-y-3">
                {config.washPricing.map((service, idx) => (
                  <div
                    key={service.id}
                    className={cn(
                      "p-4 rounded-lg border transition-colors",
                      service.isActive
                        ? "bg-card border-border"
                        : "bg-muted/30 border-border/50"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <Switch
                        checked={service.isActive}
                        onCheckedChange={(checked) => {
                          const newPricing = [...config.washPricing];
                          newPricing[idx] = { ...service, isActive: checked };
                          updateWashPricing(newPricing);
                        }}
                      />
                      <div className="flex-1">
                        <Input
                          value={service.name}
                          onChange={(e) => {
                            const newPricing = [...config.washPricing];
                            newPricing[idx] = { ...service, name: e.target.value };
                            updateWashPricing(newPricing);
                          }}
                          className="font-semibold"
                          disabled={!service.isActive}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground">Precio</Label>
                        <Input
                          type="number"
                          min="0"
                          step="1000"
                          value={service.price}
                          onChange={(e) => {
                            const newPricing = [...config.washPricing];
                            newPricing[idx] = { ...service, price: parseInt(e.target.value) || 0 };
                            updateWashPricing(newPricing);
                          }}
                          className="w-28"
                          disabled={!service.isActive}
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground">Tiempo</Label>
                        <Input
                          type="number"
                          min="5"
                          step="5"
                          value={service.time}
                          onChange={(e) => {
                            const newPricing = [...config.washPricing];
                            newPricing[idx] = { ...service, time: parseInt(e.target.value) || 15 };
                            updateWashPricing(newPricing);
                          }}
                          className="w-20"
                          disabled={!service.isActive}
                        />
                        <span className="text-xs text-muted-foreground">min</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => setDeleteConfirm(service.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    {service.isActive && (
                      <p className="mt-2 text-sm text-muted-foreground ml-12">
                        {formatPrice(service.price)} · {service.time} minutos
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {config.washPricing.length === 0 && (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed border-border rounded-lg">
                  <Car className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay servicios configurados</p>
                  <p className="text-sm">Agrega tu primer servicio de lavado</p>
                </div>
              )}
            </div>
          )}

          {/* Receipt Section */}
          {activeSection === "receipt" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-1">Configuración de Recibos</h3>
                <p className="text-sm text-muted-foreground">Personaliza la información que aparece en los recibos</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Mostrar Logo</p>
                    <p className="text-sm text-muted-foreground">Incluir el logo en los recibos</p>
                  </div>
                  <Switch
                    checked={config.receipt.showLogo}
                    onCheckedChange={(checked) => updateReceipt({ showLogo: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Mostrar NIT</p>
                    <p className="text-sm text-muted-foreground">Incluir el número de identificación tributaria</p>
                  </div>
                  <Switch
                    checked={config.receipt.showNit}
                    onCheckedChange={(checked) => updateReceipt({ showNit: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Mostrar Dirección</p>
                    <p className="text-sm text-muted-foreground">Incluir la dirección del negocio</p>
                  </div>
                  <Switch
                    checked={config.receipt.showAddress}
                    onCheckedChange={(checked) => updateReceipt({ showAddress: checked })}
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Mostrar Teléfono</p>
                    <p className="text-sm text-muted-foreground">Incluir el número de contacto</p>
                  </div>
                  <Switch
                    checked={config.receipt.showPhone}
                    onCheckedChange={(checked) => updateReceipt({ showPhone: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Consecutivo Inicial</Label>
                  <Input
                    type="number"
                    min="1"
                    value={config.receipt.consecutiveNumber}
                    onChange={(e) => updateReceipt({ consecutiveNumber: parseInt(e.target.value) || 1 })}
                    className="w-32"
                  />
                  <p className="text-xs text-muted-foreground">Número desde el cual iniciar la numeración de recibos</p>
                </div>

                <div className="space-y-2">
                  <Label>Mensaje de Pie de Página</Label>
                  <Textarea
                    value={config.receipt.footerMessage}
                    onChange={(e) => updateReceipt({ footerMessage: e.target.value })}
                    placeholder="Mensaje que aparecerá al final del recibo"
                    rows={2}
                  />
                </div>
              </div>
            </div>
          )}

          {/* System Section */}
          {activeSection === "system" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-1">Preferencias del Sistema</h3>
                <p className="text-sm text-muted-foreground">Configuración general de la aplicación</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Moneda</Label>
                    <Input value={config.system.currency} disabled />
                    <p className="text-xs text-muted-foreground">Peso Colombiano (COP)</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Símbolo</Label>
                    <Input value={config.system.currencySymbol} disabled />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Tema de la Aplicación</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["light", "dark", "system"] as const).map((theme) => (
                      <button
                        key={theme}
                        onClick={() => updateSystem({ theme })}
                        className={cn(
                          "p-3 rounded-lg border-2 text-center transition-all",
                          config.system.theme === theme
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <span className="text-2xl mb-1 block">
                          {theme === "light" ? "☀️" : theme === "dark" ? "🌙" : "💻"}
                        </span>
                        <span className="text-sm font-medium capitalize">
                          {theme === "light" ? "Claro" : theme === "dark" ? "Oscuro" : "Sistema"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Formato de Hora</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["12h", "24h"] as const).map((format) => (
                      <button
                        key={format}
                        onClick={() => updateSystem({ timeFormat: format })}
                        className={cn(
                          "p-3 rounded-lg border-2 text-center transition-all",
                          config.system.timeFormat === format
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <span className="font-medium">{format === "12h" ? "12 Horas" : "24 Horas"}</span>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format === "12h" ? "Ej: 2:30 PM" : "Ej: 14:30"}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
                  <p className="text-sm">
                    <strong>⚠️ Importante:</strong> Algunas configuraciones como la moneda están fijas para garantizar la compatibilidad con el sistema de facturación colombiano.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Service Modal */}
      <Dialog open={newServiceOpen} onOpenChange={setNewServiceOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Agregar Nuevo Servicio</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Nombre del Servicio</Label>
              <Input
                value={newService.name}
                onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                placeholder="Ej: Lavado Completo"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Precio (COP)</Label>
                <Input
                  type="number"
                  min="0"
                  step="1000"
                  value={newService.price}
                  onChange={(e) => setNewService({ ...newService, price: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label>Tiempo (minutos)</Label>
                <Input
                  type="number"
                  min="5"
                  step="5"
                  value={newService.time}
                  onChange={(e) => setNewService({ ...newService, time: parseInt(e.target.value) || 15 })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewServiceOpen(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                if (newService.name.trim()) {
                  addWashService({ ...newService, isActive: true });
                  setNewService({ name: "", price: 25000, time: 30 });
                  setNewServiceOpen(false);
                }
              }}
              disabled={!newService.name.trim()}
            >
              Agregar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>¿Eliminar Servicio?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground py-4">
            Esta acción no se puede deshacer. El servicio será eliminado permanentemente de la lista.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (deleteConfirm) {
                  deleteWashService(deleteConfirm);
                  setDeleteConfirm(null);
                }
              }}
            >
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}

export default function ConfigPage() {
  return <ConfigPageContent />;
}
