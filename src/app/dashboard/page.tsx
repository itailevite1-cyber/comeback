"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  Bell,
  Check,
  Copy,
  Gift,
  LogOut,
  Palette,
  Plus,
  QrCode,
  Send,
  Shield,
  Trash2,
  Upload,
  Users,
  Sparkles,
} from "lucide-react";
import { STAMP_ICON_OPTIONS, StampGlyph } from "@/components/StampIconDisplay";

const COLOR_PALETTES = [
  { name: "אספרסו", bg: "#1E1B18", accent: "#D4A373", text: "#FFFFFF" },
  { name: "לילה זהב", bg: "#0F172A", accent: "#FBBF24", text: "#F8FAFC" },
  { name: "אמרלד", bg: "#14332B", accent: "#6EE7B7", text: "#ECFDF5" },
  { name: "בורדו יוקרתי", bg: "#3B0D11", accent: "#FCA5A5", text: "#FFF1F2" },
  { name: "כחול רויאל", bg: "#0F2942", accent: "#38BDF8", text: "#F0F9FF" },
  { name: "שזיף", bg: "#2E1035", accent: "#F472B6", text: "#FDF4FF" },
  { name: "שוקולד", bg: "#3B2314", accent: "#FDBA74", text: "#FFF7ED" },
  { name: "פחם ירוק", bg: "#132A1C", accent: "#4ADE80", text: "#F0FDF4" },
  { name: "שחור טהור", bg: "#09090B", accent: "#F43F5E", text: "#FAFAFA" },
  { name: "שמנת קלאסי", bg: "#FAF3E0", accent: "#B45309", text: "#1E1B18" },
];

interface DesignOption {
  id: string;
  title: string;
  bgColor: string;
  accentColor: string;
  textColor: string;
  stampIcon?: string;
  logoUrl?: string | null;
  isSelected: boolean;
}

interface CustomerRow {
  id: string;
  fullName: string;
  phone: string;
  createdAt: string;
  walletPasses: {
    serialNumber: string;
    currentBalance: number;
    totalRedeemed: number;
    lastVisitAt: string;
  }[];
}

interface StaffRow {
  id: string;
  name: string;
  emailOrPhone: string;
  role: string;
}

interface CampaignRow {
  id: string;
  message: string;
  segment: string;
  recipientCount: number;
  createdAt: string;
}

interface BusinessData {
  id: string;
  name: string;
  slug: string;
  scannerPin?: string | null;
  status: string;
  programs: {
    id: string;
    name: string;
    targetCount: number;
    rewardTitle: string;
    rewardTiers?: { cycle: number; targetCount: number; rewardTitle: string }[] | null;
    designOptions: DesignOption[];
  }[];
  customers: CustomerRow[];
  staffUsers: StaffRow[];
  pushCampaigns: CampaignRow[];
  _count: { customers: number; transactions: number };
}

