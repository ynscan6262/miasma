"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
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

  if (!name || !email || !password) {
    return { error: "Tüm alanlar zorunludur." };
  }
  if (password.length < 6) {
    return { error: "Şifre en az 6 karakter olmalıdır." };
  }

  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(email);
  if (existing) {
    return { error: "Bu e-posta adresi zaten kayıtlı." };
  }

  const hash = await bcrypt.hash(password, 12);
  const result = db
    .prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'member')")
    .run(name, email, hash);

  await createSession({
    id: result.lastInsertRowid as number,
    name,
    email,
    role: "member",
  });

  redirect("/members");
}

export async function loginAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "E-posta ve şifre zorunludur." };
  }

  const user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email) as
    | { id: number; name: string; email: string; password: string; role: "member" | "admin" }
    | undefined;

  if (!user) {
    return { error: "E-posta veya şifre hatalı." };
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return { error: "E-posta veya şifre hatalı." };
  }

  await createSession({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });

  if (user.role === "admin") {
    redirect("/admin");
  } else {
    redirect("/members");
  }
}

export async function logoutAction() {
  await deleteSession();
  redirect("/");
}
