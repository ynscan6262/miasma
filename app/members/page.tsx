import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/session";
import { getPosts, getComments } from "@/lib/queries";
import { logoutAction } from "@/app/actions/auth";
import PostCard from "@/components/members/PostCard";

export default async function MembersPage() {
  const session = await getSession();
  if (!session) redirect("/auth/login");

  const posts = getPosts(session.id);

  // Her post için yorumları yükle
  const postsWithComments = posts.map((post) => ({
    post,
    comments: getComments(post.id),
  }));

  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      {/* Header */}
      <header className="bg-white border-b border-[#E5DFD0] sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="relative h-8 w-28">
              <Image src="/images/logo.png" alt="MASOMA" fill className="object-contain object-left" />
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-sans text-[#2C2E25] font-medium">{session.name}</span>
              <span className="text-xs font-sans text-[#8A9A7B]">Üye</span>
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg border border-[#D9D3C1] text-sm font-sans text-[#6B6B5E] hover:border-[#B87333] hover:text-[#B87333] transition-all cursor-pointer"
              >
                Çıkış
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Karşılama */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B87333] font-light mb-2 font-sans">
            Üye Paneli
          </p>
          <h1 className="font-serif text-3xl font-light text-[#2C2E25]">
            Merhaba, {session.name.split(" ")[0]}
          </h1>
          <p className="mt-1.5 text-[#6B6B5E] font-sans font-light text-sm">
            MASOMA üye alanına hoş geldiniz.
          </p>
        </div>

        <div className="h-px bg-[#D9D3C1] mb-10" />

        {/* Paylaşımlar */}
        {postsWithComments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-14 h-14 rounded-full bg-[#EAE4D3] flex items-center justify-center mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A9A7B" strokeWidth="1.5">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="font-serif text-xl text-[#2C2E25] font-light">Henüz içerik paylaşılmadı</p>
            <p className="mt-2 text-sm text-[#6B6B5E] font-sans font-light">
              Yeni içerik paylaşıldığında burada görünecek.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {postsWithComments.map(({ post, comments }) => (
              <PostCard
                key={post.id}
                post={post}
                comments={comments}
                currentUserId={session.id}
                isAdmin={session.role === "admin"}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
