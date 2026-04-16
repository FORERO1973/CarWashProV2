import { Hono } from "hono";
import { mockWashServices } from "../react-app/data/mockWashData";
import { mockClients } from "../react-app/data/mockClients";
import { mockEmployees } from "../react-app/data/mockEmployees";
import { mockProducts } from "../react-app/data/mockProducts";
import { mockSales } from "../react-app/data/mockSales";
import { defaultConfig } from "../react-app/data/configData";
import type { WashService } from "../react-app/types/wash";
import type { Client } from "../react-app/types/client";
import type { Employee } from "../react-app/types/employee";
import type { Product } from "../react-app/types/inventory";
import type { Sale } from "../react-app/types/sales";

type Env = {
  DB: any; 
};

const app = new Hono<{ Bindings: Env }>();

/* ================================
   WASHES ENDPOINTS
   ================================ */

app.get("/api/washes", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM washes ORDER BY createdAt DESC").all();
    
    if (!results || results.length === 0) {
      console.log("Seeding washes DB with mock data");
      const stmt = c.env.DB.prepare(
        "INSERT INTO washes (id, plate, vehicleType, vehicleColor, clientName, clientPhone, washType, status, operatorId, operatorName, notes, estimatedTime, startTime, endTime, createdAt, price) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)"
      );
      
      const batch = mockWashServices.map((w: WashService) => 
        stmt.bind(
          w.id, w.plate, w.vehicleType, w.vehicleColor, w.clientName, w.clientPhone, 
          w.washType, w.status, w.operatorId ?? null, w.operatorName ?? null, 
          w.notes ?? "", w.estimatedTime ?? 30, w.startTime ?? null, w.endTime ?? null, 
          w.createdAt ?? new Date().toISOString(), w.price ?? 0
        )
      );
      
      await c.env.DB.batch(batch);
      return c.json(mockWashServices);
    }

    return c.json(results);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "Ocurrió un error al cargar los lavados" }, 500);
  }
});

app.post("/api/washes", async (c) => {
  const body = await c.req.json();
  const newId = `w${Date.now()}`;
  const createdAt = new Date().toISOString();
  
  try {
    await c.env.DB.prepare(
      "INSERT INTO washes (id, plate, vehicleType, vehicleColor, clientName, clientPhone, washType, status, operatorId, operatorName, notes, estimatedTime, startTime, endTime, createdAt, price) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)"
    ).bind(
      newId, body.plate, body.vehicleType, body.vehicleColor, body.clientName, body.clientPhone,
      body.washType, "waiting", null, null, body.notes ?? "", body.estimatedTime, null, null, createdAt, body.price
    ).run();

    const newService = { 
      ...body, 
      id: newId, 
      createdAt, 
      status: "waiting", 
      startTime: null, 
      endTime: null, 
      operatorId: null, 
      operatorName: null 
    };
    return c.json(newService, 201);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo crear el lavado" }, 500);
  }
});

app.patch("/api/washes/:id/status", async (c) => {
  const id = c.req.param("id");
  const { status, operatorId, operatorName } = await c.req.json();
  const now = new Date().toISOString();

  try {
    const wash = await c.env.DB.prepare("SELECT * FROM washes WHERE id = ?").bind(id).first();
    if (!wash) {
      return c.json({ error: "Wash service not found" }, 404);
    }
    
    let startTime = wash.startTime;
    let endTime = wash.endTime;

    if (status === "inProgress" && !startTime) startTime = now;
    if (status === "completed" && !endTime) endTime = now;

    await c.env.DB.prepare(
      "UPDATE washes SET status = ?1, operatorId = ?2, operatorName = ?3, startTime = ?4, endTime = ?5 WHERE id = ?6"
    ).bind(
      status, 
      operatorId || wash.operatorId, 
      operatorName || wash.operatorName, 
      startTime, 
      endTime, 
      id
    ).run();

    const updated = await c.env.DB.prepare("SELECT * FROM washes WHERE id = ?").bind(id).first();
    return c.json(updated);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo actualizar el lavado" }, 500);
  }
});

/* ================================
   CLIENTS ENDPOINTS
   ================================ */

