"use server";

import { revalidatePath } from "next/cache";
import db from "@/lib/db";
import { getSession } from "@/lib/session";

export type SettingsState = { error?: string; success?: boolean };

export async function updateSettingsAction(
  _prev: SettingsState,
  formData: FormData
): Promise<SettingsState> {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Yetkiniz yok." };
  }

  const update = db.prepare(
    `UPDATE site_settings SET value = ?, updated_at = datetime('now') WHERE key = ?`
  );

  const updateMany = db.transaction((entries: [string, string][]) => {
    for (const [key, value] of entries) {
      update.run(value, key);
    }
  });

  const entries: [string, string][] = [];
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      entries.push([key, value.trim()]);
    }
  }

  updateMany(entries);

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}
