"use client";

import { useActionState, useState, useRef } from "react";
import { createPostAction } from "@/app/actions/posts";
import { ImageIcon, VideoIcon, X, Upload } from "lucide-react";
import Image from "next/image";

export default function PostForm() {
  const [state, action, pending] = useActionState(createPostAction, {});
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaType, setMediaType] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [preview, setPreview] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError("");
    setUploading(true);

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Yükleme başarısız.");
      setMediaUrl(data.url);
      setMediaType(data.type);
      setPreview(data.type === "image" ? data.url : "");
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "Yükleme başarısız.");
    } finally {
      setUploading(false);
    }
  }

  function clearMedia() {
    setMediaUrl("");
    setMediaType("");
    setPreview("");
    setUploadError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  // Başarılı submit sonrası formu sıfırla
  if (state.success && mediaUrl) {
    clearMedia();
  }

  return (
    <form
      ref={formRef}
      action={action}
      className="bg-white rounded-2xl border border-[#E5DFD0] p-6 flex flex-col gap-5"
    >
      {/* Gizli medya alanları */}
      <input type="hidden" name="media_url" value={mediaUrl} />
      <input type="hidden" name="media_type" value={mediaType} />

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
          Başlık *
        </label>
        <input
          type="text"
          name="title"
          required
          key={state.success ? "t-" + Date.now() : "title"}
          className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors"
          placeholder="Paylaşım başlığı"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
          İçerik *
        </label>
        <textarea
          name="content"
          required
          rows={5}
          key={state.success ? "c-" + Date.now() : "content"}
          className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors resize-none"
          placeholder="Üyelere paylaşmak istediğiniz içerik..."
        />
      </div>

      {/* Medya yükleme */}
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
          Fotoğraf / Video (isteğe bağlı)
        </label>

        {!mediaUrl ? (
          <label className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl p-6 cursor-pointer transition-colors ${uploading ? "opacity-60 cursor-not-allowed border-[#D9D3C1]" : "border-[#D9D3C1] hover:border-[#8A9A7B]"}`}>
            <div className="flex gap-3 text-[#8A9A7B]">
              <ImageIcon size={20} />
              <VideoIcon size={20} />
            </div>
            <div className="text-center">
              <p className="text-sm text-[#2C2E25] font-sans font-light">
                {uploading ? "Yükleniyor..." : "Tıkla veya dosya sürükle"}
              </p>
              <p className="text-xs text-[#8A9A7B] font-sans mt-1">
                JPEG, PNG, WebP, MP4, WebM — Maks. 200 MB
              </p>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
              className="hidden"
              onChange={handleFileChange}
              disabled={uploading}
            />
          </label>
        ) : (
          <div className="relative rounded-xl overflow-hidden border border-[#D9D3C1] bg-[#F5F1E8]">
            {mediaType === "image" && preview ? (
              <div className="relative w-full h-48 overflow-hidden">
                <Image src={preview} alt="Önizleme" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
              </div>
            ) : (
              <div className="flex items-center gap-3 px-4 py-3">
                <VideoIcon size={18} className="text-[#5C6E52]" />
                <span className="text-sm font-sans text-[#2C2E25]">Video yüklendi</span>
              </div>
            )}
            <button
              type="button"
              onClick={clearMedia}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors cursor-pointer"
              aria-label="Medyayı kaldır"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {uploadError && (
          <p className="text-xs text-red-500 font-sans">{uploadError}</p>
        )}
      </div>

      {state.error && (
        <p className="text-sm text-red-600 font-sans bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="text-sm text-[#5C6E52] font-sans bg-[#5C6E52]/10 border border-[#5C6E52]/30 rounded-lg px-4 py-3">
          İçerik başarıyla paylaşıldı.
        </p>
      )}

      <button
        type="submit"
        disabled={pending || uploading}
        className="w-full py-3.5 bg-[#5C6E52] text-white rounded-lg text-sm font-medium tracking-wide hover:bg-[#B87333] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed font-sans cursor-pointer flex items-center justify-center gap-2"
      >
        <Upload size={15} />
        {pending ? "Paylaşılıyor..." : "Paylaş"}
      </button>
    </form>
  );
}
