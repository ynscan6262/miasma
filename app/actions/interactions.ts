"use server";

import { revalidatePath } from "next/cache";
import sql from "@/lib/db";
import { getSession } from "@/lib/session";

export async function toggleLikeAction(postId: number): Promise<void> {
  const session = await getSession();
  if (!session) return;

  const existing = await sql`
    SELECT id FROM likes WHERE post_id = ${postId} AND user_id = ${session.id}
  `;

  if (existing.length > 0) {
    await sql`DELETE FROM likes WHERE post_id = ${postId} AND user_id = ${session.id}`;
  } else {
    await sql`
      INSERT INTO likes (post_id, user_id) VALUES (${postId}, ${session.id})
      ON CONFLICT DO NOTHING
    `;
  }

  revalidatePath("/members");
}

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

  await sql`INSERT INTO comments (post_id, user_id, content) VALUES (${postId}, ${session.id}, ${content})`;

  revalidatePath("/members");
  return { success: true };
}

export async function deleteCommentAction(commentId: number): Promise<void> {
  const session = await getSession();
  if (!session) return;

  if (session.role === "admin") {
    await sql`DELETE FROM comments WHERE id = ${commentId}`;
  } else {
    await sql`DELETE FROM comments WHERE id = ${commentId} AND user_id = ${session.id}`;
  }

  revalidatePath("/members");
}
