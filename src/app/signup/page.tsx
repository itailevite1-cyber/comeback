"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Gift, Lock, Mail, Phone, Sparkles, Store, User } from "lucide-react";

export default function BusinessSignupPage() {
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rewardTitle, setRewardTitle] = useState("קפה חינם לאחר 10 חותמות");
  const [targetCount, setTargetCount] = useState(10);
  const [itemPrice, setItemPrice] = useState(18);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerName,
          ownerPhone,
          businessName,
          email,
          password,
          rewardTitle,
          targetCount,
          itemPrice,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || "שגיאה בפתיחת המועדון");
      } else {
        window.location.href = "/agreement";
      }
    } catch {
      setMessage("שגיאת תקשורת, נסה שוב.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-black text-[#0B0D12]">
              C
            </div>
            <span className="text-xl font-extrabold text-white">ComeBack</span>
          </Link>
          <h1 className="mt-5 text-2xl font-extrabold text-white">פתיחת מועדון לקוחות חדש</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            מלאו פרטים בסיסיים — ואנחנו נכין לכם אופציות עיצוב ממותגות תוך כמה שעות
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-white/10 bg-[#12151D] p-7 shadow-2xl"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">שם מלא</label>
              <div className="relative">
                <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="לדוגמה: דניאל כהן"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">טלפון לחזרה</label>
              <div className="relative">
                <Phone className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="tel"
                  required
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  placeholder="050-1234567"
                  dir="ltr"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">שם העסק</label>
            <div className="relative">
              <Store className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="לדוגמה: קפה רומא"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">אימייל</label>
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
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="לפחות 6 תווים"
                  dir="ltr"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                מה הפרס שהלקוח מקבל?
              </label>
              <div className="relative">
                <Gift className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={rewardTitle}
                  onChange={(e) => setRewardTitle(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                כמות חותמות לפרס
              </label>
              <input
                type="number"
                min={2}
                max={20}
                value={targetCount}
                onChange={(e) => setTargetCount(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              כמה עולה מוצר/שירות ממוצע בכרטיסייה (בש&quot;ח)?
            </label>
            <input
              type="number"
              min={1}
              max={5000}
              required
              value={itemPrice}
              onChange={(e) => setItemPrice(Number(e.target.value))}
              placeholder="לדוגמה: 16 לקפה, 80 לתספורת, 35 לבירה"
              className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              ישמש לחישוב אוטומטי בדשבורד של ההכנסה שהרווחתם בזכות המערכת.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-3.5 text-xs text-amber-200/90">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>
              מיד לאחר ההרשמה תקבלו גישה לדשבורד, ובנוסף נוכל לשלוח לכם 2–3 אופציות עיצוב מותאמות
              לעסק תוך כמה שעות.
            </span>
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
            {loading ? "יוצר מועדון..." : "פתיחת מועדון עכשיו"}
          </button>

          <div className="border-t border-white/10 pt-4 text-center text-xs text-slate-400">
            כבר יש לכם חשבון?{" "}
            <Link href="/login" className="font-bold text-amber-300 hover:underline">
              כניסת עסקים
            </Link>
          </div>
        </form>

        <div className="text-center text-xs text-slate-400">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-white">
            <ArrowRight className="h-3.5 w-3.5" />
            חזרה לדף הבית
          </Link>
        </div>
      </div>
    </div>
  );
}
