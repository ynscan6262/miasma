"use client";

import { useState, useActionState, useOptimistic, useTransition } from "react";
import Image from "next/image";
import { Heart, MessageCircle, Send, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { toggleLikeAction, addCommentAction, deleteCommentAction } from "@/app/actions/interactions";
import type { PostWithMeta, Comment } from "@/lib/queries";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", year: "numeric",
  });
}

function formatTime(dateStr: string) {
  return new Date(dateStr).toLocaleTimeString("tr-TR", {
    hour: "2-digit", minute: "2-digit",
  });
}

export default function PostCard({
  post,
  comments,
  currentUserId,
  isAdmin,
}: {
  post: PostWithMeta;
  comments: Comment[];
  currentUserId: number;
  isAdmin: boolean;
}) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Optimistic like
  const [optimisticLike, addOptimisticLike] = useOptimistic(
    { liked: !!post.liked_by_me, count: post.like_count },
    (state) => ({
      liked: !state.liked,
      count: state.liked ? state.count - 1 : state.count + 1,
    })
  );

  function handleLike() {
    startTransition(async () => {
      addOptimisticLike(undefined);
      await toggleLikeAction(post.id);
    });
  }

  // Comment form
  const [commentState, commentAction, commentPending] = useActionState(addCommentAction, {});

  return (
    <article className="bg-white rounded-2xl border border-[#E5DFD0] overflow-hidden">
      {/* Medya */}
      {post.media_url && post.media_type === "image" && (
        <div className="relative w-full bg-[#EAE4D3]" style={{ paddingBottom: "56.25%" }}>
          <Image src={post.media_url} alt={post.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
      )}
      {post.media_url && post.media_type === "video" && (
        <video
          src={post.media_url}
          controls
          className="w-full max-h-[480px] bg-black"
          preload="metadata"
        />
      )}

      <div className="p-6">
        {/* Başlık + tarih */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h2 className="font-serif text-2xl font-light text-[#2C2E25] leading-snug">
            {post.title}
          </h2>
          <span className="shrink-0 text-xs text-[#8A9A7B] font-sans font-light mt-1">
            {formatDate(post.created_at)}
          </span>
        </div>

        {/* İçerik */}
        <p className="text-[#6B6B5E] font-sans font-light text-sm leading-relaxed whitespace-pre-wrap mb-5">
          {post.content}
        </p>

        {/* Yazar */}
        <div className="flex items-center gap-2 pb-4 border-b border-[#F0EBE0] mb-4">
          <div className="w-6 h-6 rounded-full bg-[#5C6E52] flex items-center justify-center">
            <span className="text-xs text-white font-sans font-medium">
              {post.author_name.charAt(0)}
            </span>
          </div>
          <span className="text-xs text-[#8A9A7B] font-sans">{post.author_name}</span>
        </div>

        {/* Aksiyon bar */}
        <div className="flex items-center gap-5">
          {/* Like */}
          <button
            onClick={handleLike}
            disabled={isPending}
            className={`flex items-center gap-1.5 text-sm font-sans transition-colors cursor-pointer ${
              optimisticLike.liked
                ? "text-red-500"
                : "text-[#8A9A7B] hover:text-red-400"
            }`}
          >
            <Heart
              size={17}
              className={optimisticLike.liked ? "fill-red-500" : ""}
            />
            <span>{optimisticLike.count}</span>
          </button>

          {/* Yorum toggle */}
          <button
            onClick={() => setCommentsOpen((v) => !v)}
            className="flex items-center gap-1.5 text-sm text-[#8A9A7B] hover:text-[#5C6E52] font-sans transition-colors cursor-pointer"
          >
            <MessageCircle size={17} />
            <span>{comments.length}</span>
            {commentsOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>

        {/* Yorumlar */}
        {commentsOpen && (
          <div className="mt-5 space-y-4">
            {comments.length > 0 && (
              <div className="space-y-3">
                {comments.map((c) => (
                  <div key={c.id} className="flex gap-3 group">
                    <div className="w-7 h-7 rounded-full bg-[#EAE4D3] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs text-[#5C6E52] font-sans font-medium">
                        {c.author_name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 bg-[#F5F1E8] rounded-xl px-4 py-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-sans font-medium text-[#2C2E25]">
                            {c.author_name}
                          </span>
                          <span className="text-xs text-[#B0A89A] font-sans ml-2">
                            {formatTime(c.created_at)}
                          </span>
                        </div>
                        {(c.user_id === currentUserId || isAdmin) && (
                          <button
                            onClick={() => deleteCommentAction(c.id)}
                            className="opacity-0 group-hover:opacity-100 text-[#B0A89A] hover:text-red-400 transition-all cursor-pointer"
                            aria-label="Yorumu sil"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                      <p className="text-sm text-[#4A4A40] font-sans font-light mt-1">
                        {c.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Yorum ekle formu */}
            <form action={commentAction} className="flex gap-3">
              <input type="hidden" name="postId" value={post.id} />
              <input
                type="text"
                name="content"
                required
                maxLength={500}
                placeholder="Yorum yaz..."
                key={commentState.success ? Date.now() : "comment-" + post.id}
                className="flex-1 px-4 py-2.5 bg-[#F5F1E8] border border-[#D9D3C1] rounded-xl text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors"
              />
              <button
                type="submit"
                disabled={commentPending}
                className="w-10 h-10 rounded-xl bg-[#5C6E52] flex items-center justify-center text-white hover:bg-[#B87333] transition-colors cursor-pointer disabled:opacity-50"
                aria-label="Gönder"
              >
                <Send size={15} />
              </button>
            </form>

            {commentState.error && (
              <p className="text-xs text-red-500 font-sans">{commentState.error}</p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
