import { NextResponse } from "next/server";
import sql from "@/lib/db";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function GET() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id         SERIAL PRIMARY KEY,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      password   TEXT NOT NULL,
      role       TEXT NOT NULL DEFAULT 'member',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS posts (
      id         SERIAL PRIMARY KEY,
      title      TEXT NOT NULL,
      content    TEXT NOT NULL,
      media_url  TEXT,
      media_type TEXT,
      author_id  INTEGER NOT NULL REFERENCES users(id),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS likes (
      id         SERIAL PRIMARY KEY,
      post_id    INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(post_id, user_id)
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS comments (
      id         SERIAL PRIMARY KEY,
      post_id    INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content    TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS site_settings (
      key        TEXT PRIMARY KEY,
      value      TEXT NOT NULL DEFAULT '',
      label      TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  const defaults = [
    { key: "contact.phone",    label: "Telefon",         value: "" },
    { key: "contact.email",    label: "E-posta",         value: "info@masoma.co" },
    { key: "contact.address1", label: "Adres (satır 1)", value: "" },
    { key: "contact.address2", label: "Adres (satır 2)", value: "İstanbul, Türkiye" },
    { key: "social.instagram", label: "Instagram URL",   value: "https://instagram.com/masoma" },
    { key: "social.whatsapp",  label: "WhatsApp URL",    value: "https://wa.me/1" },
  ];

  for (const s of defaults) {
    await sql`
      INSERT INTO site_settings (key, label, value) VALUES (${s.key}, ${s.label}, ${s.value})
      ON CONFLICT (key) DO NOTHING
    `;
  }

  // Admin kullanıcısı yoksa oluştur
  const admins = await sql`SELECT id FROM users WHERE role = 'admin' LIMIT 1`;
  if (admins.length === 0) {
    const hash = await bcrypt.hash("masoma2024", 12);
    await sql`
      INSERT INTO users (name, email, password, role)
      VALUES ('Ali Can Peker', 'admin@masoma.co', ${hash}, 'admin')
      ON CONFLICT (email) DO NOTHING
    `;
  }

  return NextResponse.json({ ok: true, message: "Veritabanı hazır." });
}
