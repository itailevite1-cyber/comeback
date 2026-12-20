"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Gift, Star, X } from "lucide-react";

export function GoogleReviewBonus({
  serialNumber,
  businessName,
  reviewUrl,
  alreadyClaimed,
}: {
  serialNumber: string;
  businessName: string;
  reviewUrl: string;
  alreadyClaimed: boolean;
}) {
  const router = useRouter();
  const [step, setStep] = useState<"idle" | "waiting" | "ready" | "claimed">(
    alreadyClaimed ? "claimed" : "idle"
  );
  const [secondsLeft, setSecondsLeft] = useState(6);
  const [busy, setBusy] = useState(false);
  const [showReminderToast, setShowReminderToast] = useState(false);

  // After ~1 minute (60s) on the card, show a clickable reminder notification
  useEffect(() => {
    if (step !== "idle") return;
    const reminderTimer = setTimeout(() => {
      setShowReminderToast(true);
    }, 60_000);
    return () => clearTimeout(reminderTimer);
  }, [step]);

  useEffect(() => {
    if (step !== "waiting") return;
    if (secondsLeft <= 0) {
      setStep("ready");
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [step, secondsLeft]);

  if (step === "claimed") return null;

  const handleOpenReview = () => {
    setShowReminderToast(false);
    window.open(reviewUrl, "_blank", "noopener,noreferrer");
    setSecondsLeft(6);
    setStep("waiting");
  };

  const handleClaim = async () => {
    setBusy(true);
    const res = await fetch(`/api/passes/${serialNumber}/review-bonus`, {
      method: "POST",
    });
    setBusy(false);
    if (res.ok) {
      setStep("claimed");
      setShowReminderToast(false);
      router.refresh();
    }
  };

  return (
    <>
      <div className="rounded-3xl border-2 border-amber-400/70 bg-gradient-to-br from-amber-400/20 via-[#181B24] to-amber-500/10 p-5 text-center shadow-xl shadow-amber-400/10">
        {step === "idle" && (
          <>
            <div className="mb-2 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-base font-black text-white">
              קבלו +1 ניקוב מתנה עכשיו! 🎁
            </div>
            <p className="mt-1 mb-3 text-xs font-medium text-amber-100/90">
              דרגו את {businessName} בגוגל וקבלו ניקוב נוסף ישירות לכרטיס
            </p>
            <button
              type="button"
              onClick={handleOpenReview}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3 text-sm font-black text-[#0B0D12] shadow-lg shadow-amber-400/25 transition hover:bg-amber-300"
            >
              <Star className="h-4 w-4 fill-[#0B0D12]" />
              דרג בגוגל וקבל +1 ניקוב מתנה
            </button>
          </>
        )}

        {step === "waiting" && (
          <div className="py-2 text-sm font-bold text-amber-200">
            תודה רבה! מאמתים ומכינים לך את הניקוב... ({secondsLeft} שניות)
          </div>
        )}

        {step === "ready" && (
          <button
            type="button"
            disabled={busy}
            onClick={handleClaim}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3.5 text-sm font-black text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            <Gift className="h-5 w-5" />
            {busy ? "מוסיף ניקוב..." : "סיימתי! לחצו לקבלת +1 ניקוב מתנה"}
          </button>
        )}
      </div>

      {/* ~1 Minute Delayed Clickable Notification Banner */}
      {showReminderToast && step === "idle" && (
        <div className="fixed inset-x-4 bottom-5 z-50 mx-auto max-w-md rounded-3xl border-2 border-amber-400 bg-[#141822]/95 p-4 shadow-2xl shadow-black/80 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-[#0B0D12]">
                <Bell className="h-5 w-5" />
              </div>
              <div className="text-right">
                <div className="text-xs font-extrabold text-amber-300">
                  תזכורת מ-{businessName} ⭐
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  רוצים עוד +1 ניקוב מתנה בכרטיס?
                </div>
                <p className="mt-0.5 text-xs text-slate-300">
                  לחצו כאן לדרג אותנו בגוגל תוך 10 שניות והניקוב ייכנס מיד!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowReminderToast(false)}
              className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="סגור התראה"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleOpenReview}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 py-2.5 text-xs font-black text-[#0B0D12] transition hover:bg-amber-300"
          >
            <Star className="h-4 w-4 fill-[#0B0D12]" />
            לחצו לדירוג בגוגל וקבלת ניקוב מתנה
          </button>
        </div>
      )}
    </>
  );
}
