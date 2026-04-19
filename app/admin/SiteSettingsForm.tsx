"use client";

import { useActionState } from "react";
import { updateSettingsAction } from "@/app/actions/settings";
import type { SiteSetting } from "@/lib/queries";
import { Save } from "lucide-react";

export default function SiteSettingsForm({ settings }: { settings: SiteSetting[] }) {
  const [state, action, pending] = useActionState(updateSettingsAction, {});

  const grouped: Record<string, SiteSetting[]> = {};
  for (const s of settings) {
    const group = s.key.split(".")[0];
    if (!grouped[group]) grouped[group] = [];
    grouped[group].push(s);
  }

  const groupLabels: Record<string, string> = {
    contact: "İletişim Bilgileri",
    social: "Sosyal Medya",
  };

  return (
    <form action={action} className="flex flex-col gap-8">
      {Object.entries(grouped).map(([group, items]) => (
        <div key={group} className="bg-white rounded-2xl border border-[#E5DFD0] p-6">
          <h3 className="text-xs uppercase tracking-[0.25em] text-[#B87333] font-sans font-light mb-6">
            {groupLabels[group] ?? group}
          </h3>
          <div className="grid sm:grid-cols-2 gap-5">
            {items.map((s) => (
              <div key={s.key} className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
                  {s.label}
                </label>
                <input
                  type="text"
                  name={s.key}
                  defaultValue={s.value}
                  className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {state.error && (
        <p className="text-sm text-red-600 font-sans bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="text-sm text-[#5C6E52] font-sans bg-[#5C6E52]/10 border border-[#5C6E52]/30 rounded-lg px-4 py-3">
          Ayarlar kaydedildi.
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="px-8 py-3.5 bg-[#5C6E52] text-white rounded-lg text-sm font-medium tracking-wide hover:bg-[#B87333] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed font-sans cursor-pointer flex items-center gap-2"
        >
          <Save size={15} />
          {pending ? "Kaydediliyor..." : "Kaydet"}
        </button>
      </div>
    </form>
  );
}
