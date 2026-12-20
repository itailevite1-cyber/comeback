import QRCode from "qrcode";
import { notFound } from "next/navigation";
import { getPassWithDesign } from "@/lib/wallet/sync";
import { getCycleReward } from "@/lib/program-helpers";
import { WalletButtons } from "@/components/WalletButtons";
import { StampGlyph } from "@/components/StampIconDisplay";
import { CardAutoRefresh } from "@/components/CardAutoRefresh";
import { GoogleReviewBonus } from "@/components/GoogleReviewBonus";
import { ReferralShareBox } from "@/components/ReferralShareBox";
import { Gift } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CustomerCardPage({
  params,
}: {
  params: Promise<{ serialNumber: string }>;
}) {
  const { serialNumber } = await params;
  const data = await getPassWithDesign(serialNumber);
  if (!data) notFound();

  const { pass, selectedDesign } = data;
  const qrDataUrl = await QRCode.toDataURL(pass.serialNumber, { width: 220, margin: 1 });
  const cycleReward = getCycleReward(pass.program, pass.totalRedeemed);
  const target = cycleReward.targetCount;
  const balance = pass.currentBalance;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 py-10">
      <CardAutoRefresh />
      <div className="w-full max-w-sm space-y-5">
        {/* Digital Web Pass */}
        <div
          className="rounded-[28px] border border-white/15 p-5 shadow-2xl"
          style={{ backgroundColor: selectedDesign.bgColor, color: selectedDesign.textColor }}
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              {selectedDesign.logoUrl ? (
                <img
                  src={selectedDesign.logoUrl}
                  alt={pass.business.name}
                  className="h-10 w-10 rounded-xl bg-white/10 object-contain p-0.5"
                />
              ) : (
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-black"
                  style={{ backgroundColor: selectedDesign.accentColor, color: selectedDesign.bgColor }}
                >
                  {pass.business.name.charAt(0)}
                </div>
              )}
              <div>
                <div className="font-extrabold">{pass.business.name}</div>
                <div className="text-xs opacity-75">
                  {pass.customer.fullName} · סיבוב {cycleReward.cycle}
                </div>
              </div>
            </div>
            <div className="text-left">
              <div className="text-[11px] opacity-70">ניקובים</div>
              <div className="text-lg font-black">
                {balance} / {target}
              </div>
            </div>
          </div>

          {/* Visual Stamps */}
          <div className="my-4 grid grid-cols-5 gap-2.5 rounded-2xl bg-black/25 p-4">
            {Array.from({ length: target }).map((_, idx) => {
              const filled = idx < balance;
              const isReward = idx === target - 1;
              return (
                <div
                  key={idx}
                  className="flex aspect-square items-center justify-center rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: filled ? selectedDesign.accentColor : "rgba(255,255,255,0.08)",
                    color: filled
                      ? selectedDesign.bgColor
                      : isReward
                      ? selectedDesign.accentColor
                      : "rgba(255,255,255,0.45)",
                    border: !filled && isReward ? `2px dashed ${selectedDesign.accentColor}` : "none",
                  }}
                >
                  {filled ? (
                    <StampGlyph iconKey={selectedDesign.stampIcon} className="h-4 w-4" />
                  ) : isReward ? (
                    <Gift className="h-4 w-4" />
                  ) : (
                    idx + 1
                  )}
                </div>
              );
            })}
          </div>

          <div className="mb-4 text-center text-xs opacity-90">
            {balance >= target ? "🎉 זכאי למימוש: " : "הטבה לסיבוב זה: "}
            <strong>{cycleReward.rewardTitle}</strong>
          </div>

          {/* Personal QR */}
          <div className="flex flex-col items-center rounded-2xl bg-white p-3 text-slate-900">
            <img src={qrDataUrl} alt={pass.serialNumber} className="h-36 w-36" />
            <span className="mt-1 font-mono text-[11px] tracking-widest text-slate-500">
              {pass.serialNumber}
            </span>
          </div>
        </div>

        {/* Add to Apple / Google Wallet */}
        <WalletButtons serialNumber={pass.serialNumber} />

        {/* One-time Google Review Bonus */}
        {pass.business.googleReviewUrl && !pass.reviewBonusClaimed && (
          <GoogleReviewBonus
            serialNumber={pass.serialNumber}
            businessName={pass.business.name}
            reviewUrl={pass.business.googleReviewUrl}
            alreadyClaimed={pass.reviewBonusClaimed}
          />
        )}

        {/* Word-of-Mouth Referral Share */}
        {pass.business.referralEnabled && (
          <ReferralShareBox
            businessName={pass.business.name}
            slug={pass.business.slug}
            serialNumber={pass.serialNumber}
            referralCount={pass.referralCount}
          />
        )}
      </div>
    </div>
  );
}
