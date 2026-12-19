"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Gift,
  Plus,
  QrCode,
  RotateCcw,
  Search,
  Smartphone,
  X,
} from "lucide-react";
import { StampGlyph } from "./StampIconDisplay";
import { BUSINESS_PRESETS, type BusinessPreset } from "@/lib/business-presets";

const CARD_COLORS = [
  { bg: "#161412", accent: "#FBBF24" },
  { bg: "#14243B", accent: "#F59E0B" },
  { bg: "#0F291E", accent: "#34D399" },
  { bg: "#2E1035", accent: "#F472B6" },
  { bg: "#3B0D11", accent: "#FCA5A5" },
  { bg: "#3B2314", accent: "#FDBA74" },
];

export function ComeBackLogo({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 164 164"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-[0_4px_12px_rgba(251,191,36,0.5)]"
    >
      <defs>
        <radialGradient id="cbStarCore" cx="42%" cy="35%" r="62%">
          <stop offset="0%" stopColor="#FFFBE0" />
          <stop offset="30%" stopColor="#FFE052" />
          <stop offset="70%" stopColor="#FFAE19" />
          <stop offset="100%" stopColor="#D97706" />
        </radialGradient>
        <linearGradient id="cbStarRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7B2" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <path
        d="M78 14C82.4 14 86.4 16.5 88.3 20.5L103.6 51.8L138 56.8C142.4 57.4 146 60.5 147.4 64.7C148.8 68.9 147.7 73.5 144.5 76.6L119.6 100.8L125.5 135C126.3 139.4 124.5 143.8 120.9 146.4C117.3 149 112.6 149.4 108.7 147.3L78 131.1L47.3 147.3C43.4 149.4 38.7 149 35.1 146.4C31.5 143.8 29.7 139.4 30.5 135L36.4 100.8L11.5 76.6C8.3 73.5 7.2 68.9 8.6 64.7C10 60.5 13.6 57.4 18 56.8L52.4 51.8L67.7 20.5C69.6 16.5 73.6 14 78 14Z"
        fill="url(#cbStarCore)"
        stroke="url(#cbStarRim)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="64" cy="58" rx="14" ry="8" transform="rotate(-25 64 58)" fill="#FFFFFF" fillOpacity="0.45" />
      <path d="M148 18L151.5 27.5L161 31L151.5 34.5L148 44L144.5 34.5L135 31L144.5 27.5Z" fill="#FFE875" />
      <path d="M16 18L18.2 24.2L24.5 26.5L18.2 28.8L16 35L13.8 28.8L7.5 26.5L13.8 24.2Z" fill="#FFD43B" />
    </svg>
  );
}

