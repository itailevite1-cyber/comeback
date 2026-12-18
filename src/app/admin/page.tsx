"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  FileSignature,
  FolderOpen,
  KeyRound,
  Lock,
  MessageCircle,
  Palette,
  Phone,
  Plus,
  Printer,
  Search,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { STAMP_ICON_OPTIONS } from "@/components/StampIconDisplay";
import { AGREEMENT_SECTIONS, AGREEMENT_TITLE } from "@/lib/agreement";

interface AdminCustomer {
  id: string;
  fullName: string;
  phone: string;
  createdAt: string;
  walletPasses: {
    serialNumber: string;
    currentBalance: number;
    totalRedeemed: number;
  }[];
}

interface AdminBusiness {
  id: string;
  name: string;
  slug: string;
  scannerPin?: string | null;
  status: "PENDING" | "TRIAL" | "ACTIVE" | "SUSPENDED";
  ownerName?: string | null;
  ownerPhone?: string | null;
  leadStatus?: string | null;
  leadNotes?: string | null;
  signerFullName?: string | null;
  signerIdNumber?: string | null;
  signatureText?: string | null;
  agreementVersion?: string | null;
  agreementSignedAt?: string | null;
  agreementIp?: string | null;
  address?: string | null;
  googleReviewUrl?: string | null;
  createdAt: string;
  staffUsers: { id: string; name: string; emailOrPhone: string; plainPassword?: string | null }[];
  programs: {
    id: string;
    name: string;
    rewardTitle: string;
    targetCount: number;
    itemPrice?: number;
    designOptions: { id: string; title: string; isSelected: boolean }[];
  }[];
  customers?: AdminCustomer[];
  _count: {
    customers: number;
    transactions: number;
    staffUsers: number;
    walletPasses?: number;
    pushCampaigns?: number;
  };
}

