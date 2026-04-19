import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET ?? "masoma-super-secret-key-2024-change-in-production"
);

const PROTECTED_MEMBER = ["/members"];
const PROTECTED_ADMIN = ["/admin"];
const AUTH_PAGES = ["/auth/login", "/auth/register"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = req.cookies.get("masoma_session")?.value;

  let session: { role?: string } | null = null;
  if (token) {
    try {
      const { payload } = await jwtVerify(token, SECRET);
      session = payload as { role?: string };
    } catch {
      session = null;
    }
  }

  // Giriş yapmış kullanıcı auth sayfalarına erişmesin
  if (AUTH_PAGES.some((p) => pathname.startsWith(p))) {
    if (session) {
      return NextResponse.redirect(
        new URL(session.role === "admin" ? "/admin" : "/members", req.url)
      );
    }
    return NextResponse.next();
  }

  // Admin koruması
  if (PROTECTED_ADMIN.some((p) => pathname.startsWith(p))) {
    if (!session) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
    if (session.role !== "admin") {
      return NextResponse.redirect(new URL("/members", req.url));
    }
    return NextResponse.next();
  }

  // Üye koruması
  if (PROTECTED_MEMBER.some((p) => pathname.startsWith(p))) {
    if (!session) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/members/:path*", "/admin/:path*", "/auth/:path*"],
};

// Next.js 16+ proxy convention (previously middleware)
export default proxy;
