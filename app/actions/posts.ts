"use server";

import { revalidatePath } from "next/cache";
import db from "@/lib/db";
import { getSession } from "@/lib/session";

export type Post = {
  id: number;
  title: string;
  content: string;
  media_url?: string | null;
  media_type?: string | null;
  author_id: number;
  author_name: string;
  created_at: string;
};

export type PostState = {
  error?: string;
  success?: boolean;
};

export async function createPostAction(
  _prev: PostState,
  formData: FormData
): Promise<PostState> {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return { error: "Yetkiniz yok." };
  }

  const title = (formData.get("title") as string)?.trim();
  const content = (formData.get("content") as string)?.trim();
  const media_url = (formData.get("media_url") as string) || null;
  const media_type = (formData.get("media_type") as string) || null;

  if (!title || !content) {
    return { error: "Başlık ve içerik zorunludur." };
  }

  db.prepare(
    "INSERT INTO posts (title, content, media_url, media_type, author_id) VALUES (?, ?, ?, ?, ?)"
  ).run(title, content, media_url, media_type, session.id);

  revalidatePath("/admin");
  revalidatePath("/members");
  return { success: true };
}

export async function deletePostAction(id: number): Promise<void> {
  const session = await getSession();
  if (!session || session.role !== "admin") return;

  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
  revalidatePath("/admin");
  revalidatePath("/members");
}

