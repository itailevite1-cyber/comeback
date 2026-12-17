import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-12 text-slate-200">
      <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-white/10 bg-[#12151D] p-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:underline">
          <ArrowRight className="h-3.5 w-3.5" />
          חזרה לדף הבית
        </Link>

        <h1 className="text-3xl font-black text-white">הצהרת נגישות – ComeBack</h1>
        <p className="text-xs text-slate-400">עודכן לאחרונה: דצמבר 2026</p>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">מחויבות לנגישות</h2>
            <p>
              אנו ב-<strong>ComeBack</strong> רואים חשיבות עליונה במתן שירות שוויוני ונגיש לכלל
              האוכלוסייה, כולל אנשים עם מוגבלות, בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות
              (התאמות נגישות לשירות), התשע&quot;ג-2013, ולתקן הישראלי ת&quot;י 5568 ברמת AA (WCAG 2.1).
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">התאמות שבוצעו באתר</h2>
            <ul className="list-disc space-y-1 pr-5">
              <li>תפריט נגישות צף בכל דפי האתר: הגדלת/הקטנת גופן, ניגודיות גבוהה, הדגשת קישורים ועצירת אנימציות.</li>
              <li>מבנה סמנטי תקין, כותרות ברורות ותמיכה בניווט מקלדת.</li>
              <li>ניגודיות צבעים מותאמת וקריאה במובייל ובדסקטופ.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">פנייה לרכז נגישות</h2>
            <p>
              אם נתקלתם בקושי בגלישה או שיש לכם הצעה לשיפור הנגישות, נשמח שתפנו אלינו בדוא&quot;ל:{" "}
              <a href="mailto:comeback0app@gmail.com" className="text-amber-300 underline">
                comeback0app@gmail.com
              </a>{" "}
              ונטפל בפנייה בהקדם האפשרי.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
