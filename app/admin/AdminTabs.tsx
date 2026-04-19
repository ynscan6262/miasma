"use client";

import { useState } from "react";
import { LayoutDashboard, Settings, Users } from "lucide-react";

const TABS = [
  { id: "content",  label: "İçerik",         icon: LayoutDashboard },
  { id: "site",     label: "Site Yönetimi",   icon: Settings },
  { id: "members",  label: "Üyeler",          icon: Users },
] as const;

type TabId = typeof TABS[number]["id"];

export function AdminTabBar({ active, onChange }: { active: TabId; onChange: (t: TabId) => void }) {
  return (
    <div className="flex gap-1 bg-white border border-[#E5DFD0] rounded-xl p-1 mb-10 w-fit">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-sans font-medium transition-all cursor-pointer ${
            active === id
              ? "bg-[#2C2E25] text-white"
              : "text-[#6B6B5E] hover:text-[#2C2E25] hover:bg-[#F5F1E8]"
          }`}
        >
          <Icon size={15} />
          {label}
        </button>
      ))}
    </div>
  );
}

export default function AdminTabsClient({
  contentPanel,
  sitePanel,
  membersPanel,
}: {
  contentPanel: React.ReactNode;
  sitePanel: React.ReactNode;
  membersPanel: React.ReactNode;
}) {
  const [active, setActive] = useState<TabId>("content");

  return (
    <div>
      <AdminTabBar active={active} onChange={setActive} />
      {active === "content" && contentPanel}
      {active === "site" && sitePanel}
      {active === "members" && membersPanel}
    </div>
  );
}