export function HeroWalletDemo() {
  const [stamps, setStamps] = useState(4);
  const maxStamps = 10;

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-amber-500/20 via-orange-400/10 to-emerald-500/20 blur-2xl" />
      <div className="relative rounded-[28px] border border-white/15 bg-[#181512] p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 font-extrabold text-[#181512]">
              C
            </div>
            <div>
              <div className="text-sm font-bold text-white">קפה רומא</div>
              <div className="text-xs text-amber-300/80">כרטיס מועדון דיגיטלי</div>
            </div>
          </div>
          <div className="text-left">
            <div className="text-[11px] text-slate-400">ניקובים</div>
            <div className="text-lg font-extrabold text-white">
              {stamps} / {maxStamps}
            </div>
          </div>
        </div>

        <div className="my-4 rounded-2xl border border-white/10 bg-[#221D18] p-4">
          <div className="grid grid-cols-5 gap-2.5">
            {Array.from({ length: maxStamps }).map((_, idx) => {
              const filled = idx < stamps;
              const isReward = idx === maxStamps - 1;
              return (
                <div
                  key={idx}
                  className={`flex aspect-square items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                    filled
                      ? "bg-amber-400 text-[#181512] shadow-md shadow-amber-400/25"
                      : isReward
                      ? "border-2 border-dashed border-amber-400/60 bg-white/5 text-amber-300"
                      : "border border-white/15 bg-white/5 text-slate-500"
                  }`}
                >
                  {filled ? (
                    <StampGlyph iconKey="coffee" className="h-4 w-4" />
                  ) : isReward ? (
                    <Gift className="h-4 w-4" />
                  ) : (
                    idx + 1
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div>
            <div className="text-slate-400">חבר מועדון</div>
            <div className="font-semibold text-white">איתי כהן</div>
          </div>
          <div className="text-left">
            <div className="text-slate-400">הטבה</div>
            <div className="font-semibold text-amber-300">
              {stamps >= maxStamps ? "🎉 זכאי לקפה חינם!" : "קפה חינם ב-10 ניקובים"}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center rounded-2xl bg-white p-3 text-slate-900">
          <QrCode className="h-16 w-16 text-slate-900" />
          <span className="mt-1 font-mono text-[10px] tracking-widest text-slate-500">
            CB-9482-ROMA
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStamps((prev) => (prev < maxStamps ? prev + 1 : 0))}
            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2.5 text-sm font-bold text-[#181512] transition hover:bg-amber-300 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            {stamps >= maxStamps ? "אפס והתחל מחדש" : "נסה: +1 ניקוב"}
          </button>
          <button
            type="button"
            onClick={() => setStamps(4)}
            title="איפוס"
            className="cursor-pointer rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-300 transition hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
          <Smartphone className="h-3.5 w-3.5 text-slate-200" />
          Apple Wallet
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1">
          <Smartphone className="h-3.5 w-3.5 text-emerald-400" />
          Google Wallet
        </span>
      </div>
    </div>
  );
}

export function InteractiveCardCustomizer() {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("cafe");
  const [businessName, setBusinessName] = useState("קפה הפינה");
  const [rewardTitle, setRewardTitle] = useState("קפה חינם");
  const [stampsCount, setStampsCount] = useState(10);
  const [filledCount, setFilledCount] = useState(6);
  const [bgColor, setBgColor] = useState("#14243B");
  const [accentColor, setAccentColor] = useState("#F59E0B");
  const [stampIcon, setStampIcon] = useState("coffee");

  const applyPreset = (p: BusinessPreset) => {
    setSelectedId(p.id);
    setBusinessName(p.businessName);
    setRewardTitle(p.rewardTitle);
    setStampsCount(p.stampsCount);
    setFilledCount(p.filledCount);
    setBgColor(p.bgColor);
    setAccentColor(p.accentColor);
    setStampIcon(p.stampIcon);
  };

  const filteredPresets = BUSINESS_PRESETS.filter((p) =>
    p.label.includes(search.trim())
  );

  const featuredCards = BUSINESS_PRESETS.filter((p) =>
    ["cafe", "carwash", "barber", "bakery"].includes(p.id)
  );

  return (
    <div className="space-y-16">
      {/* Live iPhone Customizer */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Controls (Right in RTL) */}
        <div className="space-y-5 rounded-3xl border border-white/10 bg-[#12151D] p-6 lg:col-span-7">
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-300">
              חפשו את סוג העסק
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="למשל: קפה, מספרה, גלידה, המבורגר..."
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex max-h-44 flex-wrap gap-2 overflow-y-auto rounded-2xl border border-white/10 bg-[#0B0D12]/60 p-3">
            {filteredPresets.map((p) => {
              const active = selectedId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-amber-400 bg-amber-400 text-[#0B0D12]"
                      : "border-white/10 bg-[#0B0D12] text-slate-300 hover:border-white/25"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: active ? "#0B0D12" : p.accentColor }}
                  />
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-300">שם העסק</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-300">מה המתנה?</label>
              <input
                type="text"
                value={rewardTitle}
                onChange={(e) => setRewardTitle(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 text-xs font-bold text-slate-300">כמה ניקובים בכרטיס</div>
              <div className="flex gap-2">
                {[6, 8, 10, 12].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setStampsCount(n);
                      setFilledCount((prev) => Math.min(prev, n - 1));
                    }}
                    className={`h-9 w-11 cursor-pointer rounded-full text-xs font-bold transition ${
                      stampsCount === n
                        ? "bg-amber-400 text-[#0B0D12]"
                        : "border border-white/10 bg-[#0B0D12] text-slate-300"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-bold text-slate-300">צבע הכרטיס</div>
              <div className="flex gap-2">
                {CARD_COLORS.map((c, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setBgColor(c.bg);
                      setAccentColor(c.accent);
                    }}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 transition ${
                      bgColor === c.bg ? "scale-110 border-white" : "border-white/20"
                    }`}
                    style={{ backgroundColor: c.bg }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live iPhone Mockup (Left in RTL) */}
        <div className="mx-auto w-full max-w-[330px] lg:col-span-5">
          <div className="rounded-[40px] border-[6px] border-zinc-800 bg-zinc-950 p-3 shadow-2xl">
            <div className="mx-auto mb-2.5 h-5 w-24 rounded-full bg-black" />
            <div
              className="rounded-[24px] p-4 text-white transition-colors duration-300"
              style={{ backgroundColor: bgColor }}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div>
                  <div className="text-[11px] opacity-70">ביקורים</div>
                  <div className="text-base font-black">
                    {filledCount} / {stampsCount}
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-sm font-extrabold" style={{ color: accentColor }}>
                    {businessName || "שם העסק"}
                  </div>
                </div>
              </div>

              {/* Dynamic Stamps Grid */}
              <div
                className={`my-3.5 grid gap-2 ${
                  stampsCount <= 6 ? "grid-cols-3" : stampsCount === 12 ? "grid-cols-6" : "grid-cols-5"
                }`}
              >
                {Array.from({ length: stampsCount }).map((_, idx) => {
                  const filled = idx < filledCount;
                  const isReward = idx === stampsCount - 1;
                  return (
                    <div
                      key={idx}
                      className="flex aspect-square items-center justify-center rounded-full transition-all"
                      style={{
                        backgroundColor: filled ? accentColor : "rgba(255,255,255,0.06)",
                        color: filled ? bgColor : isReward ? accentColor : "rgba(255,255,255,0.35)",
                        border: !filled && isReward ? `2px dashed ${accentColor}` : "1px solid rgba(255,255,255,0.18)",
                      }}
                    >
                      {filled ? (
                        <StampGlyph iconKey={stampIcon} className="h-3.5 w-3.5" />
                      ) : isReward ? (
                        <Gift className="h-3.5 w-3.5" />
                      ) : (
                        <span className="text-[10px]">{idx + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mb-3 flex justify-between text-xs">
                <div>
                  <div className="text-[10px] opacity-65">שם</div>
                  <div className="font-bold">נועה כהן</div>
                </div>
                <div className="text-left">
                  <div className="text-[10px] opacity-65">המתנה</div>
                  <div className="font-bold" style={{ color: accentColor }}>
                    {rewardTitle}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center rounded-2xl bg-white p-2.5 text-slate-900">
                <QrCode className="h-20 w-20" />
                <span className="mt-1 font-mono text-[10px] tracking-widest text-slate-500">
                  CB-8492
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setFilledCount((p) => (p < stampsCount ? p + 1 : 0))}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl py-2 text-xs font-extrabold"
                  style={{ backgroundColor: accentColor, color: bgColor }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  {filledCount >= stampsCount ? "אפס סיבוב" : "נסה +1 ניקוב"}
                </button>
                <button
                  type="button"
                  onClick={() => setFilledCount(4)}
                  className="cursor-pointer rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
          <div className="mt-3 flex justify-center gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
              <Smartphone className="h-3 w-3" /> Apple Wallet
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
              <Smartphone className="h-3 w-3 text-emerald-400" /> Google Wallet
            </span>
          </div>
        </div>
      </div>

      {/* 4 Business Preset Cards ("עיצוב לכל סוג של עסק") */}
      <div>
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-extrabold text-white sm:text-3xl">עיצוב לכל סוג של עסק</h3>
          <p className="mt-2 text-sm text-slate-400">
            עיצובים מוכנים לנקודת פתיחה. כל אחד אפשר לשנות ולהתאים ללוגו שלכם.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#12151D] p-4"
            >
              <div>
                <div
                  className="mb-4 rounded-2xl p-4 text-white"
                  style={{ backgroundColor: card.bgColor }}
                >
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="font-bold opacity-80">
                      {card.filledCount}/{card.stampsCount}
                    </span>
                    <span className="font-extrabold" style={{ color: card.accentColor }}>
                      {card.businessName}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {Array.from({ length: card.stampsCount }).map((_, idx) => {
                      const filled = idx < card.filledCount;
                      const isReward = idx === card.stampsCount - 1;
                      return (
                        <div
                          key={idx}
                          className="flex aspect-square items-center justify-center rounded-full"
                          style={{
                            backgroundColor: filled ? card.accentColor : "rgba(255,255,255,0.08)",
                            color: filled ? card.bgColor : card.accentColor,
                          }}
                        >
                          {filled ? (
                            <StampGlyph iconKey={card.stampIcon} className="h-3 w-3" />
                          ) : isReward ? (
                            <Gift className="h-3 w-3" />
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 text-[11px] font-semibold opacity-85">
                    המתנה: {card.rewardTitle}
                  </div>
                </div>
                <h4 className="text-base font-extrabold text-white">{card.label}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{card.tip}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  applyPreset(card);
                  window.scrollTo({ top: 180, behavior: "smooth" });
                }}
                className="mt-4 w-full cursor-pointer rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-[#0B0D12]"
              >
                נסו את העיצוב
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RoiCalculator() {
  const [customers, setCustomers] = useState(15);
  const [avgSpend, setAvgSpend] = useState(50);
  const [visitsPerMonth, setVisitsPerMonth] = useState(2);
  const monthlyRevenue = customers * avgSpend * visitsPerMonth;
  const netAfterSub = monthlyRevenue - 165;
  const perCustomerMonthly = avgSpend * visitsPerMonth;
  const breakEven = perCustomerMonthly > 0 ? Math.max(1, Math.ceil(165 / perCustomerMonthly)) : 1;

  return (
    <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border-2 border-amber-400/50 bg-gradient-to-br from-[#171B26] via-[#12151D] to-[#0E131A] p-7 shadow-2xl shadow-amber-400/10 md:grid-cols-2 md:p-10">
      <div className="space-y-4">
        <div className="animate-wiggle inline-flex items-center gap-2 rounded-full border-2 border-amber-400 bg-amber-400/20 px-4 py-1.5 text-xs font-black text-amber-300 shadow-lg shadow-amber-400/20">
          🔥 תשנו את זה בעצמכם! חשבו כמה העסק ירוויח
        </div>
        <h3 className="text-3xl font-black text-white sm:text-4xl">כמה כסף זה יכול להכניס לכם?</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          הזינו את המספרים של העסק שלכם וגלו כמה הכנסה נוספת תיכנס בכל חודש מלקוחות שחוזרים.
        </p>

        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4">
          <div className="text-xs font-bold text-amber-200">מכפיל החזרה של הלקוח</div>
          <div className="mt-1 text-lg font-black text-white">
            כל לקוח חוזר בממוצע{" "}
            <span className="text-2xl text-amber-300">{visitsPerMonth} פעמים</span> בחודש ={" "}
            <span className="text-emerald-300">{perCustomerMonthly.toLocaleString("he-IL")} ₪</span> ללקוח!
          </div>
        </div>

        <div className="text-sm font-extrabold text-emerald-300">
          כבר {breakEven} לקוחות שחוזרים בחודש מכסים את כל המנוי!
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-white/15 bg-[#0B0D12] p-5 shadow-inner">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            לקוחות שחוזרים בחודש בזכות תזכורות ומבצעים
          </label>
          <input
            type="number"
            min={1}
            value={customers}
            onChange={(e) => setCustomers(Math.max(0, Number(e.target.value)))}
            className="w-full rounded-xl border border-white/15 bg-[#12151D] px-4 py-2.5 text-center text-base font-bold text-white focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            קנייה ממוצעת לביקור, בשקלים
          </label>
          <input
            type="number"
            min={1}
            value={avgSpend}
            onChange={(e) => setAvgSpend(Math.max(0, Number(e.target.value)))}
            className="w-full rounded-xl border border-white/15 bg-[#12151D] px-4 py-2.5 text-center text-base font-bold text-white focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div className="rounded-xl border border-amber-400/30 bg-amber-400/5 p-3">
          <label className="mb-2 block text-xs font-extrabold text-amber-300">
            כמה פעמים הלקוח חוזר בממוצע בחודש?
          </label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVisitsPerMonth(v)}
                className={`flex-1 cursor-pointer rounded-lg py-2 text-xs font-extrabold transition ${
                  visitsPerMonth === v
                    ? "bg-amber-400 text-[#0B0D12]"
                    : "border border-white/10 bg-[#12151D] text-slate-300 hover:border-white/25"
                }`}
              >
                {v}x
              </button>
            ))}
            <input
              type="number"
              min={1}
              max={30}
              value={visitsPerMonth}
              onChange={(e) => setVisitsPerMonth(Math.max(1, Number(e.target.value)))}
              className="w-16 rounded-lg border border-amber-400/40 bg-[#12151D] px-2 py-2 text-center text-sm font-black text-amber-300 focus:outline-none"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/20 to-amber-500/10 p-5 text-center">
          <div className="text-xs font-bold text-slate-200">הכנסה חודשית נוספת מאותם לקוחות</div>
          <div className="my-1 text-4xl font-black text-amber-300 sm:text-5xl">
            {monthlyRevenue.toLocaleString("he-IL")} ₪
          </div>
          <div className="text-xs font-semibold text-emerald-300">
            רווח נטו חודשי (אחרי 165 ₪ לחודש במסלול Premium):{" "}
            <strong className="text-white">{netAfterSub.toLocaleString("he-IL")} ₪</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PaperVsDigitalComparison() {
  const comebackItems = [
    "תמיד מול העיניים — בארנק של אייפון ואנדרואיד (Apple + Google Wallet)",
    "הצטרפות מהירה תוך 10 שניות בסריקת QR — בלי לעכב את התור",
    "התראות Push חינמיות ישירות למסך הנעילה + התראת קרבה (Geofencing)",
    "רשימת לקוחות מלאה (שם, טלפון ויום הולדת) ששייכת לעסק",
    "בונוס ביקורת גוגל + חבר מביא חבר שמביאים לקוחות חדשים בחינם",
    "מתנות משתנות לכל סיבוב + סורק עובדים ייעודי בלי חיבור לקופה",
  ];
  const paperItems = [
    "הולך לאיבוד, נקרע או נשאר בארנק בבית",
    "אין לכם מושג מי הלקוחות שלכם או איך לפנות אליהם",
    "אי אפשר לשלוח התראות או להזכיר שאתם קיימים",
    "מי שהפסיק להגיע נעלם בשקט למתחרים",
    "אותה מתנה קבועה לכולם, בלי גמישות",
    "משלמים שוב ושוב על הדפסות ועיצובים",
  ];
  const clubItems = [
    "הלקוח לא חשוף לכרטיסייה — שוכח שהוא חבר מועדון ולא רואה כמה נשאר למתנה",
    "הצטרפות מסורבלת וארוכה בקופה — יוצרת פקק בתור ולקוחות מוותרים",
    "אין התראות אמיתיות למסך הנעילה — רק הודעות SMS יקרות שנחסמות בספאם",
    "דורש הורדת אפליקציה כבדה שאף לקוח לא רוצה להתקין, או חיבור יקר לקופה",
    "אפס חשיפה ספונטנית — הכרטיס לא קופץ מעצמו כשהלקוח עובר ליד העסק",
    "ניהול מסורבל, עלויות הקמה גבוהות וחוסר שליטה בעיצוב",
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
      <div className="relative rounded-3xl border-2 border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-[#12151D] p-7 shadow-xl shadow-amber-400/5">
        <span className="absolute -top-3 left-6 rounded-full bg-amber-400 px-3 py-0.5 text-xs font-extrabold text-[#0B0D12]">
          הפתרון המנצח
        </span>
        <div className="mb-5 text-xl font-black text-amber-300">ComeBack</div>
        <ul className="space-y-3.5 text-sm text-white">
          {comebackItems.map((item) => (
            <li key={item} className="flex items-start gap-2.5 border-b border-white/10 pb-3 last:border-none last:pb-0">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-7">
        <div className="mb-5 text-xl font-extrabold text-slate-400">כרטיסיית נייר</div>
        <ul className="space-y-3.5 text-sm text-slate-400">
          {paperItems.map((item) => (
            <li key={item} className="flex items-start gap-2.5 border-b border-white/10 pb-3 last:border-none last:pb-0">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-red-400/20 bg-red-500/[0.03] p-7">
        <div className="mb-5 text-xl font-extrabold text-slate-300">חבר מועדון רגיל / מיושן</div>
        <ul className="space-y-3.5 text-sm text-slate-300/90">
          {clubItems.map((item) => (
            <li key={item} className="flex items-start gap-2.5 border-b border-white/10 pb-3 last:border-none last:pb-0">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: "האם הלקוחות שלי צריכים להוריד אפליקציה?",
    a: "לא! הלקוח סורק QR בדלפק, מזין שם וטלפון תוך 10 שניות, ושומר את הכרטיס ישירות ב-Apple Wallet (באייפון) או ב-Google Wallet (באנדרואיד) שמותקנים כבר בטלפון שלו.",
  },
  {
    q: "האם צריך לחבר את המערכת לקופה או למסוף האשראי?",
    a: "אין צורך בשום חיבור לקופה. המערכת עצמאית לחלוטין — העובד פותח את אפליקציית הסריקה שלנו בדפדפן הטלפון, סורק את הברקוד של הלקוח ומאשר ניקוב.",
  },
  {
    q: "האם אפשר לשלוח הודעות Push ללקוחות שלא ביקרו הרבה זמן?",
    a: "כן! מתוך הדשבורד אפשר לפלח לקוחות שלא ביקרו מעל X ימים, או לקוחות שחסר להם ניקוב 1–2 למתנה, ולשלוח להם התראה ישירות למסך הנעילה — בחינם ובלי עלות SMS.",
  },
  {
    q: "אפשר להגדיר מתנה שונה לסיבוב השני של הלקוח?",
    a: "כן, זה מובנה אצלנו! לדוגמה: בסיבוב הראשון קפה חינם אחרי 10 ניקובים, ובסיבוב השני קפה + מאפה. ברגע שלקוח מממש, הכרטיס מתקדם אוטומטית למתנה הבאה.",
  },
  {
    q: "איך הכרטיס יודע לעלות למסך הנעילה כשהלקוח עובר ליד העסק?",
    a: "גם Apple Wallet וגם Google Wallet תומכים בהתראת קרבה מבוססת מיקום (Geofencing) — הטלפון של הלקוח מזהה לבד שהוא ליד החנות ומציג את הכרטיס על מסך הנעילה, בלי לפגוע בפרטיות.",
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-right font-bold text-white transition hover:bg-white/[0.03]"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                  isOpen ? "rotate-180 text-amber-400" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-slate-300">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
