"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  MessageCircle,
  Palette,
  Phone,
  Plus,
  ShieldAlert,
  UserCheck,
  XCircle,
} from "lucide-react";
import { STAMP_ICON_OPTIONS } from "@/components/StampIconDisplay";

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
  createdAt: string;
  staffUsers: { id: string; name: string; emailOrPhone: string; plainPassword?: string | null }[];
  programs: {
    id: string;
    rewardTitle: string;
    targetCount: number;
    designOptions: { id: string; title: string; isSelected: boolean }[];
  }[];
  _count: { customers: number; transactions: number; staffUsers: number };
}

export default function SuperAdminPage() {
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [businesses, setBusinesses] = useState<AdminBusiness[]>([]);
  const [totals, setTotals] = useState({
    businesses: 0,
    pending: 0,
    newLeads: 0,
    customers: 0,
    transactions: 0,
  });
  const [activeTab, setActiveTab] = useState<"LEADS" | "BUSINESSES">("LEADS");
  const [filterStatus, setFilterStatus] = useState<"ALL" | "PENDING" | "ACTIVE" | "SUSPENDED">("ALL");
  const [leadNotesDraft, setLeadNotesDraft] = useState<Record<string, string>>({});

  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [designTitle, setDesignTitle] = useState("");
  const [bgColor, setBgColor] = useState("#14243B");
  const [accentColor, setAccentColor] = useState("#F59E0B");
  const [stampIcon, setStampIcon] = useState("coffee");

  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [resetTarget, setResetTarget] = useState<{ ownerId: string; bizName: string } | null>(null);
  const [newPassword, setNewPassword] = useState("");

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
            <p className="text-xs text-slate-400">אישור בעלי עסקים וניהול פלטפורמת ComeBack</p>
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
            כניסה
          </button>
        </form>
      </div>
    );
  }

  const filteredBusinesses = businesses.filter((b) => {
    if (filterStatus === "ALL") return true;
    return b.status === filterStatus;
  });

  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">דשבורד מנהל · ComeBack</h1>
            <p className="text-xs text-slate-400">צפייה בכל בעלי העסקים, אישור הצטרפות וניהול מנויים</p>
          </div>
          <Link href="/" className="text-xs text-amber-300 hover:underline">
            חזרה לאתר
          </Link>
        </div>

        {/* Totals */}
        <div className="grid gap-4 sm:grid-cols-5">
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5">
            <div className="text-xs text-emerald-200">לידים חדשים לחזרה</div>
            <div className="mt-1 text-3xl font-black text-emerald-300">{totals.newLeads}</div>
          </div>
          <div className="rounded-2xl border border-orange-400/30 bg-orange-400/10 p-5">
            <div className="text-xs text-orange-200">ממתינים לאישור</div>
            <div className="mt-1 text-3xl font-black text-orange-300">{totals.pending}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#12151D] p-5">
            <div className="text-xs text-slate-400">סה&quot;כ עסקים</div>
            <div className="mt-1 text-3xl font-black text-white">{totals.businesses}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#12151D] p-5">
            <div className="text-xs text-slate-400">סך לקוחות קצה</div>
            <div className="mt-1 text-3xl font-black text-amber-300">{totals.customers}</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#12151D] p-5">
            <div className="text-xs text-slate-400">סך ניקובים ומימושים</div>
            <div className="mt-1 text-3xl font-black text-emerald-400">{totals.transactions}</div>
          </div>
        </div>

        {/* Main Section Switcher */}
        <div className="flex flex-wrap gap-3 border-b border-white/10 pb-4">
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
            לידים לחזרה מהרשמות ({businesses.length})
            {totals.newLeads > 0 && (
              <span className="rounded-full bg-[#0B0D12]/80 px-2 py-0.5 text-xs text-emerald-300">
                {totals.newLeads} חדשים
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("BUSINESSES")}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold transition ${
              activeTab === "BUSINESSES"
                ? "bg-amber-400 text-[#0B0D12]"
                : "border border-white/10 bg-[#12151D] text-slate-300 hover:border-white/25"
            }`}
          >
            ניהול עסקים ואישורים ({businesses.length})
          </button>
        </div>

        {activeTab === "LEADS" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-white">לידים שנרשמו באתר — לחזרה טלפונית / וואטסאפ</h2>
                <p className="text-xs text-slate-400">
                  כל בעל עסק שנרשם משאיר שם מלא וטלפון. אפשר לחייג, לשלוח וואטסאפ או לאשר ישירות.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {businesses.map((b) => {
                const owner = b.staffUsers[0];
                const displayName = b.ownerName || owner?.name || "בעל עסק";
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
                        </div>
                        <div className="mt-1 text-sm font-bold text-amber-300">{b.name}</div>
                        <div className="mt-0.5 text-xs text-slate-400">
                          נרשם ב-{new Date(b.createdAt).toLocaleString("he-IL")} · סטטוס חשבון:{" "}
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

                    <div className="grid gap-2 rounded-2xl border border-white/5 bg-[#0B0D12] p-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">טלפון לחזרה:</span>
                        <span className="font-mono font-bold text-white" dir="ltr">
                          {displayPhone || "לא הוזן"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">אימייל התחברות:</span>
                        <span className="font-mono text-slate-300" dir="ltr">
                          {owner?.emailOrPhone || "-"}
                        </span>
                      </div>
                    </div>

                    {displayPhone && (
                      <div className="flex flex-wrap gap-2">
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
                          וואטסאפ ללקוח
                        </a>
                      </div>
                    )}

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
                        placeholder="הערה על השיחה (למשל: לחזור מחר ב-11)..."
                        className="min-w-[160px] flex-1 rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-xs text-white placeholder:text-slate-600"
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

        {activeTab === "BUSINESSES" && (
          <>
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { key: "ALL", label: `הכל (${businesses.length})` },
            { key: "PENDING", label: `ממתינים לאישור (${totals.pending})` },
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

        {/* Businesses Table */}
        <div className="rounded-3xl border border-white/10 bg-[#12151D] p-6">
          <h2 className="mb-4 text-lg font-extrabold text-white">בעלי עסקים במערכת</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs text-slate-400">
                  <th className="pb-3">שם העסק</th>
                  <th className="pb-3">בעל העסק (אימייל/טלפון)</th>
                  <th className="pb-3">קוד סורק</th>
                  <th className="pb-3">לקוחות / סריקות</th>
                  <th className="pb-3">אישור וסטטוס</th>
                  <th className="pb-3">עיצוב מותאם</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredBusinesses.map((b) => {
                  const prog = b.programs[0];
                  const owner = b.staffUsers[0];
                  return (
                    <tr key={b.id}>
                      <td className="py-3.5">
                        <div className="font-bold text-white">{b.name}</div>
                        <div className="font-mono text-[11px] text-slate-500">{b.slug}</div>
                      </td>
                      <td className="py-3.5 text-xs text-slate-300" dir="ltr">
                        <div>{owner?.emailOrPhone || "-"}</div>
                        {owner && (
                          <div className="mt-1 flex items-center gap-1.5 text-[11px]">
                            <span className="font-mono text-amber-300">
                              {owner.plainPassword
                                ? visiblePasswords[b.id]
                                  ? owner.plainPassword
                                  : "••••••••"
                                : "סיסמה ישנה (החלף כדי לראות)"}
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
                              החלף סיסמה
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 font-mono text-xs font-bold text-amber-300">
                        {b.scannerPin || "-"}
                      </td>
                      <td className="py-3.5 text-xs text-slate-300">
                        {b._count.customers} לקוחות · {b._count.transactions} ניקובים
                      </td>
                      <td className="py-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {b.status === "PENDING" && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStatusChange(b.id, "ACTIVE")}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-400"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                אשר והפעל
                              </button>
                              <button
                                type="button"
                                onClick={() => handleStatusChange(b.id, "SUSPENDED")}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-400/40 bg-red-500/10 px-2.5 py-1.5 text-xs font-bold text-red-300 hover:bg-red-500/20"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                דחה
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
                      <td className="py-3.5">
                        {prog && (
                          <button
                            type="button"
                            onClick={() => setSelectedProgramId(prog.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-400/15 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-400/25"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            הוסף עיצוב ({prog.designOptions.length})
                          </button>
                        )}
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

        {/* Add Custom Design Option Modal/Panel */}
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
      </div>
    </div>
  );
}
