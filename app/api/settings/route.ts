import { NextResponse } from "next/server";
import { getAllSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getAllSettings();
  const map: Record<string, string> = {};
  for (const s of settings) {
    map[s.key] = s.value;
  }
  return NextResponse.json(map);
}
