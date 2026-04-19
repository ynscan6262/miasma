"use server";

import { revalidatePath } from "next/cache";
import db from "@/lib/db";
import { getSession } from "@/lib/session";

// ── Like toggle ─────────────────────────────────────────────────────────────

export async function toggleLikeAction(postId: number): Promise<void> {
  const session = await getSession();
  if (!session) return;

  const existing = db
    .prepare("SELECT id FROM likes WHERE post_id = ? AND user_id = ?")
    .get(postId, session.id);

  if (existing) {
    db.prepare("DELETE FROM likes WHERE post_id = ? AND user_id = ?").run(postId, session.id);
  } else {
    db.prepare("INSERT INTO likes (post_id, user_id) VALUES (?, ?)").run(postId, session.id);
  }

  revalidatePath("/members");
}

// ── Comment ──────────────────────────────────────────────────────────────────

export type CommentState = { error?: string; success?: boolean };

export async function addCommentAction(
  _prev: CommentState,
  formData: FormData
): Promise<CommentState> {
  const session = await getSession();
  if (!session) return { error: "Giriş yapmanız gerekiyor." };

  const postId = Number(formData.get("postId"));
  const content = (formData.get("content") as string)?.trim();

  if (!content || content.length < 2) return { error: "Yorum en az 2 karakter olmalıdır." };
  if (content.length > 500) return { error: "Yorum en fazla 500 karakter olabilir." };

  db.prepare(
    "INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)"
  ).run(postId, session.id, content);

  revalidatePath("/members");
  return { success: true };
}

export async function deleteCommentAction(commentId: number): Promise<void> {
  const session = await getSession();
  if (!session) return;

  // Kullanıcı kendi yorumunu, admin hepsini silebilir
  if (session.role === "admin") {
    db.prepare("DELETE FROM comments WHERE id = ?").run(commentId);
  } else {
    db.prepare("DELETE FROM comments WHERE id = ? AND user_id = ?").run(commentId, session.id);
  }

  revalidatePath("/members");
}
