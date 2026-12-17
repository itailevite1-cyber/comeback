"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Mail, QrCode, Store } from "lucide-react";

export default function BusinessLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "שגיאה בהתחברות");
      } else {
        window.location.href = "/dashboard";
      }
    } catch {
      setMessage("שגיאת תקשורת, נסה שוב.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-black text-[#0B0D12]">
              C
            </div>
            <span className="text-xl font-extrabold text-white">ComeBack</span>
          </Link>
          <h1 className="mt-5 text-2xl font-extrabold text-white">כניסת עסקים</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            התחברו לניהול מועדון הלקוחות, העיצובים והסטטיסטיקות
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-white/10 bg-[#12151D] p-7 shadow-2xl"
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              אימייל העסק
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@business.co.il"
                dir="ltr"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">סיסמה</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                dir="ltr"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {message && (
            <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs text-amber-200">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-sm font-extrabold text-[#0B0D12] transition hover:bg-amber-300 disabled:opacity-60"
          >
            {loading ? "מתחבר..." : "כניסה לדשבורד"}
          </button>

          <div className="border-t border-white/10 pt-4 text-center text-xs text-slate-400">
            עדיין אין לכם מועדון?{" "}
            <Link href="/signup" className="font-bold text-amber-300 hover:underline">
              פתחו חשבון בחינם
            </Link>
          </div>
        </form>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
            <ArrowRight className="h-3.5 w-3.5" />
            חזרה לאתר
          </Link>
          <Link href="/scanner" className="inline-flex items-center gap-1.5 hover:text-amber-300">
            <QrCode className="h-3.5 w-3.5" />
            כניסה לממשק סריקה (עובדים)
          </Link>
        </div>
      </div>
    </div>
  );
}
