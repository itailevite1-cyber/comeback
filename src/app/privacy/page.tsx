import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0B0D12] px-4 py-12 text-slate-200">
      <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-white/10 bg-[#12151D] p-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:underline">
          <ArrowRight className="h-3.5 w-3.5" />
          חזרה לדף הבית
        </Link>

        <h1 className="text-3xl font-black text-white">מדיניות פרטיות – ComeBack</h1>
        <p className="text-xs text-slate-400">עודכן לאחרונה: דצמבר 2026 | בהתאם לחוק הגנת הפרטיות, התשמ&quot;א-1981 (כולל תיקון 13)</p>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300">
          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">1. כללי</h2>
            <p>
              מערכת <strong>ComeBack</strong> (&quot;הפלטפורמה&quot;) מספקת שירות SaaS לניהול מועדוני
              לקוחות וכרטיסיות ניקובים דיגיטליות ב-Apple Wallet וב-Google Wallet. אנו מכבדים את פרטיות
              המשתמשים ובעלי העסקים ופועלים בהתאם לדין הישראלי.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">2. איזה מידע אנו אוספים?</h2>
            <ul className="list-disc space-y-1 pr-5">
              <li><strong>בעלי עסקים ועובדים:</strong> שם העסק, כתובת אימייל, מספר טלפון, לוגו והגדרות המועדון.</li>
              <li><strong>לקוחות קצה המצטרפים למועדון עסק:</strong> שם מלא ומספר טלפון, היסטוריית ניקובים ומימושים, וכן מזהי כרטיס טכניים (Token) לצורך עדכון הכרטיס ב-Apple Wallet או Google Wallet.</li>
              <li><strong>מידע טכני ועוגיות (Cookies):</strong> עוגיות הכרחיות לשמירת התחברות מאובטחת (Session) והעדפות נגישות.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">3. מטרות השימוש במידע</h2>
            <p>
              המידע משמש להנפקת כרטיסי מועדון דיגיטליים, תיעוד צבירות ומימושים, מניעת הונאות וסריקות
              כפולות, ושליחת עדכונים או מבצעים מטעם בית העסק שאליו הצטרף הלקוח.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">4. הפרדת מידע ואבטחה</h2>
            <p>
              הנתונים נשמרים במסד נתונים מאובטח (Supabase PostgreSQL) תחת הפרדת דיירים קפדנית (Multi-Tenant),
              כך שלכל בית עסק יש גישה ללקוחותיו שלו בלבד. התקשורת מוצפנת בתקן HTTPS/TLS.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 text-base font-bold text-white">5. זכות עיון, תיקון ומחיקה</h2>
            <p>
              על-פי חוק הגנת הפרטיות, כל אדם זכאי לעיין במידע שנשמר עליו, לבקש לתקנו או למחוק אותו.
              לבקשות פרטיות ניתן לפנות אלינו בדוא&quot;ל:{" "}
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
