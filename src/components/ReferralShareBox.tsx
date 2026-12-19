"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle, Users } from "lucide-react";

export function ReferralShareBox({
  businessName,
  slug,
  serialNumber,
  referralCount,
}: {
  businessName: string;
  slug: string;
  serialNumber: string;
  referralCount: number;
}) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/join/${slug}?ref=${serialNumber}`
      : `https://comeback-il.netlify.app/join/${slug}?ref=${serialNumber}`;

  const whatsappText = encodeURIComponent(
    `היי! הצטרפתי למועדון הלקוחות של ${businessName} וכבר קיבלתי ניקוב ראשון מתנה 🎁\nהצטרף מהקישור שלי ותקבל גם ניקוב ראשון מיד:\n${shareUrl}`
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="space-y-3 rounded-3xl border border-emerald-400/25 bg-[#12151D] p-5 text-right shadow-xl">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-white">חבר מביא חבר · +1 ניקוב מתנה</h3>
            <p className="text-[11px] text-slate-400">
              על כל חבר שמצטרף מהקישור שלך — את/ה מקבל/ת ניקוב מתנה מיד!
            </p>
          </div>
        </div>
        {referralCount > 0 && (
          <span className="shrink-0 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            {referralCount} חברים הצטרפו
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <a
          href={`https://wa.me/?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          שלח לחבר בוואטסאפ
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          {copied ? "הועתק!" : "העתק קישור"}
        </button>
      </div>
    </div>
  );
}
