"use client";

import { deletePostAction } from "@/app/actions/posts";
import { Trash2 } from "lucide-react";

export default function DeletePostButton({ id }: { id: number }) {
  return (
    <button
      onClick={async () => {
        if (confirm("Bu paylaşımı silmek istediğinize emin misiniz?")) {
          await deletePostAction(id);
        }
      }}
      className="shrink-0 w-9 h-9 rounded-lg border border-[#E5DFD0] flex items-center justify-center text-[#8A9A7B] hover:border-red-300 hover:text-red-500 transition-all cursor-pointer"
      aria-label="Sil"
    >
      <Trash2 size={15} />
    </button>
  );
}