app.get("/api/clients", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM clients ORDER BY createdAt DESC").all();
    
    if (!results || results.length === 0) {
      console.log("Seeding clients DB with mock data");
      const stmt = c.env.DB.prepare(
        "INSERT INTO clients (id, name, email, phone, documentType, documentNumber, address, segment, vehicles, totalVisits, totalSpent, lastVisit, createdAt, notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)"
      );
      
      const batch = mockClients.map((cl: Client) => 
        stmt.bind(
          cl.id, cl.name, cl.email ?? "", cl.phone ?? "", cl.documentType, cl.documentNumber, 
          cl.address ?? "", cl.segment ?? "regular", JSON.stringify(cl.vehicles || []), cl.totalVisits ?? 0, 
          cl.totalSpent ?? 0, cl.lastVisit ?? null, cl.createdAt ?? new Date().toISOString(), cl.notes ?? ""
        )
      );
      
      await c.env.DB.batch(batch);
      return c.json(mockClients);
    }

    // Parse JSON strings back to arrays for frontend
    const parsedResults = results.map((r: any) => ({
      ...r,
      vehicles: JSON.parse(r.vehicles)
    }));

    return c.json(parsedResults);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "Ocurrió un error al cargar los clientes" }, 500);
  }
});

app.post("/api/clients", async (c) => {
  const body = await c.req.json();
  const newId = `c${Date.now()}`;
  const createdAt = new Date().toISOString();
  
  try {
    const vehiclesStr = JSON.stringify(body.vehicles || []);
    
    await c.env.DB.prepare(
      "INSERT INTO clients (id, name, email, phone, documentType, documentNumber, address, segment, vehicles, totalVisits, totalSpent, lastVisit, createdAt, notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)"
    ).bind(
      newId, body.name, body.email ?? "", body.phone, body.documentType, body.documentNumber,
      body.address ?? "", body.segment ?? "regular", vehiclesStr, body.totalVisits ?? 0, 
      body.totalSpent ?? 0, body.lastVisit ?? null, createdAt, body.notes ?? ""
    ).run();

    const newClient = { 
      ...body, 
      id: newId, 
      createdAt, 
      totalVisits: body.totalVisits ?? 0, 
      totalSpent: body.totalSpent ?? 0, 
      lastVisit: body.lastVisit ?? null,
      vehicles: body.vehicles || []
    };
    return c.json(newClient, 201);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo crear el cliente" }, 500);
  }
});

// Partial update for clients (adding a vehicle, updating info)
app.patch("/api/clients/:id", async (c) => {
  const id = c.req.param("id");
  const data = await c.req.json();
  
  try {
    const clientRecord = await c.env.DB.prepare("SELECT * FROM clients WHERE id = ?").bind(id).first();
    if (!clientRecord) return c.json({ error: "Client not found" }, 404);

    const updatedData = { ...clientRecord, ...data, vehicles: JSON.stringify(data.vehicles || JSON.parse(clientRecord.vehicles)) };

    await c.env.DB.prepare(
      "UPDATE clients SET name = ?1, email = ?2, phone = ?3, address = ?4, segment = ?5, vehicles = ?6, notes = ?7 WHERE id = ?8"
    ).bind(
      updatedData.name, updatedData.email, updatedData.phone, updatedData.address, 
      updatedData.segment, updatedData.vehicles, updatedData.notes, id
    ).run();

    return c.json({ ...updatedData, vehicles: JSON.parse(updatedData.vehicles) });
  } catch (error) {
    return c.json({ error: "No se pudo actualizar el cliente" }, 500);
  }
});

/* ================================
   EMPLOYEES ENDPOINTS
   ================================ */

app.get("/api/employees", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM employees ORDER BY name ASC").all();

    if (!results || results.length === 0) {
      console.log("Seeding employees DB with mock data");
      const stmt = c.env.DB.prepare(
        "INSERT INTO employees (id, name, email, phone, documentNumber, role, status, hireDate, schedule, salary, photoUrl, servicesCompleted, rating, currentTask, createdAt, notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)"
      );

      const batch = mockEmployees.map((e: Employee) =>
        stmt.bind(
          e.id, e.name, e.email ?? "", e.phone ?? "", e.documentNumber ?? "", e.role, e.status,
          e.hireDate ?? "", e.schedule ?? "", e.salary ?? 0, e.photoUrl ?? null,
          e.servicesCompleted ?? 0, e.rating ?? 0, e.currentTask ?? null, e.createdAt ?? new Date().toISOString(), e.notes ?? ""
        )
      );

      await c.env.DB.batch(batch);
      return c.json(mockEmployees);
    }
    return c.json(results);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "Ocurrió un error al cargar los empleados" }, 500);
  }
});

app.post("/api/employees", async (c) => {
  const body = await c.req.json();
  const newId = `e${Date.now()}`;
  const createdAt = new Date().toISOString();

  try {
    await c.env.DB.prepare(
      "INSERT INTO employees (id, name, email, phone, documentNumber, role, status, hireDate, schedule, salary, photoUrl, servicesCompleted, rating, currentTask, createdAt, notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)"
    ).bind(
      newId, body.name, body.email ?? "", body.phone ?? "", body.documentNumber ?? "", body.role, body.status ?? "activo",
      body.hireDate ?? "", body.schedule ?? "", body.salary ?? 0, body.photoUrl ?? null,
      0, 0, null, createdAt, body.notes ?? ""
    ).run();

    const newEmployee = {
      ...body,
      id: newId,
      createdAt,
      servicesCompleted: 0,
      rating: 0
    };
    return c.json(newEmployee, 201);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo crear el empleado" }, 500);
  }
});

