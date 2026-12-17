"use client";

import { useState } from "react";

function AppleWalletIcon() {
  return (
    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="1" width="26" height="20" rx="4" fill="#2C2C2E" stroke="#52525B" strokeWidth="1" />
      <rect x="3" y="3.5" width="22" height="5" rx="1.5" fill="#3B82F6" />
      <rect x="3" y="6" width="22" height="5" rx="1.5" fill="#F59E0B" />
      <rect x="3" y="8.5" width="22" height="5" rx="1.5" fill="#10B981" />
      <path d="M3 11.5C3 10.67 3.67 10 4.5 10H10.5C11.1 10 11.6 10.8 12.2 11.3C12.7 11.7 13.3 12 14 12C14.7 12 15.3 11.7 15.8 11.3C16.4 10.8 16.9 10 17.5 10H23.5C24.33 10 25 10.67 25 11.5V17.5C25 18.6 24.1 19.5 23 19.5H5C3.9 19.5 3 18.6 3 17.5V11.5Z" fill="#EF4444" />
    </svg>
  );
}

function GoogleWalletIcon() {
  return (
    <svg width="26" height="22" viewBox="0 0 26 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="22" height="10" rx="3" fill="#4285F4" />
      <rect x="2" y="5" width="22" height="10" rx="3" fill="#34A853" />
      <rect x="2" y="8" width="22" height="10" rx="3" fill="#FBBC05" />
      <rect x="2" y="11" width="22" height="9" rx="3" fill="#EA4335" />
    </svg>
  );
}

export function WalletButtons({ serialNumber }: { serialNumber: string }) {
  const [error, setError] = useState<string | null>(null);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  const handleGoogle = async () => {
    setLoadingGoogle(true);
    setError(null);
    try {
      const res = await fetch(`/api/passes/${serialNumber}/google`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "שגיאה ביצירת כרטיס Google Wallet");
      } else if (data.saveUrl) {
        window.open(data.saveUrl, "_blank");
      }
    } catch {
      setError("שגיאת תקשורת מול Google Wallet");
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Official-style Add to Apple Wallet Badge */}
      <a
        href={`/api/passes/${serialNumber}/apple`}
        className="flex w-full items-center justify-center gap-3 rounded-[14px] border border-white/25 bg-black px-5 py-3 text-white shadow-lg transition hover:bg-zinc-900 active:scale-[0.99]"
      >
        <AppleWalletIcon />
        <div className="text-right leading-tight">
          <div className="text-[10px] font-medium text-zinc-300">הוסף ל-</div>
          <div className="text-sm font-bold tracking-tight">Apple Wallet</div>
        </div>
      </a>

      {/* Official-style Add to Google Wallet Badge */}
      <button
        type="button"
        onClick={handleGoogle}
        disabled={loadingGoogle}
        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-zinc-600/70 bg-[#1F1F1F] px-5 py-3 text-white shadow-lg transition hover:bg-[#2A2A2A] active:scale-[0.99] disabled:opacity-60"
      >
        <GoogleWalletIcon />
        <div className="text-right leading-tight">
          <div className="text-[10px] font-medium text-zinc-300">
            {loadingGoogle ? "מכין כרטיס..." : "הוסף ל-"}
          </div>
          <div className="text-sm font-bold tracking-tight">Google Wallet</div>
        </div>
      </button>

      {error && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-center text-xs text-amber-200">
          {error}
        </div>
      )}
    </div>
  );
}