export default function SuperAdminPage() {
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [businesses, setBusinesses] = useState<AdminBusiness[]>([]);
  const [totals, setTotals] = useState({
    businesses: 0,
    activeBusinesses: 0,
    pending: 0,
    newLeads: 0,
    signedAgreements: 0,
    customers: 0,
    walletPasses: 0,
    transactions: 0,
  });

  const [activeTab, setActiveTab] = useState<"BUSINESSES" | "LEADS">("BUSINESSES");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "PENDING" | "SIGNED" | "ACTIVE" | "SUSPENDED">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [leadNotesDraft, setLeadNotesDraft] = useState<Record<string, string>>({});

  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [designTitle, setDesignTitle] = useState("");
  const [bgColor, setBgColor] = useState("#14243B");
  const [accentColor, setAccentColor] = useState("#F59E0B");
  const [stampIcon, setStampIcon] = useState("coffee");

  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [resetTarget, setResetTarget] = useState<{ ownerId: string; bizName: string } | null>(null);
  const [newPassword, setNewPassword] = useState("");

  const [dossierBusiness, setDossierBusiness] = useState<AdminBusiness | null>(null);

  const fetchAdmin = async (sec: string) => {
    setError(null);
    const res = await fetch("/api/admin/overview", {
      headers: { "x-admin-secret": sec },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "שגיאה בכניסה");
      return;
    }
    setBusinesses(data.businesses);
    setTotals(data.totals);
    setAuthed(true);
    if (dossierBusiness) {
      const updated = data.businesses.find((b: AdminBusiness) => b.id === dossierBusiness.id);
      if (updated) setDossierBusiness(updated);
    }
  };

  const handleStatusChange = async (businessId: string, status: string) => {
    await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({ action: "updateStatus", businessId, status }),
    });
    await fetchAdmin(secret);
  };

  const handleAddDesign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProgramId) return;
    await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({
        action: "addDesignOption",
        programId: selectedProgramId,
        title: designTitle || "עיצוב מותאם אישית",
        bgColor,
        accentColor,
        stampIcon,
        makeActive: false,
      }),
    });
    setSelectedProgramId(null);
    setDesignTitle("");
    await fetchAdmin(secret);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    const res = await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({
        action: "resetPassword",
        ownerId: resetTarget.ownerId,
        newPassword,
      }),
    });
    if (res.ok) {
      setResetTarget(null);
      setNewPassword("");
      await fetchAdmin(secret);
    }
  };

  const handleUpdateLead = async (businessId: string, leadStatus: string, leadNotes?: string) => {
    await fetch("/api/admin/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({
        action: "updateLead",
        businessId,
        leadStatus,
        leadNotes,
      }),
    });
    await fetchAdmin(secret);
  };

  const toWhatsappLink = (phone?: string | null, ownerName?: string | null, bizName?: string) => {
    if (!phone) return "#";
    const digits = phone.replace(/\D/g, "");
    const intl = digits.startsWith("0") ? `972${digits.slice(1)}` : digits;
    const text = encodeURIComponent(
      `היי ${ownerName || ""}! כאן איתי מ-ComeBack. ראיתי שנרשמתם עם העסק "${bizName || ""}" — אשמח לעזור להפעיל לכם את המועדון!`
    );
    return `https://wa.me/${intl}?text=${text}`;
  };

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] px-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchAdmin(secret);
          }}
          className="w-full max-w-sm space-y-4 rounded-3xl border border-white/10 bg-[#12151D] p-7"
        >
          <div className="text-center">
            <ShieldAlert className="mx-auto mb-2 h-9 w-9 text-amber-300" />
            <h1 className="text-xl font-extrabold text-white">דשבורד מנהל המערכת</h1>
            <p className="text-xs text-slate-400">ניהול עסקים, לידים, הסכמים חתומים ולקוחות</p>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-3 right-3 h-4 w-4 text-slate-500" />
            <input
              type="password"
              required
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="סיסמת מנהל מערכת"
              dir="ltr"
              className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-9 pl-3 text-sm text-white"
            />
          </div>
          {error && <div className="text-xs text-red-300">{error}</div>}
          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-sm font-extrabold text-[#0B0D12]"
          >
            כניסה למרכז הבקרה
          </button>
        </form>
      </div>
    );
  }

  const q = searchQuery.trim().toLowerCase();
  const matchesSearch = (b: AdminBusiness) => {
    if (!q) return true;
    const owner = b.staffUsers[0];
    return (
      b.name.toLowerCase().includes(q) ||
      (b.ownerName || "").toLowerCase().includes(q) ||
      (b.ownerPhone || "").toLowerCase().includes(q) ||
      (b.signerFullName || "").toLowerCase().includes(q) ||
      (b.signerIdNumber || "").toLowerCase().includes(q) ||
      (owner?.emailOrPhone || "").toLowerCase().includes(q)
    );
  };

  const filteredBusinesses = businesses.filter((b) => {
    if (!matchesSearch(b)) return false;
    if (filterStatus === "ALL") return true;
    if (filterStatus === "SIGNED") return Boolean(b.agreementSignedAt);
    return b.status === filterStatus;
  });

  const filteredLeads = businesses.filter(matchesSearch);

  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-white sm:text-3xl">מרכז בקרה למנהל · ComeBack</h1>
            <p className="text-xs text-slate-400">
              תיקי עסקים מלאים, הסכמים חתומים בענן, תעודות זהות, לידים ולקוחות מועדון
            </p>
          </div>
          <Link
            href="/"
            className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/20"
          >
            חזרה לאתר
          </Link>
        </div>

        {/* Motivational Global Hero Counter */}
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-l from-amber-400/15 via-[#141824] to-emerald-500/10 p-6 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                מדד צמיחה ארצי · כל העסקים יחד
              </div>
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-5xl font-black tracking-tight text-white sm:text-6xl">
                  {totals.customers.toLocaleString("he-IL")}
                </span>
                <span className="text-base font-bold text-amber-200 sm:text-lg">
                  לקוחות עם כרטיס ניקוב דיגיטלי בפעולה!
                </span>
              </div>
              <p className="text-xs text-slate-300">
                מתוכם {totals.walletPasses.toLocaleString("he-IL")} כרטיסי ארנק פעילים שביצעו{" "}
                <strong className="text-emerald-300">{totals.transactions.toLocaleString("he-IL")}</strong>{" "}
                ניקובים ומימושים בכל העסקים ב-ComeBack.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
                <Users className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-white/10 bg-[#12151D] p-4">
            <div className="text-xs text-slate-400">סה&quot;כ בתי עסק</div>
            <div className="mt-1 text-3xl font-black text-white">{totals.businesses}</div>
            <div className="mt-0.5 text-[11px] text-emerald-400">{totals.activeBusinesses} פעילים</div>
          </div>
          <div className="rounded-2xl border border-orange-400/30 bg-orange-400/10 p-4">
            <div className="text-xs text-orange-200">ממתינים לאישור</div>
            <div className="mt-1 text-3xl font-black text-orange-300">{totals.pending}</div>
            <div className="mt-0.5 text-[11px] text-orange-200/70">דורשים הפעלה</div>
          </div>
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4">
            <div className="text-xs text-emerald-200">לידים חדשים לחזרה</div>
            <div className="mt-1 text-3xl font-black text-emerald-300">{totals.newLeads}</div>
            <div className="mt-0.5 text-[11px] text-emerald-200/70">הרשמות חדשות</div>
          </div>
          <div className="rounded-2xl border border-sky-400/30 bg-sky-400/10 p-4">
            <div className="text-xs text-sky-200">הסכמים חתומים בענן</div>
            <div className="mt-1 text-3xl font-black text-sky-300">{totals.signedAgreements}</div>
            <div className="mt-0.5 text-[11px] text-sky-200/70">כולל ת״ז ו-IP</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#12151D] p-4">
            <div className="text-xs text-slate-400">סה&quot;כ ניקובים ומימושים</div>
            <div className="mt-1 text-3xl font-black text-amber-300">
              {totals.transactions.toLocaleString("he-IL")}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">בכל המערכת</div>
          </div>
        </div>

        {/* Search + Main Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("BUSINESSES")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold transition ${
                activeTab === "BUSINESSES"
                  ? "bg-amber-400 text-[#0B0D12]"
                  : "border border-white/10 bg-[#12151D] text-slate-300 hover:border-white/25"
              }`}
            >
              <Building2 className="h-4 w-4" />
              תיקי עסקים והסכמים ({businesses.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("LEADS")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold transition ${
                activeTab === "LEADS"
                  ? "bg-emerald-400 text-[#0B0D12]"
                  : "border border-white/10 bg-[#12151D] text-slate-300 hover:border-white/25"
              }`}
            >
              <UserCheck className="h-4 w-4" />
              לידים לחזרה ({businesses.length})
              {totals.newLeads > 0 && (
                <span className="rounded-full bg-[#0B0D12]/80 px-2 py-0.5 text-xs text-emerald-300">
                  {totals.newLeads} חדשים
                </span>
              )}
            </button>
          </div>

          <div className="relative min-w-[260px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute top-3 right-3.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חפש עסק, שם, טלפון, אימייל או ת״ז..."
              className="w-full rounded-2xl border border-white/10 bg-[#12151D] py-2.5 pr-10 pl-3.5 text-xs text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        {/* LEADS TAB */}
        {activeTab === "LEADS" && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-white">לידים שנרשמו באתר — לחזרה טלפונית / וואטסאפ</h2>
              <p className="text-xs text-slate-400">
                כל בעל עסק שנרשם משאיר שם מלא, טלפון ות״ז בהסכם. אפשר לחייג, לשלוח וואטסאפ או לאשר ישירות.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {filteredLeads.map((b) => {
                const owner = b.staffUsers[0];
                const displayName = b.signerFullName || b.ownerName || owner?.name || "בעל עסק";
                const displayPhone = b.ownerPhone || "";
                const currentLeadStatus = b.leadStatus || "NEW";
                const noteVal = leadNotesDraft[b.id] ?? b.leadNotes ?? "";
                const leadBadgeColor =
                  currentLeadStatus === "NEW"
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/30"
                    : currentLeadStatus === "CONTACTED"
                    ? "bg-sky-500/20 text-sky-300 border-sky-400/30"
                    : currentLeadStatus === "CONVERTED"
                    ? "bg-amber-500/20 text-amber-300 border-amber-400/30"
                    : "bg-slate-500/20 text-slate-300 border-slate-400/30";

                return (
                  <div
                    key={b.id}
                    className="flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#12151D] p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-extrabold text-white">{displayName}</h3>
                          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${leadBadgeColor}`}>
                            {currentLeadStatus === "NEW"
                              ? "ליד חדש"
                              : currentLeadStatus === "CONTACTED"
                              ? "נוצר קשר"
                              : currentLeadStatus === "CONVERTED"
                              ? "נסגר והופעל"
                              : "ארכיון"}
                          </span>
                          {b.agreementSignedAt ? (
                            <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] font-bold text-sky-300">
                              חתם הסכם ✓
                            </span>
                          ) : (
                            <span className="rounded-full bg-orange-500/15 px-2 py-0.5 text-[11px] font-bold text-orange-300">
                              טרם חתם
                            </span>
                          )}
                        </div>
                        <div className="mt-1 text-sm font-bold text-amber-300">{b.name}</div>
                        <div className="mt-0.5 text-xs text-slate-400">
                          נרשם ב-{new Date(b.createdAt).toLocaleString("he-IL")} · חשבון:{" "}
                          <span className="font-bold text-slate-200">{b.status}</span>
                        </div>
                      </div>

                      {b.status === "PENDING" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, "ACTIVE")}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-400"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          אשר עסק
                        </button>
                      )}
                    </div>

                    <div className="grid gap-1.5 rounded-2xl border border-white/5 bg-[#0B0D12] p-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">טלפון לחזרה:</span>
                        <span className="font-mono font-bold text-white" dir="ltr">
                          {displayPhone || "לא הוזן"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">תעודת זהות:</span>
                        <span className="font-mono text-slate-200" dir="ltr">
                          {b.signerIdNumber || "טרם הוזנה"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">אימייל התחברות:</span>
                        <span className="font-mono text-slate-300" dir="ltr">
                          {owner?.emailOrPhone || "-"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {displayPhone && (
                        <>
                          <a
                            href={`tel:${displayPhone}`}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/10"
                          >
                            <Phone className="h-3.5 w-3.5 text-amber-300" />
                            חייג עכשיו
                          </a>
                          <a
                            href={toWhatsappLink(displayPhone, displayName, b.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-400"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            וואטסאפ
                          </a>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setDossierBusiness(b)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/20"
                      >
                        <FolderOpen className="h-3.5 w-3.5" />
                        תיק עסק מלא
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-white/5 pt-3">
                      <select
                        value={currentLeadStatus}
                        onChange={(e) => handleUpdateLead(b.id, e.target.value, noteVal)}
                        className="rounded-xl border border-white/15 bg-[#0B0D12] px-3 py-2 text-xs text-white"
                      >
                        <option value="NEW">ליד חדש</option>
                        <option value="CONTACTED">נוצר קשר</option>
                        <option value="CONVERTED">נסגר והופעל</option>
                        <option value="ARCHIVED">ארכיון</option>
                      </select>
                      <input
                        type="text"
                        value={noteVal}
                        onChange={(e) => setLeadNotesDraft((p) => ({ ...p, [b.id]: e.target.value }))}
                        placeholder="הערה על השיחה..."
                        className="min-w-[140px] flex-1 rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-xs text-white placeholder:text-slate-600"
                      />
                      <button
                        type="button"
                        onClick={() => handleUpdateLead(b.id, currentLeadStatus, noteVal)}
                        className="cursor-pointer rounded-xl bg-amber-400/15 px-3 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/25"
                      >
                        שמור
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* BUSINESSES TAB */}
        {activeTab === "BUSINESSES" && (
          <>
            <div className="flex flex-wrap gap-2">
              {[
                { key: "ALL", label: `הכל (${businesses.length})` },
                { key: "PENDING", label: `ממתינים לאישור (${totals.pending})` },
                { key: "SIGNED", label: `חתמו הסכם (${totals.signedAgreements})` },
                { key: "ACTIVE", label: "פעילים" },
                { key: "SUSPENDED", label: "מוקפאים" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterStatus(tab.key as typeof filterStatus)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                    filterStatus === tab.key
                      ? "bg-amber-400 text-[#0B0D12]"
                      : "border border-white/10 bg-[#12151D] text-slate-300 hover:border-white/25"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs text-slate-400">
                      <th className="pb-3">בית העסק</th>
                      <th className="pb-3">בעל העסק · טלפון · סיסמה</th>
                      <th className="pb-3">הסכם ות״ז</th>
                      <th className="pb-3">לקוחות וניקובים</th>
                      <th className="pb-3">אישור וסטטוס</th>
                      <th className="pb-3">פעולות</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredBusinesses.map((b) => {
                      const prog = b.programs[0];
                      const owner = b.staffUsers[0];
                      const displayName = b.signerFullName || b.ownerName || owner?.name || "-";
                      const estRevenue = (prog?.itemPrice || 0) * b._count.transactions;

                      return (
                        <tr key={b.id} className="align-top">
                          <td className="py-4">
                            <div className="font-extrabold text-white">{b.name}</div>
                            <div className="font-mono text-[11px] text-slate-500">
                              /{b.slug} · PIN: <span className="text-amber-300">{b.scannerPin || "-"}</span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-slate-500">
                              {new Date(b.createdAt).toLocaleDateString("he-IL")}
                            </div>
                          </td>

                          <td className="py-4 text-xs text-slate-300">
                            <div className="font-bold text-white">{displayName}</div>
                            {b.ownerPhone && (
                              <div className="mt-0.5 flex items-center gap-2 font-mono text-emerald-300">
                                <span dir="ltr">{b.ownerPhone}</span>
                                <a
                                  href={toWhatsappLink(b.ownerPhone, displayName, b.name)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/30"
                                >
                                  וואטסאפ
                                </a>
                              </div>
                            )}
                            <div className="mt-0.5 font-mono text-[11px] text-slate-400" dir="ltr">
                              {owner?.emailOrPhone || "-"}
                            </div>
                            {owner && (
                              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                                <span className="font-mono text-amber-300" dir="ltr">
                                  {owner.plainPassword
                                    ? visiblePasswords[b.id]
                                      ? owner.plainPassword
                                      : "••••••••"
                                    : "החלף סיסמה לצפייה"}
                                </span>
                                {owner.plainPassword && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setVisiblePasswords((p) => ({ ...p, [b.id]: !p[b.id] }))
                                    }
                                    className="cursor-pointer text-slate-400 hover:text-white"
                                    title="הצג/הסתר סיסמה"
                                  >
                                    {visiblePasswords[b.id] ? (
                                      <EyeOff className="h-3.5 w-3.5" />
                                    ) : (
                                      <Eye className="h-3.5 w-3.5" />
                                    )}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setResetTarget({ ownerId: owner.id, bizName: b.name });
                                    setNewPassword("");
                                  }}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white hover:bg-white/20"
                                >
                                  <KeyRound className="h-3 w-3" />
                                  החלף
                                </button>
                              </div>
                            )}
                          </td>

                          <td className="py-4 text-xs">
                            {b.agreementSignedAt ? (
                              <div className="space-y-1">
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                                  <FileSignature className="h-3 w-3" />
                                  חתום בענן
                                </span>
                                <div className="font-mono text-[11px] text-slate-300" dir="ltr">
                                  ת״ז: {b.signerIdNumber}
                                </div>
                                <div className="text-[10px] text-slate-500">
                                  {new Date(b.agreementSignedAt).toLocaleDateString("he-IL")}
                                </div>
                              </div>
                            ) : (
                              <span className="inline-flex rounded-full bg-orange-500/15 px-2.5 py-0.5 text-[11px] font-bold text-orange-300">
                                טרם נחתם
                              </span>
                            )}
                          </td>

                          <td className="py-4 text-xs text-slate-300">
                            <div className="font-bold text-white">
                              {b._count.customers} לקוחות · {b._count.transactions} ניקובים
                            </div>
                            {estRevenue > 0 && (
                              <div className="mt-0.5 text-[11px] text-emerald-300">
                                ~{estRevenue.toLocaleString("he-IL")} ₪ מחזור מתועד
                              </div>
                            )}
                          </td>

                          <td className="py-4">
                            <div className="flex flex-wrap items-center gap-2">
                              {b.status === "PENDING" && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleStatusChange(b.id, "ACTIVE")}
                                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-500 px-2.5 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-400"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    אשר
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleStatusChange(b.id, "SUSPENDED")}
                                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-400/40 bg-red-500/10 px-2 py-1.5 text-xs font-bold text-red-300 hover:bg-red-500/20"
                                  >
                                    <XCircle className="h-3.5 w-3.5" />
                                  </button>
                                </>
                              )}
                              <select
                                value={b.status}
                                onChange={(e) => handleStatusChange(b.id, e.target.value)}
                                className="rounded-lg border border-white/15 bg-[#0B0D12] px-2.5 py-1 text-xs text-white"
                              >
                                <option value="PENDING">PENDING (ממתין)</option>
                                <option value="TRIAL">TRIAL (ניסיון)</option>
                                <option value="ACTIVE">ACTIVE (מאושר)</option>
                                <option value="SUSPENDED">SUSPENDED (מוקפא)</option>
                              </select>
                            </div>
                          </td>

                          <td className="py-4">
                            <div className="flex flex-col gap-1.5">
                              <button
                                type="button"
                                onClick={() => setDossierBusiness(b)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs font-bold text-sky-300 hover:bg-sky-500/25"
                              >
                                <FolderOpen className="h-3.5 w-3.5" />
                                תיק עסק והסכם
                              </button>
                              {prog && (
                                <button
                                  type="button"
                                  onClick={() => setSelectedProgramId(prog.id)}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-400/15 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-400/25"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                  עיצוב ({prog.designOptions.length})
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Reset Password Panel */}
        {resetTarget && (
          <form
            onSubmit={handleResetPassword}
            className="space-y-3 rounded-3xl border border-sky-400/40 bg-[#12151D] p-6"
          >
            <div className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-sky-300" />
              <h3 className="text-base font-extrabold text-white">
                החלפת סיסמה עבור: {resetTarget.bizName}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="הזן סיסמה חדשה (מינימום 6 תווים)"
                dir="ltr"
                className="min-w-[240px] flex-1 rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-sky-400 px-5 py-2 text-xs font-extrabold text-[#0B0D12]"
              >
                שמור סיסמה חדשה
              </button>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300"
              >
                ביטול
              </button>
            </div>
          </form>
        )}

        {/* Add Custom Design Option Panel */}
        {selectedProgramId && (
          <form
            onSubmit={handleAddDesign}
            className="space-y-4 rounded-3xl border border-amber-400/40 bg-[#12151D] p-6"
          >
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-amber-300" />
              <h3 className="text-lg font-extrabold text-white">הוספת אופציית עיצוב לעסק</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <input
                type="text"
                required
                value={designTitle}
                onChange={(e) => setDesignTitle(e.target.value)}
                placeholder="שם האופציה (למשל: יוקרתי כחול)"
                className="rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-sm text-white sm:col-span-2"
              />
              <div className="flex items-center gap-2 text-xs">
                <span>רקע:</span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-9 w-14 cursor-pointer rounded bg-transparent"
                />
                <span>הדגשה:</span>
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-9 w-14 cursor-pointer rounded bg-transparent"
                />
              </div>
              <select
                value={stampIcon}
                onChange={(e) => setStampIcon(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-sm text-white"
              >
                {STAMP_ICON_OPTIONS.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-amber-400 px-5 py-2 text-xs font-extrabold text-[#0B0D12]"
              >
                שמור ושלח לעסק
              </button>
              <button
                type="button"
                onClick={() => setSelectedProgramId(null)}
                className="cursor-pointer rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300"
              >
                ביטול
              </button>
            </div>
          </form>
        )}

        {/* Full Business Dossier & Signed Agreement Modal */}
        {dossierBusiness && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#12151D] p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-bold text-amber-300">תיק עסק מלא שמור בענן</div>
                  <h2 className="text-2xl font-black text-white">{dossierBusiness.name}</h2>
                  <p className="text-xs text-slate-400">
                    סטטוס: {dossierBusiness.status} · קוד סורק: {dossierBusiness.scannerPin || "-"} · נרשם:{" "}
                    {new Date(dossierBusiness.createdAt).toLocaleString("he-IL")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white hover:bg-white/10"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    הדפס / PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setDossierBusiness(null)}
                    className="cursor-pointer rounded-xl bg-white/10 p-2 text-slate-300 hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Owner + Business Details */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0B0D12] p-4 text-xs">
                  <div className="font-extrabold text-amber-300">פרטי בעל העסק</div>
                  <div>
                    שם מלא:{" "}
                    <strong className="text-white">
                      {dossierBusiness.signerFullName ||
                        dossierBusiness.ownerName ||
                        dossierBusiness.staffUsers[0]?.name ||
                        "-"}
                    </strong>
                  </div>
                  <div>
                    תעודת זהות:{" "}
                    <strong className="font-mono text-white" dir="ltr">
                      {dossierBusiness.signerIdNumber || "טרם הוזנה"}
                    </strong>
                  </div>
                  <div>
                    טלפון:{" "}
                    <strong className="font-mono text-emerald-300" dir="ltr">
                      {dossierBusiness.ownerPhone || "-"}
                    </strong>
                  </div>
                  <div>
                    אימייל:{" "}
                    <strong className="font-mono text-slate-200" dir="ltr">
                      {dossierBusiness.staffUsers[0]?.emailOrPhone || "-"}
                    </strong>
                  </div>
                  <div>
                    כתובת: <strong className="text-slate-200">{dossierBusiness.address || "לא הוזנה"}</strong>
                  </div>
                </div>

                <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0B0D12] p-4 text-xs">
                  <div className="font-extrabold text-emerald-300">נתוני מועדון ולקוחות</div>
                  <div>
                    הטבה: <strong className="text-white">{dossierBusiness.programs[0]?.rewardTitle || "-"}</strong>
                  </div>
                  <div>
                    יעד ניקובים:{" "}
                    <strong className="text-white">{dossierBusiness.programs[0]?.targetCount || 10}</strong> · מחיר
                    מוצר:{" "}
                    <strong className="text-white">{dossierBusiness.programs[0]?.itemPrice || 0} ₪</strong>
                  </div>
                  <div>
                    סה&quot;כ לקוחות עם כרטיס:{" "}
                    <strong className="text-amber-300">{dossierBusiness._count.customers}</strong>
                  </div>
                  <div>
                    סה&quot;כ ניקובים ומימושים:{" "}
                    <strong className="text-emerald-300">{dossierBusiness._count.transactions}</strong>
                  </div>
                  <div>
                    ביקורות גוגל:{" "}
                    <strong className="text-sky-300">
                      {dossierBusiness.googleReviewUrl ? "מוגדר ✓" : "לא הוגדר"}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Signed Agreement Section */}
              <div className="mt-5 rounded-2xl border border-sky-400/25 bg-[#0B0D12] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <FileSignature className="h-5 w-5 text-sky-300" />
                    <h3 className="text-sm font-extrabold text-white">{AGREEMENT_TITLE}</h3>
                  </div>
                  {dossierBusiness.agreementSignedAt ? (
                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                      חתום ומאומת בענן ✓
                    </span>
                  ) : (
                    <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-300">
                      טרם נחתם על ידי העסק
                    </span>
                  )}
                </div>

                {dossierBusiness.agreementSignedAt && (
                  <div className="mt-3 grid gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3 text-xs sm:grid-cols-2">
                    <div>
                      חותם: <strong className="text-white">{dossierBusiness.signerFullName}</strong>
                    </div>
                    <div>
                      ת״ז:{" "}
                      <strong className="font-mono text-white" dir="ltr">
                        {dossierBusiness.signerIdNumber}
                      </strong>
                    </div>
                    <div>
                      חתימה דיגיטלית:{" "}
                      <strong className="font-bold text-amber-300">{dossierBusiness.signatureText}</strong>
                    </div>
                    <div>
                      תאריך ושעה:{" "}
                      <strong className="text-slate-200">
                        {new Date(dossierBusiness.agreementSignedAt).toLocaleString("he-IL")}
                      </strong>
                    </div>
                    <div>
                      כתובת IP:{" "}
                      <strong className="font-mono text-slate-300" dir="ltr">
                        {dossierBusiness.agreementIp || "-"}
                      </strong>
                    </div>
                    <div>
                      גרסה: <strong className="font-mono text-slate-300">{dossierBusiness.agreementVersion}</strong>
                    </div>
                  </div>
                )}

                <div className="mt-4 max-h-60 space-y-3 overflow-y-auto pl-2 text-xs text-slate-400">
                  {AGREEMENT_SECTIONS.map((sec) => (
                    <div key={sec.title}>
                      <div className="font-bold text-slate-200">{sec.title}</div>
                      <ul className="list-disc space-y-1 pr-4">
                        {sec.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customers List of this Business */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#0B0D12] p-5">
                <h3 className="mb-3 text-sm font-extrabold text-white">
                  לקוחות העסק ({dossierBusiness._count.customers})
                </h3>
                {!dossierBusiness.customers || dossierBusiness.customers.length === 0 ? (
                  <p className="text-xs text-slate-500">עדיין אין לקוחות רשומים לעסק זה.</p>
                ) : (
                  <div className="max-h-60 overflow-y-auto">
                    <table className="w-full text-right text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-slate-400">
                          <th className="pb-2">שם לקוח</th>
                          <th className="pb-2">טלפון</th>
                          <th className="pb-2">מספר כרטיס</th>
                          <th className="pb-2">חותמות</th>
                          <th className="pb-2">הצטרפות</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {dossierBusiness.customers.map((c) => {
                          const pass = c.walletPasses[0];
                          return (
                            <tr key={c.id}>
                              <td className="py-2 font-bold text-white">{c.fullName}</td>
                              <td className="py-2 font-mono text-slate-300" dir="ltr">
                                {c.phone}
                              </td>
                              <td className="py-2 font-mono text-slate-400">{pass?.serialNumber || "-"}</td>
                              <td className="py-2 text-amber-300">
                                {pass ? `${pass.currentBalance} (מימושים: ${pass.totalRedeemed})` : "-"}
                              </td>
                              <td className="py-2 text-slate-500">
                                {new Date(c.createdAt).toLocaleDateString("he-IL")}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
