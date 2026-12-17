import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-12 text-slate-200">
      <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-white/10 bg-[#12151D] p-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:underline">
          <ArrowRight className="h-3.5 w-3.5" />
          חזרה לדף הבית
        </Link>

        <h1 className="text-3xl font-black text-white">תנאי שימוש – ComeBack</h1>
        <p className="text-xs text-slate-400">עודכן לאחרונה: דצמבר 2026</p>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">1. הסכמה לתנאים</h2>
            <p>
              השימוש באתר ובמערכת <strong>ComeBack</strong> מהווה הסכמה לתנאי שימוש אלה. השירות מיועד
              לבתי עסק וללקוחותיהם לניהול מועדוני נאמנות וכרטיסיות דיגיטליות.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">2. אחריות בית העסק</h2>
            <p>
              בית העסק אחראי באופן בלעדי להגדרת חוקי הצבירה, טיב ההטבות, מימוש הפרסים מול הלקוחות,
              והתוכן השיווקי הנשלח באמצעות התראות ה-Push של המועדון, בהתאם לחוק התקשורת (חוק הספאם)
              ולחוק הגנת הצרכן.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">3. תאימות לארנקים דיגיטליים</h2>
            <p>
              המערכת מתממשקת ל-Apple Wallet ול-Google Wallet בכפוף למדיניות וזמינות השירותים של Apple
              ו-Google. ComeBack אינה אחראית לשינויי מדיניות של צדדים שלישיים אלו.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">4. מנויים וביטול עסקה</h2>
            <p>
              השימוש העסקי כפוף למסלול שנבחר. בעל עסק רשאי לבטל את המנוי בכל עת בהתראה מראש,
              בהתאם לחוק הגנת הצרכן, התשמ&quot;א-1981.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">5. יצירת קשר ודין חל</h2>
            <p>
              על תנאים אלו יחולו דיני מדינת ישראל בלבד. לשאלות ותמיכה:{" "}
              <a href="mailto:comeback0app@gmail.com" className="text-amber-300 underline">
                comeback0app@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
