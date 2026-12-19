"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Cake, Gift, Phone, Sparkles, User, Users } from "lucide-react";

interface JoinInfo {
  business: { id: string; name: string; slug: string };
  program: { id: string; name: string; targetCount: number; rewardTitle: string };
  design: {
    bgColor: string;
    accentColor: string;
    textColor: string;
    logoUrl?: string | null;
  } | null;
}

export default function CustomerJoinPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [info, setInfo] = useState<JoinInfo | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [birthMonth, setBirthMonth] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [refCode, setRefCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search);
      const ref = sp.get("ref") || "";
      if (ref) setRefCode(ref.trim().toUpperCase());
    }
    fetch(`/api/join/${params.slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setInfo)
      .catch(() => setError("מועדון הלקוחות לא נמצא."));
  }, [params.slug]);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/join/${params.slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        phone,
        birthMonth: birthMonth ? Number(birthMonth) : null,
        birthDay: birthDay ? Number(birthDay) : null,
        ref: refCode || null,
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "שגיאה בהצטרפות");
      return;
    }
    router.push(`/card/${data.serialNumber}`);
  };

  if (error && !info) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] px-4 text-slate-300">
        {error}
      </div>
    );
  }

  if (!info) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] text-slate-400">
        טוען כרטיס מועדון...
      </div>
    );
  }

  const accent = info.design?.accentColor || "#D4A373";
  const bg = info.design?.bgColor || "#1E1B18";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div
          className="rounded-3xl border border-white/15 p-6 text-center shadow-2xl"
          style={{ backgroundColor: bg }}
        >
          {info.design?.logoUrl ? (
            <img
              src={info.design.logoUrl}
              alt={info.business.name}
              className="mx-auto mb-3 h-16 w-16 rounded-2xl bg-white/10 object-contain p-1"
            />
          ) : (
            <div
              className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-black"
              style={{ backgroundColor: accent, color: bg }}
            >
              {info.business.name.charAt(0)}
            </div>
          )}
          <h1 className="text-2xl font-black text-white">{info.business.name}</h1>
          <p className="mt-1 text-sm text-white/75">{info.program.name}</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white">
            <Gift className="h-4 w-4" style={{ color: accent }} />
            {info.program.rewardTitle} ({info.program.targetCount} ניקובים)
          </div>
        </div>

        <form
          onSubmit={handleJoin}
          className="space-y-4 rounded-3xl border border-white/10 bg-[#12151D] p-6 shadow-xl"
        >
          <div className="text-center">
            <h2 className="text-lg font-extrabold text-white">הצטרפות מהירה ב-10 שניות</h2>
            <p className="text-xs text-slate-400">ללא הורדת אפליקציה — הכרטיס נשמר ישירות בארנק</p>
            {refCode && (
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                <Users className="h-3.5 w-3.5" />
                הוזמנת על ידי חבר! הצטרפותך תעניק לו +1 ניקוב מתנה
              </div>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">שם מלא</label>
            <div className="relative">
              <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="ישראל ישראלי"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">מספר טלפון</label>
            <div className="relative">
              <Phone className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="050-0000000"
                dir="ltr"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <Cake className="h-3.5 w-3.5 text-amber-300" />
              תאריך יום הולדת (לקבלת מתנה ביום ההולדת · אופציונלי)
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <select
                value={birthDay}
                onChange={(e) => setBirthDay(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                <option value="">יום</option>
                {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={birthMonth}
                onChange={(e) => setBirthMonth(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                <option value="">חודש</option>
                {[
                  "ינואר",
                  "פברואר",
                  "מרץ",
                  "אפריל",
                  "מאי",
                  "יוני",
                  "יולי",
                  "אוגוסט",
                  "ספטמבר",
                  "אוקטובר",
                  "נובמבר",
                  "דצמבר",
                ].map((mName, idx) => (
                  <option key={idx + 1} value={idx + 1}>
                    {idx + 1} - {mName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs text-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold text-[#0B0D12] transition disabled:opacity-60"
            style={{ backgroundColor: accent }}
          >
            <Sparkles className="h-4 w-4" />
            {loading ? "מנפיק כרטיס..." : "קבל את הכרטיס שלי"}
          </button>
        </form>
      </div>
    </div>
  );
}
