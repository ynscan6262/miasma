import sql from "@/lib/db";
import type { Post } from "@/app/actions/posts";

export type Comment = {
  id: number;
  post_id: number;
  user_id: number;
  author_name: string;
  content: string;
  created_at: string;
};

export type PostWithMeta = Post & {
  media_url: string | null;
  media_type: string | null;
  like_count: number;
  comment_count: number;
  liked_by_me: boolean;
};

export async function getPosts(currentUserId?: number): Promise<PostWithMeta[]> {
  const userId = currentUserId ?? 0;
  const rows = await sql`
    SELECT
      p.id, p.title, p.content, p.media_url, p.media_type,
      p.author_id, p.created_at,
      u.name AS author_name,
      COUNT(DISTINCT l.id)::int AS like_count,
      COUNT(DISTINCT c.id)::int AS comment_count,
      COALESCE(BOOL_OR(l.user_id = ${userId}), false) AS liked_by_me
    FROM posts p
    JOIN users u ON u.id = p.author_id
    LEFT JOIN likes l ON l.post_id = p.id
    LEFT JOIN comments c ON c.post_id = p.id
    GROUP BY p.id, p.title, p.content, p.media_url, p.media_type, p.author_id, p.created_at, u.name
    ORDER BY p.created_at DESC
  `;
  return rows as PostWithMeta[];
}

export async function getComments(postId: number): Promise<Comment[]> {
  const rows = await sql`
    SELECT cm.id, cm.post_id, cm.user_id, cm.content, cm.created_at,
           u.name AS author_name
    FROM comments cm
    JOIN users u ON u.id = cm.user_id
    WHERE cm.post_id = ${postId}
    ORDER BY cm.created_at ASC
  `;
  return rows as Comment[];
}

export async function getUsers(): Promise<{
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}[]> {
  const rows = await sql`
    SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC
  `;
  return rows as { id: number; name: string; email: string; role: string; created_at: string }[];
}

export type SiteSetting = { key: string; value: string; label: string };

export async function getAllSettings(): Promise<SiteSetting[]> {
  const rows = await sql`SELECT key, value, label FROM site_settings ORDER BY key`;
  return rows as SiteSetting[];
}

export async function getSetting(key: string): Promise<string> {
  const rows = await sql`SELECT value FROM site_settings WHERE key = ${key}`;
  return (rows[0] as { value: string } | undefined)?.value ?? "";
}
