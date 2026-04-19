import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/session";
import { getPosts, getUsers, getAllSettings } from "@/lib/queries";
import { logoutAction } from "@/app/actions/auth";
import PostForm from "./PostForm";
import DeletePostButton from "./DeletePostButton";
import SiteSettingsForm from "./SiteSettingsForm";
import AdminTabsClient from "./AdminTabs";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

export default async function AdminPage() {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/auth/login");

  const posts = getPosts(session.id);
  const users = getUsers();
  const settings = getAllSettings();
  const memberCount = users.filter((u) => u.role === "member").length;

  // ── Paneller ────────────────────────────────────────────────────────────────
  const contentPanel = (
    <div className="space-y-10">
      {/* İstatistikler */}
      <div className="grid sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-[#E5DFD0] p-6">
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-sans font-light mb-1">Toplam Üye</p>
          <p className="font-serif text-4xl font-light text-[#2C2E25]">{memberCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5DFD0] p-6">
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-sans font-light mb-1">Paylaşım</p>
          <p className="font-serif text-4xl font-light text-[#2C2E25]">{posts.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E5DFD0] p-6">
          <p className="text-xs uppercase tracking-widest text-[#B87333] font-sans font-light mb-1">Durum</p>
          <p className="font-serif text-2xl font-light text-[#5C6E52]">Aktif</p>
        </div>
      </div>

      {/* Yeni paylaşım formu */}
      <div>
        <h2 className="font-serif text-2xl font-light text-[#2C2E25] mb-5">Yeni İçerik Paylaş</h2>
        <PostForm />
      </div>

      {/* Paylaşım listesi */}
      {posts.length > 0 && (
        <div>
          <h2 className="font-serif text-2xl font-light text-[#2C2E25] mb-5">Mevcut Paylaşımlar</h2>
          <div className="grid gap-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl border border-[#E5DFD0] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-xl font-light text-[#2C2E25] mb-1">{post.title}</h3>
                    <p className="text-sm text-[#6B6B5E] font-sans font-light line-clamp-2 whitespace-pre-wrap">
                      {post.content}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-[#8A9A7B] font-sans">
                      <span>{formatDate(post.created_at)}</span>
                      {post.media_type && (
                        <span className="px-2 py-0.5 rounded-full bg-[#EAE4D3] text-[#5C6E52]">
                          {post.media_type === "image" ? "Fotoğraf" : "Video"}
                        </span>
                      )}
                      <span>❤ {post.like_count}</span>
                      <span>💬 {post.comment_count}</span>
                    </div>
                  </div>
                  <DeletePostButton id={post.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const sitePanel = (
    <div>
      <p className="text-[#6B6B5E] font-sans font-light text-sm mb-8">
        Aşağıdaki bilgiler sitenin İletişim bölümünde ve alt bilgide görüntülenir.
      </p>
      <SiteSettingsForm settings={settings} />
    </div>
  );

  const membersPanel = (
    <div>
      <h2 className="font-serif text-2xl font-light text-[#2C2E25] mb-5">Üye Listesi</h2>
      <div className="bg-white rounded-2xl border border-[#E5DFD0] overflow-hidden">
        {users.length === 0 ? (
          <p className="p-6 text-sm text-[#6B6B5E] font-sans font-light">Henüz üye yok.</p>
        ) : (
          <div className="divide-y divide-[#F0EBE0]">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-sans text-[#2C2E25] font-medium">{u.name}</p>
                  <p className="text-xs font-sans text-[#8A9A7B]">{u.email}</p>
                  <p className="text-xs font-sans text-[#B0A89A] mt-0.5">{formatDate(u.created_at)}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-sans font-medium ${
                  u.role === "admin"
                    ? "bg-[#B87333]/15 text-[#B87333]"
                    : "bg-[#5C6E52]/15 text-[#5C6E52]"
                }`}>
                  {u.role === "admin" ? "Admin" : "Üye"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      {/* Header */}
      <header className="bg-[#2C2E25] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <div className="relative h-8 w-28">
                <Image src="/images/logo.png" alt="MASOMA" fill className="object-contain object-left invert" />
              </div>
            </Link>
            <span className="text-xs uppercase tracking-widest text-[#B87333] font-sans border-l border-white/20 pl-4">
              Admin Paneli
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-sm font-sans text-white/70">{session.name}</span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg border border-white/20 text-sm font-sans text-white/70 hover:border-[#B87333] hover:text-[#B87333] transition-all cursor-pointer"
              >
                Çıkış
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <AdminTabsClient
          contentPanel={contentPanel}
          sitePanel={sitePanel}
          membersPanel={membersPanel}
        />
      </main>
    </div>
  );
}
