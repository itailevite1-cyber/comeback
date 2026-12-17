"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Gift, Star } from "lucide-react";

export function GoogleReviewBonus({
  serialNumber,
  reviewUrl,
  alreadyClaimed,
}: {
  serialNumber: string;
  reviewUrl: string;
  alreadyClaimed: boolean;
}) {
  const router = useRouter();
  const [step, setStep] = useState<"idle" | "waiting" | "ready" | "claimed">(
    alreadyClaimed ? "claimed" : "idle"
  );
  const [secondsLeft, setSecondsLeft] = useState(6);
  const [busy, setBusy] = useState(false);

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
      router.refresh();
    }
  };

  return (
    <div className="rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 text-center">
      {step === "idle" && (
        <>
          <div className="mb-2 text-xs font-bold text-amber-200">
            אהבתם את השירות? שתפו חוויה בגוגל וקבלו ניקוב מתנה!
          </div>
          <button
            type="button"
            onClick={handleOpenReview}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 py-2.5 text-xs font-extrabold text-[#0B0D12] hover:bg-amber-300"
          >
            <Star className="h-4 w-4 fill-[#0B0D12]" />
            כתבו ביקורת בגוגל (+1 ניקוב מתנה)
          </button>
        </>
      )}

      {step === "waiting" && (
        <div className="text-xs font-semibold text-amber-200">
          תודה! מכינים לך את הניקוב... ({secondsLeft} שניות)
        </div>
      )}

      {step === "ready" && (
        <button
          type="button"
          disabled={busy}
          onClick={handleClaim}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-400 disabled:opacity-60"
        >
          <Gift className="h-4 w-4" />
          {busy ? "מוסיף ניקוב..." : "סיימתי! קבל +1 ניקוב מתנה"}
        </button>
      )}
    </div>
  );
}
