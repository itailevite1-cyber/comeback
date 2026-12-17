"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Accessibility, Cookie, RotateCcw, X } from "lucide-react";

export function ComplianceWidgets() {
  const [a11yOpen, setA11yOpen] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [highlightLinks, setHighlightLinks] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const [cookieChoice, setCookieChoice] = useState<string | null>("loaded");

  useEffect(() => {
    const saved = localStorage.getItem("comeback_cookie_consent");
    setCookieChoice(saved);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.style.fontSize = `${fontScale}%`;
    html.classList.toggle("a11y-high-contrast", highContrast);
    html.classList.toggle("a11y-highlight-links", highlightLinks);
    html.classList.toggle("a11y-reduce-motion", reduceMotion);
  }, [fontScale, highContrast, highlightLinks, reduceMotion]);

  const resetA11y = () => {
    setFontScale(100);
    setHighContrast(false);
    setHighlightLinks(false);
    setReduceMotion(false);
  };

  const acceptCookies = (mode: "all" | "essential") => {
    localStorage.setItem("comeback_cookie_consent", mode);
    setCookieChoice(mode);
  };

  return (
    <>
      {/* Global Accessibility CSS helpers */}
      <style jsx global>{`
        html.a11y-high-contrast {
          filter: contrast(1.25);
        }
        html.a11y-highlight-links a {
          text-decoration: underline !important;
          outline: 1px dashed #fbbf24 !important;
          outline-offset: 2px;
        }
        html.a11y-reduce-motion *,
        html.a11y-reduce-motion *::before,
        html.a11y-reduce-motion *::after {
          animation-duration: 0.001ms !important;
          transition-duration: 0.001ms !important;
        }
      `}</style>

      {/* Floating Accessibility Button (Bottom Right in RTL) */}
      <div className="fixed right-5 bottom-5 z-50">
        {a11yOpen && (
          <div className="mb-3 w-72 rounded-2xl border border-white/20 bg-[#12151D] p-4 text-right text-slate-100 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-sm font-extrabold text-white">תפריט נגישות</span>
              <button
                type="button"
                aria-label="סגור תפריט נגישות"
                onClick={() => setA11yOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                <span>גודל טקסט ({fontScale}%)</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.max(90, s - 10))}
                    className="cursor-pointer rounded-lg border border-white/15 px-2 py-0.5 font-bold hover:bg-white/10"
                  >
                    א-
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.min(130, s + 10))}
                    className="cursor-pointer rounded-lg border border-white/15 px-2 py-0.5 font-bold hover:bg-white/10"
                  >
                    א+
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setHighContrast((v) => !v)}
                className={`w-full cursor-pointer rounded-xl px-3 py-2 text-right font-semibold transition ${
                  highContrast ? "bg-amber-400 text-[#0B0D12]" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                ניגודיות גבוהה
              </button>

              <button
                type="button"
                onClick={() => setHighlightLinks((v) => !v)}
                className={`w-full cursor-pointer rounded-xl px-3 py-2 text-right font-semibold transition ${
                  highlightLinks ? "bg-amber-400 text-[#0B0D12]" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                הדגשת קישורים
              </button>

              <button
                type="button"
                onClick={() => setReduceMotion((v) => !v)}
                className={`w-full cursor-pointer rounded-xl px-3 py-2 text-right font-semibold transition ${
                  reduceMotion ? "bg-amber-400 text-[#0B0D12]" : "bg-white/5 hover:bg-white/10"
                }`}
              >
                עצירת אנימציות
              </button>

              <button
                type="button"
                onClick={resetA11y}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/10 py-2 text-slate-300 hover:bg-white/5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                איפוס הגדרות נגישות
              </button>

              <Link
                href="/accessibility"
                onClick={() => setA11yOpen(false)}
                className="block pt-1 text-center text-[11px] text-amber-300 underline"
              >
                הצהרת נגישות מלאה
              </Link>
            </div>
          </div>
        )}

        <button
          type="button"
          aria-label="פתח תפריט נגישות"
          onClick={() => setA11yOpen((o) => !o)}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-blue-600 text-white shadow-xl transition hover:bg-blue-500"
        >
          <Accessibility className="h-6 w-6" />
        </button>
      </div>

      {/* Cookie Consent Banner */}
      {cookieChoice === null && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#12151D]/95 px-4 py-4 backdrop-blur-lg">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
              <span>
                אתר זה עושה שימוש בעוגיות (Cookies) הכרחיות לתפעול האתר, אבטחת החשבון ושיפור חוויית
                הגלישה, בהתאם ל{" "}
                <Link href="/privacy" className="font-bold text-amber-300 underline">
                  מדיניות הפרטיות
                </Link>{" "}
                ולחוק הגנת הפרטיות בישראל.
              </span>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => acceptCookies("essential")}
                className="cursor-pointer rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
              >
                הכרחיות בלבד
              </button>
              <button
                type="button"
                onClick={() => acceptCookies("all")}
                className="cursor-pointer rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-[#0B0D12] hover:bg-amber-300"
              >
                מאשר/ת
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
