-- Cloudflare D1 (SQLite) schema for AHF Website.
-- Mirrors db/schema.ts. Timestamps are stored as INTEGER Unix epoch seconds.

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  unionId TEXT NOT NULL UNIQUE,
  name TEXT,
  email TEXT,
  avatar TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  phone TEXT,
  company TEXT,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  lastSignInAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS properties (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zipCode TEXT NOT NULL,
  propertyType TEXT NOT NULL,
  bedrooms INTEGER DEFAULT 0,
  bathrooms REAL DEFAULT 0,
  squareFeet INTEGER,
  monthlyRent REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'available',
  images TEXT,
  realtorId INTEGER NOT NULL,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_realtor ON properties(realtorId);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
