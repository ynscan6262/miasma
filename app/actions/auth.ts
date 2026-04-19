"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import sql from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";

export type AuthState = {
  error?: string;
  success?: boolean;
};

export async function registerAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!name || !email || !password) return { error: "Tüm alanlar zorunludur." };
  if (password.length < 6) return { error: "Şifre en az 6 karakter olmalıdır." };

  const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
  if (existing.length > 0) return { error: "Bu e-posta adresi zaten kayıtlı." };

  const hash = await bcrypt.hash(password, 12);
  const rows = await sql`
    INSERT INTO users (name, email, password, role)
    VALUES (${name}, ${email}, ${hash}, 'member')
    RETURNING id
  `;
  const newUser = rows[0] as { id: number };

  await createSession({ id: newUser.id, name, email, role: "member" });
  redirect("/members");
}

export async function loginAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!email || !password) return { error: "E-posta ve şifre zorunludur." };

  const rows = await sql`SELECT * FROM users WHERE email = ${email}`;
  const user = rows[0] as
    | { id: number; name: string; email: string; password: string; role: "member" | "admin" }
    | undefined;

  if (!user) return { error: "E-posta veya şifre hatalı." };

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return { error: "E-posta veya şifre hatalı." };

  await createSession({ id: user.id, name: user.name, email: user.email, role: user.role });

  if (user.role === "admin") redirect("/admin");
  else redirect("/members");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/");
}
