/**
 * İlk admin kullanıcısını oluşturur.
 * Kullanım: node scripts/seed-admin.mjs
 */

import Database from "better-sqlite3";
import bcrypt from "bcryptjs";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_DIR = path.join(__dirname, "..", "data");
const DB_PATH = path.join(DB_DIR, "masoma.db");

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL,
    email      TEXT    NOT NULL UNIQUE,
    password   TEXT    NOT NULL,
    role       TEXT    NOT NULL DEFAULT 'member',
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS posts (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT    NOT NULL,
    content    TEXT    NOT NULL,
    author_id  INTEGER NOT NULL REFERENCES users(id),
    created_at TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`);

const ADMIN_EMAIL = "admin@masoma.co";
const ADMIN_PASSWORD = "masoma2024";
const ADMIN_NAME = "Ali Can Peker";

const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(ADMIN_EMAIL);
if (existing) {
  console.log("✓ Admin zaten mevcut:", ADMIN_EMAIL);
} else {
  const hash = bcrypt.hashSync(ADMIN_PASSWORD, 12);
  db.prepare(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'admin')"
  ).run(ADMIN_NAME, ADMIN_EMAIL, hash);
  console.log("✓ Admin oluşturuldu!");
  console.log("  E-posta :", ADMIN_EMAIL);
  console.log("  Şifre   :", ADMIN_PASSWORD);
  console.log("\n  Giriş sonrası şifrenizi değiştirmeniz önerilir.");
}

db.close();
