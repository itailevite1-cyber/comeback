"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Gift, Lock, Phone, Plus, QrCode, Search } from "lucide-react";

interface LookupResult {
  serialNumber: string;
  customerName: string;
  customerPhone: string;
  currentBalance: number;
  targetCount: number;
  rewardTitle: string;
  cycle?: number;
  totalRedeemed: number;
}

export default function ScannerPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [phone, setPhone] = useState("");
  const [scannerPin, setScannerPin] = useState("");
  const [staffLabel, setStaffLabel] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [queryInput, setQueryInput] = useState("");
  const [customerCard, setCustomerCard] = useState<LookupResult | null>(null);
  const [scanMsg, setScanMsg] = useState<string | null>(null);
  const [scanErr, setScanErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const scannerRef = useRef<{ stop: () => Promise<void>; clear: () => void } | null>(null);

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch {
        // ignore if already stopped
      }
      scannerRef.current = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, []);

  const lookupCustomer = async (q: string) => {
    setScanErr(null);
    setScanMsg(null);
    const res = await fetch(`/api/scanner/lookup?q=${encodeURIComponent(q.trim())}`);
    const data = await res.json();
    if (!res.ok) {
      setCustomerCard(null);
      setScanErr(data.error || "לא נמצא כרטיס או לקוח תואם");
      return;
    }
    setCustomerCard(data);
  };

  const startCamera = async () => {
    setScanErr(null);

    if (typeof window !== "undefined" && !window.isSecureContext) {
      setScanErr(
        "המצלמה בדפדפן הטלפון דורשת חיבור מאובטח (HTTPS). אחרי שנעלה ל-Netlify המצלמה תיפתח אוטומטית; בינתיים אפשר לחפש לפי מספר טלפון למטה."
      );
      return;
    }

    await stopCamera();
    setCameraOpen(true);

    // Wait one frame so #qr-reader is visible with non-zero dimensions
    await new Promise((r) => setTimeout(r, 80));

    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const html5QrCode = new Html5Qrcode("qr-reader");
      scannerRef.current = html5QrCode;
      await html5QrCode.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 230, height: 230 } },
        async (decodedText) => {
          setQueryInput(decodedText);
          await stopCamera();
          await lookupCustomer(decodedText);
        },
        () => {}
      );
    } catch {
      setCameraOpen(false);
      setScanErr("לא ניתן להפעיל את המצלמה (בדוק הרשאת מצלמה בדפדפן). אפשר לחפש לפי טלפון למטה.");
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/scanner/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, scannerPin }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || "שגיאה בכניסה");
      return;
    }
    setStaffLabel(`${data.businessName} · ${data.staffName}`);
    setLoggedIn(true);
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    await lookupCustomer(queryInput);
  };

  const handleTransact = async (action: "EARN" | "REDEEM") => {
    if (!customerCard) return;
    setBusy(true);
    setScanErr(null);
    setScanMsg(null);
    const idempotencyKey =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `tx-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const res = await fetch("/api/scanner/transact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serialNumber: customerCard.serialNumber,
        action,
        amount: 1,
        idempotencyKey,
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setScanErr(data.error || "שגיאה בפעולה");
      return;
    }
    setCustomerCard((prev) => (prev ? { ...prev, currentBalance: data.currentBalance } : null));
    setScanMsg(
      action === "EARN"
        ? `נוסף ניקוב בהצלחה! יתרה חדשה: ${data.currentBalance} / ${data.targetCount}`
        : "ההטבה מומשה בהצלחה!"
    );
  };

  if (!loggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm space-y-4 rounded-3xl border border-white/10 bg-[#12151D] p-7"
        >
          <div className="text-center">
            <QrCode className="mx-auto mb-2 h-9 w-9 text-amber-300" />
            <h1 className="text-xl font-extrabold text-white">סורק עובדים</h1>
            <p className="text-xs text-slate-400">התחברו עם מספר הטלפון שלכם וקוד העסק (4 ספרות)</p>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-300">מספר טלפון של העובד</label>
            <div className="relative">
              <Phone className="pointer-events-none absolute top-3 right-3 h-4 w-4 text-slate-500" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="050-0000000"
                dir="ltr"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-9 pl-3 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-300">קוד עסק (4 ספרות)</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-3 right-3 h-4 w-4 text-slate-500" />
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                required
                value={scannerPin}
                onChange={(e) => setScannerPin(e.target.value)}
                placeholder="1234"
                dir="ltr"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-2.5 pr-9 pl-3 text-center font-mono text-base tracking-[0.4em] text-white"
              />
            </div>
          </div>

          {authError && (
            <div className="rounded-xl bg-red-500/15 px-3 py-2 text-xs text-red-200">{authError}</div>
          )}

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-sm font-extrabold text-[#0B0D12]"
          >
            כניסה לסורק
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-8">
      <div className="mx-auto max-w-md space-y-5">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#12151D] px-4 py-3">
          <span className="text-xs font-bold text-amber-300">{staffLabel}</span>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setLoggedIn(false);
            }}
            className="cursor-pointer text-xs text-slate-400 hover:text-white"
          >
            החלף עובד
          </button>
        </div>

        {/* Camera QR Button */}
        <div>
          {!cameraOpen ? (
            <button
              type="button"
              onClick={startCamera}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 py-4 text-base font-extrabold text-[#0B0D12] shadow-lg shadow-amber-400/20 hover:bg-amber-300"
            >
              <Camera className="h-5 w-5" />
              סרוק QR של לקוח במצלמה
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 py-3 text-sm font-bold text-white"
            >
              <CameraOff className="h-4 w-4" />
              סגור מצלמה
            </button>
          )}
          <div
            id="qr-reader"
            className={`mt-3 overflow-hidden rounded-2xl border border-white/15 bg-black ${
              cameraOpen ? "min-h-[260px]" : "hidden"
            }`}
          />
        </div>

        {/* Search by Phone or Serial */}
        <form onSubmit={handleLookup} className="flex gap-2">
          <input
            type="text"
            required
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="חפש לפי טלפון (050...) או קוד כרטיס"
            className="flex-1 rounded-xl border border-white/10 bg-[#12151D] px-4 py-3 text-sm text-white placeholder:text-slate-500"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white hover:bg-white/10"
          >
            <Search className="h-4 w-4" />
            חפש
          </button>
        </form>

        {scanErr && (
          <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-3.5 text-xs text-red-200">
            {scanErr}
          </div>
        )}
        {scanMsg && (
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
            {scanMsg}
          </div>
        )}

        {customerCard && (
          <div className="space-y-4 rounded-3xl border border-white/10 bg-[#12151D] p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-extrabold text-white">{customerCard.customerName}</div>
                <div className="font-mono text-xs text-slate-400" dir="ltr">
                  {customerCard.customerPhone} · {customerCard.serialNumber}
                </div>
              </div>
              <div className="text-left">
                <div className="text-xs text-slate-400">יתרה</div>
                <div className="text-2xl font-black text-amber-300">
                  {customerCard.currentBalance} / {customerCard.targetCount}
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400">
              מתנה לסיבוב {customerCard.cycle ?? 1}:{" "}
              <strong className="text-white">{customerCard.rewardTitle}</strong>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleTransact("EARN")}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 py-4 text-sm font-extrabold text-[#0B0D12] hover:bg-amber-300 disabled:opacity-60"
              >
                <Plus className="h-5 w-5" />
                +1 ניקוב
              </button>

              <button
                type="button"
                disabled={busy || customerCard.currentBalance < customerCard.targetCount}
                onClick={() => handleTransact("REDEEM")}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-4 text-sm font-extrabold text-white hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Gift className="h-5 w-5" />
                מימוש הטבה
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
