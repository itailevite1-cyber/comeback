"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, FileSignature, IdCard, ShieldCheck, User } from "lucide-react";
import { AGREEMENT_SECTIONS, AGREEMENT_TITLE, AGREEMENT_VERSION } from "@/lib/agreement";

export default function AgreementPage() {
  const [loading, setLoading] = useState(true);
  const [businessName, setBusinessName] = useState("");
  const [signerFullName, setSignerFullName] = useState("");
  const [signerIdNumber, setSignerIdNumber] = useState("");
  const [signatureText, setSignatureText] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/agreement/sign");
        if (res.status === 401) {
          window.location.href = "/login";
          return;
        }
        const data = await res.json();
        if (!active) return;
        if (data.signed) {
          window.location.href = "/dashboard";
          return;
        }
        setBusinessName(data.businessName || "");
        if (data.ownerName) {
          setSignerFullName(data.ownerName);
        }
      } catch {
        setError("שגיאה בטעינת ההסכם.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const normalizedFull = signerFullName.trim().replace(/\s+/g, " ");
  const normalizedSig = signatureText.trim().replace(/\s+/g, " ");
  const namesMatch = normalizedFull.length >= 2 && normalizedFull === normalizedSig;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!namesMatch) {
      setError("יש להקליד בחתימה הדיגיטלית בדיוק את אותו שם מלא שהוזן למעלה.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/agreement/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          signerFullName,
          signerIdNumber,
          signatureText,
          accepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "שגיאה בשמירת החתימה.");
      } else {
        window.location.href = "/dashboard";
      }
    } catch {
      setError("שגיאת תקשורת, נסה שוב.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] text-sm text-slate-400">
        טוען הסכם הצטרפות...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
            <FileSignature className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">חתימה על הסכם שימוש בתוכנה</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            שלב אחרון לפני הכניסה לדשבורד העסק{" "}
            {businessName ? <strong className="text-amber-300">({businessName})</strong> : null}
          </p>
        </div>

        {/* Scrollable Legal Document */}
        <div className="rounded-3xl border border-white/10 bg-[#12151D] p-6 shadow-2xl">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-base font-extrabold text-amber-300">{AGREEMENT_TITLE}</h2>
            <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-slate-400">
              גרסה {AGREEMENT_VERSION}
            </span>
          </div>

          <div className="max-h-96 space-y-5 overflow-y-auto pl-2 text-sm leading-relaxed text-slate-300">
            {AGREEMENT_SECTIONS.map((sec) => (
              <div key={sec.title} className="space-y-2">
                <h3 className="font-extrabold text-white">{sec.title}</h3>
                <ul className="list-disc space-y-1.5 pr-5 text-xs leading-relaxed text-slate-300">
                  {sec.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Signature Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-amber-400/30 bg-[#12151D] p-6 shadow-2xl"
        >
          <div className="flex items-center gap-2 text-sm font-extrabold text-white">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span>פרטי החותם וחתימה דיגיטלית מחייבת</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">שם מלא</label>
              <div className="relative">
                <User className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={signerFullName}
                  onChange={(e) => setSignerFullName(e.target.value)}
                  placeholder="שם פרטי ושם משפחה"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">מספר תעודת זהות</label>
              <div className="relative">
                <IdCard className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  minLength={5}
                  maxLength={9}
                  value={signerIdNumber}
                  onChange={(e) => setSignerIdNumber(e.target.value.replace(/\D/g, ""))}
                  placeholder="9 ספרות (לדוגמה: 012345678)"
                  dir="ltr"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">
                חתימה דיגיטלית — הקלד/י שוב את השם המלא בדיוק כפי שמופיע למעלה
              </label>
              {signatureText && (
                <span
                  className={`text-[11px] font-bold ${
                    namesMatch ? "text-emerald-400" : "text-orange-300"
                  }`}
                >
                  {namesMatch ? "✓ החתימה תואמת לשם המלא" : "השם עדיין לא תואם"}
                </span>
              )}
            </div>
            <div className="relative">
              <FileSignature className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-amber-400" />
              <input
                type="text"
                required
                value={signatureText}
                onChange={(e) => setSignatureText(e.target.value)}
                placeholder="הקלד/י את שמך המלא לחתימה"
                className="w-full rounded-xl border border-amber-400/30 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm font-bold text-amber-200 placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-white/10 bg-[#0B0D12] p-3.5 text-xs text-slate-300">
            <input
              type="checkbox"
              required
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-amber-400"
            />
            <span>
              אני מאשר/ת שקראתי והבנתי את מלוא ההסכם, וכי הזנת שמי המלא, מספר תעודת הזהות וחתימתי
              הדיגיטלית מהווים חתימה אלקטרונית מחייבת לכל דבר ועניין ושמירתם בענן.
            </span>
          </label>

          {error && (
            <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !accepted || !namesMatch}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3.5 text-sm font-extrabold text-[#0B0D12] transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{submitting ? "שומר חתימה בענן..." : "חתום דיגיטלית והיכנס לדשבורד"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
