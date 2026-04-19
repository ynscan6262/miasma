import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "masoma.db");

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const db = new Database(DB_PATH);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Ana tablolar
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
    media_url  TEXT,
    media_type TEXT,
    author_id  INTEGER NOT NULL REFERENCES users(id),
    created_at TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS likes (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id    INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TEXT    NOT NULL DEFAULT (datetime('now')),
    UNIQUE(post_id, user_id)
  );

  CREATE TABLE IF NOT EXISTS comments (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id    INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content    TEXT    NOT NULL,
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key        TEXT PRIMARY KEY,
    value      TEXT NOT NULL DEFAULT '',
    label      TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Mevcut posts tablosuna media kolonları ekle (migration)
const postCols = (db.pragma("table_info(posts)") as { name: string }[]).map(c => c.name);
if (!postCols.includes("media_url")) {
  db.exec("ALTER TABLE posts ADD COLUMN media_url TEXT");
}
if (!postCols.includes("media_type")) {
  db.exec("ALTER TABLE posts ADD COLUMN media_type TEXT");
}

// Varsayılan site ayarları
const defaultSettings: { key: string; label: string; value: string }[] = [
  { key: "contact.phone",     label: "Telefon",          value: "" },
  { key: "contact.email",     label: "E-posta",          value: "info@masoma.co" },
  { key: "contact.address1",  label: "Adres (satır 1)",  value: "" },
  { key: "contact.address2",  label: "Adres (satır 2)",  value: "İstanbul, Türkiye" },
  { key: "social.instagram",  label: "Instagram URL",    value: "https://instagram.com/masoma" },
  { key: "social.whatsapp",   label: "WhatsApp URL",     value: "https://wa.me/1" },
];

const insertSetting = db.prepare(
  "INSERT OR IGNORE INTO site_settings (key, label, value) VALUES (?, ?, ?)"
);
for (const s of defaultSettings) {
  insertSetting.run(s.key, s.label, s.value);
}

export default db;
