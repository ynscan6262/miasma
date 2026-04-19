import db from "@/lib/db";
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

// Tüm paylaşımlar (like/yorum sayısı dahil)
export function getPosts(currentUserId?: number): PostWithMeta[] {
  return db
    .prepare(
      `SELECT
         p.id, p.title, p.content, p.media_url, p.media_type,
         p.author_id, p.created_at,
         u.name AS author_name,
         COUNT(DISTINCT l.id) AS like_count,
         COUNT(DISTINCT c.id) AS comment_count,
         MAX(CASE WHEN l.user_id = ? THEN 1 ELSE 0 END) AS liked_by_me
       FROM posts p
       JOIN users u ON u.id = p.author_id
       LEFT JOIN likes l ON l.post_id = p.id
       LEFT JOIN comments c ON c.post_id = p.id
       GROUP BY p.id
       ORDER BY p.created_at DESC`
    )
    .all(currentUserId ?? 0) as PostWithMeta[];
}

// Bir paylaşımın yorumları
export function getComments(postId: number): Comment[] {
  return db
    .prepare(
      `SELECT cm.id, cm.post_id, cm.user_id, cm.content, cm.created_at,
              u.name AS author_name
       FROM comments cm
       JOIN users u ON u.id = cm.user_id
       WHERE cm.post_id = ?
       ORDER BY cm.created_at ASC`
    )
    .all(postId) as Comment[];
}

// Admin: kullanıcı listesi
export function getUsers(): {
  id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}[] {
  return db
    .prepare(
      "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC"
    )
    .all() as {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
  }[];
}

// Site ayarları
export type SiteSetting = {
  key: string;
  value: string;
  label: string;
};

export function getAllSettings(): SiteSetting[] {
  return db
    .prepare("SELECT key, value, label FROM site_settings ORDER BY key")
    .all() as SiteSetting[];
}

export function getSetting(key: string): string {
  const row = db
    .prepare("SELECT value FROM site_settings WHERE key = ?")
    .get(key) as { value: string } | undefined;
  return row?.value ?? "";
}
