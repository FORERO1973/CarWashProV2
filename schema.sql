CREATE TABLE IF NOT EXISTS washes (
    id TEXT PRIMARY KEY,
    plate TEXT NOT NULL,
    vehicleType TEXT NOT NULL,
    vehicleColor TEXT NOT NULL,
    clientName TEXT NOT NULL,
    clientPhone TEXT NOT NULL,
    washType TEXT NOT NULL,
    status TEXT NOT NULL,
    operatorId TEXT,
    operatorName TEXT,
    notes TEXT,
    estimatedTime INTEGER NOT NULL,
    startTime TEXT,
    endTime TEXT,
    createdAt TEXT NOT NULL,
    price INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS clients (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    documentType TEXT NOT NULL,
    documentNumber TEXT NOT NULL,
    address TEXT NOT NULL,
    segment TEXT NOT NULL,
    vehicles TEXT NOT NULL,
    totalVisits INTEGER NOT NULL,
    totalSpent INTEGER NOT NULL,
    lastVisit TEXT,
    createdAt TEXT NOT NULL,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS employees (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    documentNumber TEXT NOT NULL,
    role TEXT NOT NULL,
    status TEXT NOT NULL,
    hireDate TEXT NOT NULL,
    schedule TEXT NOT NULL,
    salary INTEGER NOT NULL,
    photoUrl TEXT,
    servicesCompleted INTEGER NOT NULL,
    rating INTEGER NOT NULL,
    currentTask TEXT,
    createdAt TEXT NOT NULL,
    notes TEXT
);

CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    sku TEXT NOT NULL,
    barcode TEXT,
    unit TEXT NOT NULL,
    purchasePrice INTEGER NOT NULL,
    salePrice INTEGER NOT NULL,
    stock INTEGER NOT NULL,
    minStock INTEGER NOT NULL,
    maxStock INTEGER NOT NULL,
    imageUrl TEXT,
    supplier TEXT,
    isActive INTEGER NOT NULL,
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS stock_movements (
    id TEXT PRIMARY KEY,
    productId TEXT NOT NULL,
    type TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    previousStock INTEGER NOT NULL,
    newStock INTEGER NOT NULL,
    reason TEXT NOT NULL,
    reference TEXT,
    createdAt TEXT NOT NULL,
    createdBy TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS system_config (
    id TEXT PRIMARY KEY,
    data TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sales (
    id TEXT PRIMARY KEY,
    items TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    tax INTEGER NOT NULL,
    total INTEGER NOT NULL,
    clientName TEXT,
    clientId TEXT,
    vehiclePlate TEXT,
    paymentMethod TEXT NOT NULL,
    cashReceived INTEGER,
    change INTEGER,
    status TEXT NOT NULL,
    createdAt TEXT NOT NULL,
    createdBy TEXT NOT NULL,
    notes TEXT
);