export default function DashboardPage() {
  const [business, setBusiness] = useState<BusinessData | null>(null);
  const [loading, setLoading] = useState(true);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  // Campaign state
  const [segment, setSegment] = useState<"ALL" | "INACTIVE_DAYS" | "CLOSE_TO_REWARD">("INACTIVE_DAYS");
  const [filterDays, setFilterDays] = useState(14);
  const [filterRemaining, setFilterRemaining] = useState(2);
  const [campaignMsg, setCampaignMsg] = useState("");
  const [previewCount, setPreviewCount] = useState<number | null>(null);
  const [sendingCampaign, setSendingCampaign] = useState(false);
  const [campaignFeedback, setCampaignFeedback] = useState<string | null>(null);

  // Staff form
  const [staffName, setStaffName] = useState("");
  const [staffPhone, setStaffPhone] = useState("");

  // Logo & Reward Cycles state
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [tiers, setTiers] = useState<{ targetCount: number; rewardTitle: string }[]>([]);
  const [savingTiers, setSavingTiers] = useState(false);
  const [tiersFeedback, setTiersFeedback] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    const res = await fetch("/api/dashboard/overview");
    if (res.status === 401) {
      window.location.href = "/login";
      return;
    }
    const data = await res.json();
    setBusiness(data.business);
    const prog = data.business?.programs?.[0];
    if (prog) {
      if (Array.isArray(prog.rewardTiers) && prog.rewardTiers.length > 0) {
        setTiers(
          prog.rewardTiers.map((t: { targetCount: number; rewardTitle: string }) => ({
            targetCount: t.targetCount,
            rewardTitle: t.rewardTitle,
          }))
        );
      } else {
        setTiers([{ targetCount: prog.targetCount, rewardTitle: prog.rewardTitle }]);
      }
    }
    setLoading(false);

    if (data.business?.slug) {
      const joinUrl = `${window.location.origin}/join/${data.business.slug}`;
      const qr = await QRCode.toDataURL(joinUrl, { width: 220, margin: 1 });
      setQrDataUrl(qr);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    if (!business) return;
    fetch("/api/dashboard/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        segment,
        filterDays,
        filterRemainingStamps: filterRemaining,
        dryRun: true,
      }),
    })
      .then((r) => r.json())
      .then((d) => setPreviewCount(d.recipientCount ?? 0))
      .catch(() => {});
  }, [business, segment, filterDays, filterRemaining]);

  const handleSelectDesign = async (designOptionId: string) => {
    await fetch("/api/dashboard/select-design", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ designOptionId }),
    });
    await loadDashboard();
  };

  const handleSelectStampIcon = async (stampIcon: string) => {
    await fetch("/api/dashboard/stamp-icon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stampIcon }),
    });
    await loadDashboard();
  };

  const handleSaveColors = async (bgColor: string, accentColor: string, textColor: string) => {
    await fetch("/api/dashboard/colors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bgColor, accentColor, textColor }),
    });
    await loadDashboard();
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    const fd = new FormData();
    fd.append("file", file);
    await fetch("/api/dashboard/logo", { method: "POST", body: fd });
    setUploadingLogo(false);
    await loadDashboard();
  };

  const handleSaveTiers = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingTiers(true);
    setTiersFeedback(null);
    const res = await fetch("/api/dashboard/rewards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tiers }),
    });
    setSavingTiers(false);
    if (res.ok) {
      setTiersFeedback("מתנות הסיבובים נשמרו בהצלחה!");
      await loadDashboard();
    } else {
      setTiersFeedback("שגיאה בשמירת המתנות.");
    }
  };

  const handleSendCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingCampaign(true);
    setCampaignFeedback(null);
    const res = await fetch("/api/dashboard/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        segment,
        filterDays,
        filterRemainingStamps: filterRemaining,
        message: campaignMsg,
        dryRun: false,
      }),
    });
    const data = await res.json();
    setSendingCampaign(false);
    if (res.ok) {
      setCampaignMsg("");
      setCampaignFeedback(`הקמפיין נשלח בהצלחה ל-${data.campaign.recipientCount} לקוחות!`);
      await loadDashboard();
    } else {
      setCampaignFeedback(data.error || "שגיאה בשליחה");
    }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/dashboard/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: staffName, phone: staffPhone }),
    });
    if (res.ok) {
      setStaffName("");
      setStaffPhone("");
      await loadDashboard();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  if (loading || !business) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] text-slate-400">
        טוען את לוח הבקרה...
      </div>
    );
  }

  const program = business.programs[0];
  const joinUrl = typeof window !== "undefined" ? `${window.location.origin}/join/${business.slug}` : "";

  return (
    <div className="min-h-screen bg-[#0B0D12] text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#12151D]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 font-black text-[#0B0D12]">
              C
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-white">{business.name}</h1>
              <span className="text-xs text-amber-300 font-semibold">
                קוד סורק לעובדים (4 ספרות):{" "}
                <strong className="font-mono tracking-widest">{business.scannerPin || "----"}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/scanner"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-[#0B0D12] hover:bg-amber-300"
            >
              <QrCode className="h-4 w-4" />
              פתיחת סורק עובדים
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" />
              יציאה
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        {/* Metrics + QR Poster */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            <div className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
              <div className="text-xs text-slate-400">לקוחות במועדון</div>
              <div className="mt-2 text-4xl font-black text-white">{business._count.customers}</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
              <div className="text-xs text-slate-400">סך ניקובים ומימושים</div>
              <div className="mt-2 text-4xl font-black text-amber-300">
                {business._count.transactions}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#12151D] p-6 sm:col-span-2">
              <div className="text-xs text-slate-400">תוכנית פעילה</div>
              <div className="mt-1 text-lg font-bold text-white">{program?.rewardTitle}</div>
              <div className="mt-1 text-xs text-slate-400">
                יעד: {program?.targetCount} ניקובים לקבלת הפרס
              </div>
            </div>
          </div>

          {/* QR Join Box */}
          <div className="flex flex-col items-center justify-between rounded-3xl border border-amber-400/30 bg-[#12151D] p-6 text-center">
            <div className="text-sm font-bold text-white">QR להצטרפות בדלפק</div>
            {qrDataUrl && (
              <img src={qrDataUrl} alt="QR Join" className="my-3 h-36 w-36 rounded-2xl bg-white p-2" />
            )}
            <div className="flex w-full gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(joinUrl);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "הועתק!" : "העתק קישור"}
              </button>
              <Link
                href={`/join/${business.slug}`}
                target="_blank"
                className="flex flex-1 items-center justify-center rounded-xl bg-amber-400 py-2 text-xs font-bold text-[#0B0D12] hover:bg-amber-300"
              >
                צפה בדף הלקוח
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Card Design Studio + Live Preview */}
        {(() => {
          const activeOpt =
            program?.designOptions.find((d) => d.isSelected) ??
            program?.designOptions[0] ?? {
              id: "",
              title: "",
              bgColor: "#1E1B18",
              accentColor: "#D4A373",
              textColor: "#FFFFFF",
              stampIcon: "coffee",
              logoUrl: null,
              isSelected: true,
            };
          const previewTarget = program?.targetCount ?? 10;
          const previewFilled = Math.min(6, Math.max(1, Math.floor(previewTarget * 0.6)));

          return (
            <section className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-amber-300" />
                  <div>
                    <h2 className="text-lg font-extrabold text-white">עיצוב הכרטיס (תצוגה חיה)</h2>
                    <p className="text-xs text-slate-400">
                      כך בדיוק הכרטיס שלכם ייראה אצל הלקוחות ב-Apple Wallet וב-Google Wallet
                    </p>
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-400/20">
                  <Upload className="h-4 w-4" />
                  {uploadingLogo ? "מעלה לוגו..." : "העלה לוגו (PNG / JPG)"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                </label>
              </div>

              <div className="grid items-start gap-8 lg:grid-cols-12">
                {/* Live Detailed Card Preview */}
                <div className="mx-auto w-full max-w-[330px] lg:col-span-5">
                  <div
                    className="rounded-[26px] border border-white/15 p-5 shadow-2xl transition-colors"
                    style={{ backgroundColor: activeOpt.bgColor, color: activeOpt.textColor }}
                  >
                    <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                      <div className="flex items-center gap-2.5">
                        {activeOpt.logoUrl ? (
                          <img
                            src={activeOpt.logoUrl}
                            alt={business.name}
                            className="h-10 w-10 rounded-xl bg-white/10 object-contain p-0.5"
                          />
                        ) : (
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black"
                            style={{ backgroundColor: activeOpt.accentColor, color: activeOpt.bgColor }}
                          >
                            {business.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-extrabold">{business.name}</div>
                          <div className="text-[11px] opacity-75">דנה כהן · סיבוב 1</div>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] opacity-70">ניקובים</div>
                        <div className="text-base font-black">
                          {previewFilled} / {previewTarget}
                        </div>
                      </div>
                    </div>

                    <div className="my-4 grid grid-cols-5 gap-2 rounded-2xl bg-black/20 p-3.5">
                      {Array.from({ length: previewTarget }).map((_, idx) => {
                        const filled = idx < previewFilled;
                        const isReward = idx === previewTarget - 1;
                        return (
                          <div
                            key={idx}
                            className="flex aspect-square items-center justify-center rounded-full"
                            style={{
                              backgroundColor: filled
                                ? activeOpt.accentColor
                                : "rgba(255,255,255,0.08)",
                              color: filled
                                ? activeOpt.bgColor
                                : isReward
                                ? activeOpt.accentColor
                                : "rgba(255,255,255,0.45)",
                              border:
                                !filled && isReward
                                  ? `2px dashed ${activeOpt.accentColor}`
                                  : "none",
                            }}
                          >
                            {filled ? (
                              <StampGlyph iconKey={activeOpt.stampIcon} className="h-3.5 w-3.5" />
                            ) : isReward ? (
                              <Gift className="h-3.5 w-3.5" />
                            ) : (
                              <span className="text-[10px]">{idx + 1}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="mb-3 text-center text-xs opacity-90">
                      הטבה: <strong>{program?.rewardTitle}</strong>
                    </div>

                    <div className="flex flex-col items-center rounded-2xl bg-white p-2.5 text-slate-900">
                      <QrCode className="h-16 w-16" />
                      <span className="mt-1 font-mono text-[10px] tracking-widest text-slate-500">
                        CB-DEMO
                      </span>
                    </div>
                  </div>
                </div>

                {/* Controls: Rich Colors + Stamp Icons + Saved Options */}
                <div className="space-y-6 lg:col-span-7">
                  {/* Color Palettes */}
                  <div>
                    <div className="mb-2.5 text-xs font-bold text-slate-300">
                      פלטות צבעים מוכנות (לחיצה לשינוי מיידי):
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                      {COLOR_PALETTES.map((pal) => (
                        <button
                          key={pal.name}
                          type="button"
                          onClick={() => handleSaveColors(pal.bg, pal.accent, pal.text)}
                          className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2 text-xs font-semibold transition ${
                            activeOpt.bgColor === pal.bg
                              ? "border-amber-400 bg-amber-400/10 text-white"
                              : "border-white/10 bg-[#0B0D12] text-slate-300 hover:border-white/25"
                          }`}
                        >
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-white/20"
                            style={{
                              background: `linear-gradient(135deg, ${pal.bg} 55%, ${pal.accent} 55%)`,
                            }}
                          />
                          <span className="truncate">{pal.name}</span>
                        </button>
                      ))}
                    </div>

                    {/* Custom Color Pickers */}
                    <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-2.5 text-xs text-slate-300">
                      <span className="font-bold">התאמה אישית:</span>
                      <label className="flex cursor-pointer items-center gap-2">
                        <span>רקע כרטיס</span>
                        <input
                          type="color"
                          value={activeOpt.bgColor}
                          onChange={(e) =>
                            handleSaveColors(e.target.value, activeOpt.accentColor, activeOpt.textColor)
                          }
                          className="h-7 w-10 cursor-pointer rounded bg-transparent"
                        />
                      </label>
                      <label className="flex cursor-pointer items-center gap-2">
                        <span>צבע ניקובים והדגשה</span>
                        <input
                          type="color"
                          value={activeOpt.accentColor}
                          onChange={(e) =>
                            handleSaveColors(activeOpt.bgColor, e.target.value, activeOpt.textColor)
                          }
                          className="h-7 w-10 cursor-pointer rounded bg-transparent"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Stamp Icon Picker */}
                  <div>
                    <div className="mb-2.5 text-xs font-bold text-slate-300">
                      אייקון הניקוב בכרטיס (לפי סוג העסק):
                    </div>
                    <div className="flex max-h-36 flex-wrap gap-2 overflow-y-auto rounded-2xl border border-white/10 bg-[#0B0D12] p-3">
                      {STAMP_ICON_OPTIONS.map((opt) => {
                        const Icon = opt.icon;
                        const activeIcon = (activeOpt.stampIcon || "coffee") === opt.key;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => handleSelectStampIcon(opt.key)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                              activeIcon
                                ? "border-amber-400 bg-amber-400/15 text-amber-300"
                                : "border-white/10 bg-[#12151D] text-slate-300 hover:border-white/25"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Saved Design Presets */}
                  <div>
                    <div className="mb-2 text-xs font-bold text-slate-300">אופציות שמורות:</div>
                    <div className="flex flex-wrap gap-2">
                      {program?.designOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectDesign(opt.id)}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                            opt.isSelected
                              ? "border-amber-400 bg-amber-400/10 text-amber-300"
                              : "border-white/10 bg-[#0B0D12] text-slate-300"
                          }`}
                        >
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: opt.bgColor }}
                          />
                          {opt.title}
                          {opt.isSelected && <Check className="h-3.5 w-3.5" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Reward Cycles (Different gifts for next rounds) */}
        <section className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-amber-300" />
              <div>
                <h2 className="text-lg font-extrabold text-white">מתנות לפי סיבוב (סיבובים הבאים)</h2>
                <p className="text-xs text-slate-400">
                  הגדירו מתנה שונה לכל סיבוב של הלקוח — בסיום סיבוב 1 הלקוח עובר אוטומטית למתנה של סיבוב 2
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setTiers((prev) => [...prev, { targetCount: 10, rewardTitle: "" }])
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              <Plus className="h-3.5 w-3.5" />
              הוסף סיבוב
            </button>
          </div>

          <form onSubmit={handleSaveTiers} className="space-y-3">
            {tiers.map((tier, idx) => (
              <div
                key={idx}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-[#0B0D12] p-3.5"
              >
                <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-xs font-extrabold text-amber-300">
                  סיבוב {idx + 1}
                </span>
                <input
                  type="text"
                  required
                  value={tier.rewardTitle}
                  onChange={(e) =>
                    setTiers((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, rewardTitle: e.target.value } : item
                      )
                    )
                  }
                  placeholder="לדוגמה: קפה + מאפה חינם"
                  className="min-w-[200px] flex-1 rounded-xl border border-white/10 bg-[#12151D] px-3 py-2 text-sm text-white"
                />
                <div className="flex items-center gap-1.5 text-xs text-slate-300">
                  <span>ניקובים:</span>
                  <input
                    type="number"
                    min={2}
                    max={30}
                    value={tier.targetCount}
                    onChange={(e) =>
                      setTiers((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, targetCount: Number(e.target.value) } : item
                        )
                      )
                    }
                    className="w-16 rounded-xl border border-white/10 bg-[#12151D] px-2 py-2 text-center text-sm text-white"
                  />
                </div>
                {tiers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTiers((prev) => prev.filter((_, i) => i !== idx))}
                    className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-red-400"
                    title="מחק סיבוב"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={savingTiers}
                className="cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-extrabold text-[#0B0D12] hover:bg-amber-300 disabled:opacity-60"
              >
                {savingTiers ? "שומר..." : "שמור מתנות לסיבובים"}
              </button>
              {tiersFeedback && (
                <span className="text-xs font-semibold text-emerald-300">{tiersFeedback}</span>
              )}
            </div>
          </form>
        </section>

        {/* Segmented Push Campaigns */}
        <section className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-300" />
              <h2 className="text-lg font-extrabold text-white">
                שליחת התראות Push מפולחות למסך הנעילה
              </h2>
            </div>
            {previewCount !== null && (
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300">
                קהל יעד תואם: {previewCount} לקוחות
              </span>
            )}
          </div>

          <form onSubmit={handleSendCampaign} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setSegment("INACTIVE_DAYS")}
                className={`cursor-pointer rounded-2xl border p-3.5 text-right text-xs font-semibold ${
                  segment === "INACTIVE_DAYS"
                    ? "border-amber-400 bg-amber-400/10 text-white"
                    : "border-white/10 bg-[#0B0D12] text-slate-400"
                }`}
              >
                <div>לקוחות שלא הגיעו תקופה</div>
                {segment === "INACTIVE_DAYS" && (
                  <div className="mt-2 flex items-center gap-2">
                    <span>מעל</span>
                    <input
                      type="number"
                      min={1}
                      value={filterDays}
                      onChange={(e) => setFilterDays(Number(e.target.value))}
                      onClick={(e) => e.stopPropagation()}
                      className="w-14 rounded-lg border border-white/20 bg-[#12151D] px-2 py-1 text-center text-white"
                    />
                    <span>ימים</span>
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSegment("CLOSE_TO_REWARD")}
                className={`cursor-pointer rounded-2xl border p-3.5 text-right text-xs font-semibold ${
                  segment === "CLOSE_TO_REWARD"
                    ? "border-amber-400 bg-amber-400/10 text-white"
                    : "border-white/10 bg-[#0B0D12] text-slate-400"
                }`}
              >
                <div>קרובים להטבה</div>
                {segment === "CLOSE_TO_REWARD" && (
                  <div className="mt-2 flex items-center gap-2">
                    <span>חסרים עד</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={filterRemaining}
                      onChange={(e) => setFilterRemaining(Number(e.target.value))}
                      onClick={(e) => e.stopPropagation()}
                      className="w-14 rounded-lg border border-white/20 bg-[#12151D] px-2 py-1 text-center text-white"
                    />
                    <span>ניקובים</span>
                  </div>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSegment("ALL")}
                className={`cursor-pointer rounded-2xl border p-3.5 text-right text-xs font-semibold ${
                  segment === "ALL"
                    ? "border-amber-400 bg-amber-400/10 text-white"
                    : "border-white/10 bg-[#0B0D12] text-slate-400"
                }`}
              >
                <div>כל חברי המועדון</div>
                <div className="mt-1 text-[11px] text-slate-500">שליחת מבצע לכל הרשומים</div>
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                required
                value={campaignMsg}
                onChange={(e) => setCampaignMsg(e.target.value)}
                placeholder="לדוגמה: התגעגענו! קפה ומאפה ב-20% הנחה רק היום בהצגת הכרטיס"
                className="flex-1 rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={sendingCampaign}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-[#0B0D12] hover:bg-amber-300 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {sendingCampaign ? "שולח..." : "שלח התראה"}
              </button>
            </div>

            {campaignFeedback && (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-xs text-emerald-200">
                {campaignFeedback}
              </div>
            )}
          </form>
        </section>

        {/* Customers & Staff Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Customers CRM */}
          <section className="rounded-3xl border border-white/10 bg-[#12151D] p-6 lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-amber-300" />
              <h2 className="text-lg font-extrabold text-white">לקוחות רשומים (CRM)</h2>
            </div>
            {business.customers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-slate-500">
                עדיין אין לקוחות. שתפו את ה-QR או לחצו על &quot;צפה בדף הלקוח&quot; כדי להוסיף לקוח ראשון.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs text-slate-400">
                      <th className="pb-2.5">שם</th>
                      <th className="pb-2.5">טלפון</th>
                      <th className="pb-2.5">יתרה</th>
                      <th className="pb-2.5">ביקור אחרון</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {business.customers.map((c) => {
                      const pass = c.walletPasses[0];
                      return (
                        <tr key={c.id}>
                          <td className="py-3 font-semibold text-white">{c.fullName}</td>
                          <td className="py-3 font-mono text-xs text-slate-300" dir="ltr">
                            {c.phone}
                          </td>
                          <td className="py-3">
                            <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                              {pass?.currentBalance ?? 0} / {program?.targetCount ?? 10}
                            </span>
                          </td>
                          <td className="py-3 text-xs text-slate-400">
                            {pass?.lastVisitAt
                              ? new Date(pass.lastVisitAt).toLocaleDateString("he-IL")
                              : "-"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Staff Management */}
          <section className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
            <div className="mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5 text-amber-300" />
              <h2 className="text-lg font-extrabold text-white">עובדים והרשאות סריקה</h2>
            </div>

            <div className="mb-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-center">
              <div className="text-[11px] text-amber-200">קוד הכניסה של העסק לסורק העובדים</div>
              <div className="mt-0.5 font-mono text-2xl font-black tracking-[0.35em] text-amber-300">
                {business.scannerPin || "----"}
              </div>
            </div>

            <div className="mb-5 space-y-2">
              {business.staffUsers.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-bold text-white">{s.name}</div>
                    <div className="text-slate-400" dir="ltr">{s.emailOrPhone}</div>
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                    {s.role}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddStaff} className="space-y-2.5 border-t border-white/10 pt-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                הוספת עובד חדש לסורק
              </div>
              <input
                type="text"
                required
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                placeholder="שם העובד"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-xs text-white"
              />
              <input
                type="tel"
                required
                value={staffPhone}
                onChange={(e) => setStaffPhone(e.target.value)}
                placeholder="מספר טלפון של העובד (050...)"
                dir="ltr"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-white/10 py-2 text-xs font-bold text-white hover:bg-white/15"
              >
                הוסף עובד
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