app.patch("/api/employees/:id", async (c) => {
  const id = c.req.param("id");
  const data = await c.req.json();

  try {
    const record = await c.env.DB.prepare("SELECT * FROM employees WHERE id = ?").bind(id).first();
    if (!record) return c.json({ error: "Employee not found" }, 404);

    const updatedData = { ...record, ...data };

    await c.env.DB.prepare(
      "UPDATE employees SET name = ?1, email = ?2, phone = ?3, documentNumber = ?4, role = ?5, status = ?6, hireDate = ?7, schedule = ?8, salary = ?9, photoUrl = ?10, servicesCompleted = ?11, rating = ?12, currentTask = ?13, notes = ?14 WHERE id = ?15"
    ).bind(
      updatedData.name, updatedData.email, updatedData.phone, updatedData.documentNumber, updatedData.role, updatedData.status,
      updatedData.hireDate, updatedData.schedule, updatedData.salary, updatedData.photoUrl, updatedData.servicesCompleted,
      updatedData.rating, updatedData.currentTask, updatedData.notes, id
    ).run();

    return c.json(updatedData);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo actualizar el empleado" }, 500);
  }
});

/* ================================
   INVENTORY ENDPOINTS
   ================================ */

app.get("/api/products", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM products ORDER BY name ASC").all();

    if (!results || results.length === 0) {
      console.log("Seeding products DB with mock data");
      const stmt = c.env.DB.prepare(
        "INSERT INTO products (id, name, description, category, sku, barcode, unit, purchasePrice, salePrice, stock, minStock, maxStock, imageUrl, supplier, isActive, createdAt, updatedAt) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17)"
      );

      const batch = mockProducts.map((p: Product) =>
        stmt.bind(
          p.id, p.name, p.description ?? "", p.category, p.sku, p.barcode ?? null, p.unit, p.purchasePrice ?? 0, p.salePrice ?? 0,
          p.stock ?? 0, p.minStock ?? 0, p.maxStock ?? 0, p.imageUrl ?? null, p.supplier ?? null,
          p.isActive ? 1 : 0, p.createdAt ?? new Date().toISOString(), p.updatedAt ?? new Date().toISOString()
        )
      );

      await c.env.DB.batch(batch);
      
      const parsedMock = mockProducts.map((p: Product) => ({
         ...p,
         isActive: p.isActive ? 1 : 0
      }));
      return c.json(parsedMock);
    }
    
    // Convert isActive 1/0 back to boolean for UI
    const out = results.map((r: any) => ({ ...r, isActive: r.isActive === 1 }));
    return c.json(out);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "Ocurrió un error al cargar productos" }, 500);
  }
});

app.post("/api/products", async (c) => {
  const body = await c.req.json();
  const newId = `p${Date.now()}`;
  const now = new Date().toISOString();

  try {
    await c.env.DB.prepare(
      "INSERT INTO products (id, name, description, category, sku, barcode, unit, purchasePrice, salePrice, stock, minStock, maxStock, imageUrl, supplier, isActive, createdAt, updatedAt) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17)"
    ).bind(
      newId, body.name, body.description ?? "", body.category, body.sku, body.barcode ?? null, body.unit, body.purchasePrice ?? 0, body.salePrice ?? 0,
      body.stock ?? 0, body.minStock ?? 0, body.maxStock ?? 0, body.imageUrl ?? null, body.supplier ?? null,
      (body.isActive !== false) ? 1 : 0, now, now
    ).run();

    const newProduct = { ...body, id: newId, createdAt: now, updatedAt: now };
    return c.json(newProduct, 201);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo crear producto" }, 500);
  }
});

app.patch("/api/products/:id", async (c) => {
  const id = c.req.param("id");
  const data = await c.req.json();
  const now = new Date().toISOString();

  try {
    const record = await c.env.DB.prepare("SELECT * FROM products WHERE id = ?").bind(id).first();
    if (!record) return c.json({ error: "Product not found" }, 404);

    const updatedData = { ...record, ...data };
    const activeFlag = updatedData.isActive === true || updatedData.isActive === 1 ? 1 : 0;

    await c.env.DB.prepare(
      "UPDATE products SET name = ?1, description = ?2, category = ?3, sku = ?4, barcode = ?5, unit = ?6, purchasePrice = ?7, salePrice = ?8, stock = ?9, minStock = ?10, maxStock = ?11, imageUrl = ?12, supplier = ?13, isActive = ?14, updatedAt = ?15 WHERE id = ?16"
    ).bind(
      updatedData.name, updatedData.description, updatedData.category, updatedData.sku, updatedData.barcode, updatedData.unit, updatedData.purchasePrice, updatedData.salePrice, updatedData.stock, updatedData.minStock, updatedData.maxStock, updatedData.imageUrl, updatedData.supplier, activeFlag, now, id
    ).run();

    return c.json({ ...updatedData, isActive: activeFlag === 1, updatedAt: now });
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo actualizar producto" }, 500);
  }
});

