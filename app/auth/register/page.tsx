"use client";

import { useActionState } from "react";
import { registerAction } from "@/app/actions/auth";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(registerAction, {});

  return (
    <div className="min-h-screen bg-[#F5F1E8] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Link href="/">
            <div className="relative h-9 w-32">
              <Image src="/images/logo.png" alt="MASOMA" fill className="object-contain" />
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#E5DFD0] p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#B87333] font-light mb-2 font-sans">
            Üyelik
          </p>
          <h1 className="font-serif text-3xl font-light text-[#2C2E25] mb-8">
            Hesap Oluşturun
          </h1>

          <form action={action} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
                Ad Soyad *
              </label>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
                E-posta *
              </label>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">
                Şifre * (en az 6 karakter)
              </label>
              <input
                type="password"
                name="password"
                required
                minLength={6}
                autoComplete="new-password"
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors"
              />
            </div>

            {state.error && (
              <p className="text-sm text-red-600 font-sans bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {state.error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="w-full py-3.5 bg-[#5C6E52] text-white rounded-lg text-sm font-medium tracking-wide hover:bg-[#B87333] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed font-sans cursor-pointer mt-2"
            >
              {pending ? "Kaydediliyor..." : "Üye Ol"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#6B6B5E] font-sans font-light">
            Zaten hesabınız var mı?{" "}
            <Link href="/auth/login" className="text-[#B87333] hover:text-[#D4A574] transition-colors font-medium">
              Giriş Yap
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#6B6B5E] hover:text-[#2C2E25] transition-colors font-sans">
            ← Ana Sayfaya Dön
          </Link>
        </p>
      </div>
    </div>
  );
}
