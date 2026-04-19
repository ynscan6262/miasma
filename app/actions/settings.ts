"use server";

import { revalidatePath } from "next/cache";
import sql from "@/lib/db";
import { getSession } from "@/lib/session";

export type SettingsState = { error?: string; success?: boolean };

export async function updateSettingsAction(
  _prev: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  const session = await getSession();
  if (!session || session.role !== "admin") return { error: "Yetkiniz yok." };

  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      await sql`
        UPDATE site_settings SET value = ${value.trim()}, updated_at = NOW()
        WHERE key = ${key}
      `;
    }
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}