app.get("/api/movements", async (c) => {
   try {
     const { results } = await c.env.DB.prepare("SELECT * FROM stock_movements ORDER BY createdAt DESC").all();
     return c.json(results || []);
   } catch(error) {
      return c.json({ error: "Error load movements" }, 500);
   }
});

app.post("/api/movements", async (c) => {
   const body = await c.req.json();
   try {
      await c.env.DB.prepare(
         "INSERT INTO stock_movements (id, productId, type, quantity, previousStock, newStock, reason, reference, createdAt, createdBy) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)"
      ).bind(
         body.id, body.productId, body.type, body.quantity, body.previousStock, body.newStock, body.reason, body.reference ?? null, body.createdAt, body.createdBy
      ).run();
      return c.json(body, 201);
   } catch(error) {
       console.error("DB Error:", error);
       return c.json({ error: "No se pudo registrar movimiento" }, 500);
   }
});

/* ================================
   SALES ENDPOINTS
   ================================ */

app.get("/api/sales", async (c) => {
  try {
    const { results } = await c.env.DB.prepare("SELECT * FROM sales ORDER BY createdAt DESC").all();
    if (!results || results.length === 0) {
      console.log("Seeding sales DB with mock data");
      const stmt = c.env.DB.prepare(
        "INSERT INTO sales (id, items, subtotal, tax, total, clientName, clientId, vehiclePlate, paymentMethod, cashReceived, change, status, createdAt, createdBy, notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)"
      );

      const batch = mockSales.map((s: Sale) =>
        stmt.bind(
          s.id, JSON.stringify(s.items), s.subtotal, s.tax, s.total, 
          s.clientName ?? null, s.clientId ?? null, s.vehiclePlate ?? null, 
          s.paymentMethod, s.cashReceived ?? null, s.change ?? null, 
          s.status, s.createdAt, s.createdBy, s.notes ?? null
        )
      );

      await c.env.DB.batch(batch);
      return c.json(mockSales);
    }
    const parsedResults = results.map((r: any) => ({
       ...r,
       items: JSON.parse(r.items)
    }));
    return c.json(parsedResults);
  } catch (error) {
     console.error("DB Error:", error);
     return c.json({ error: "Ocurrió un error al cargar ventas" }, 500);
  }
});

app.post("/api/sales", async (c) => {
   const body = await c.req.json();
   const newId = body.id || `sale${Date.now()}`;
   try {
      await c.env.DB.prepare(
         "INSERT INTO sales (id, items, subtotal, tax, total, clientName, clientId, vehiclePlate, paymentMethod, cashReceived, change, status, createdAt, createdBy, notes) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15)"
      ).bind(
         newId, JSON.stringify(body.items || []), body.subtotal, body.tax, body.total, 
         body.clientName ?? null, body.clientId ?? null, body.vehiclePlate ?? null, 
         body.paymentMethod, body.cashReceived ?? null, body.change ?? null, 
         body.status ?? "completada", body.createdAt, body.createdBy, body.notes ?? null
      ).run();
      
      const newSale = { ...body, id: newId };
      return c.json(newSale, 201);
   } catch (error) {
     console.error("DB Error:", error);
     return c.json({ error: "No se pudo registrar la venta" }, 500);
   }
});

/* ================================
   CONFIG ENDPOINTS
   ================================ */

app.get("/api/config", async (c) => {
  try {
    const row = await c.env.DB.prepare("SELECT data FROM system_config WHERE id = 'app_config'").first();
    if (row && row.data) {
      return c.json(JSON.parse(row.data as string));
    }
    
    // auto-seed
    await c.env.DB.prepare(
      "INSERT INTO system_config (id, data) VALUES ('app_config', ?1)"
    ).bind(JSON.stringify(defaultConfig)).run();
    
    return c.json(defaultConfig);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo cargar la configuración" }, 500);
  }
});

app.post("/api/config", async (c) => {
  const body = await c.req.json();
  try {
    await c.env.DB.prepare(
      "UPDATE system_config SET data = ?1 WHERE id = 'app_config'"
    ).bind(JSON.stringify(body)).run();
    return c.json(body);
  } catch (error) {
    console.error("DB Error:", error);
    return c.json({ error: "No se pudo guardar la configuración" }, 500);
  }
});

export default app;
