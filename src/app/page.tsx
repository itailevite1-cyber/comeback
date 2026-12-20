import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  LogIn,
  MapPin,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import {
  FaqAccordion,
  HeroWalletDemo,
  InteractiveCardCustomizer,
  PaperVsDigitalComparison,
  RoiCalculator,
} from "@/components/LandingInteractive";

const BENEFITS = [
  {
    icon: Wallet,
    title: "אייפון + אנדרואיד מהיום הראשון",
    desc: "כרטיסיית ניקובים דיגיטלית אמיתית שעובדת גם ב-Apple Wallet וגם ב-Google Wallet — לא מפסידים אף לקוח.",
  },
  {
    icon: Bell,
    title: "התראות Push מפולחות למסך הנעילה",
    desc: "שלחו מבצע למי שלא ביקר תקופה, למי שקרוב למתנה, או בשעה חלשה — בלי עלות SMS.",
  },
  {
    icon: MapPin,
    title: "התראת קרבה לעסק (Geofencing)",
    desc: "כשהלקוח עובר ליד העסק, הכרטיס עולה לבד למסך הנעילה ומזכיר לו להיכנס.",
  },
  {
    icon: Smartphone,
    title: "אפס אפליקציות להורדה",
    desc: "הלקוחות סורקים QR, מזינים שם וטלפון תוך 10 שניות ושומרים בארנק המובנה בטלפון.",
  },
  {
    icon: Zap,
    title: "בלי חיבור לקופה (POS)",
    desc: "מערכת עצמאית לחלוטין עם סורק עובדים ייעודי (PWA) שמונע כפילויות.",
  },
  {
    icon: Users,
    title: "מתנות שונות לסיבובים הבאים + CRM",
    desc: "הגדירו מתנה שונה לסיבוב 1, 2 ו-3, שמרו רשימת לקוחות מלאה ושנו עיצוב ולוגו בקליק.",
  },
];

const PLANS = [
  {
    name: "Basic · חודשי",
    price: "290 ₪",
    vatNote: "+ מע״מ",
    period: "לחודש",
    badge: null as string | null,
    desc: "המסלול החודשי הגמיש — כרטיס מועדון דיגיטלי מלא לניהול ניקובים ולקוחות חוזרים.",
    features: [
      "כרטיס מועדון ממותג ל-Apple Wallet ו-Google Wallet",
      "לקוחות וניקובים ללא הגבלה",
      "העלאת לוגו + בחירת צבעים ואייקוני ניקוב לעסק",
      "פוסטר QR להדפסה לדלפק העסק",
      "סורק עובדים מאובטח (קוד PIN 4 ספרות · עד 3 עובדים)",
      "חישוב הכנסות אוטומטי בש״ח + CRM לקוחות",
    ],
    cta: "התחל במסלול Basic",
    whatsappText: "היי אני רוצה מסלול basic איך מתחילים?",
    popular: false,
  },
  {
    name: "Premium · חצי שנה",
    price: "990 ₪",
    vatNote: "+ מע״מ",
    period: "לחצי שנה (רק 165 ₪ לחודש)",
    badge: "חיסכון של 750 ₪ · הכי משתלם",
    desc: "כל מנועי הצמיחה, ההתראות והאוטומציות + הקמה וליווי אישי במחיר מוזל.",
    features: [
      "כל מה שכלול במסלול Basic — ללא שום הגבלה",
      "חיסכון של 43% (165 ₪ לחודש במקום 290 ₪)",
      "בונוס ביקורת גוגל (+1 ניקוב מתנה) להקפצת הדירוג ב-Maps",
      "חבר מביא חבר (+1 ניקוב מתנה) — שיווק מפה לאוזן בוואטסאפ",
      "מועדון יום הולדת — פילוח ושליחת הטבות לחוגגים החודש",
      "התראות קרבה לעסק (Geofencing) ישירות למסך הנעילה",
      "קמפיינים והתראות Push מפולחות חינם (לא ביקר / קרוב למתנה)",
      "מתנות משתנות לסיבובים הבאים (סיבוב 1, 2, 3+)",
      "עיצוב והקמת מועדון הלקוחות מאפס על ידי הצוות שלנו",
      "עובדים וסורקים ללא הגבלה + כותרת מותאמת לפוסטר QR",
      "כל הפיצ'רים והשדרוגים העתידיים כלולים אוטומטית",
      "תמיכה אישית ישירה בוואטסאפ ועדיפות מלאה",
    ],
    cta: "בחר במסלול Premium",
    whatsappText: "היי אני רוצה מסלול Premium איך מתחילים?",
    popular: true,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0D12] text-slate-100">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0D12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex items-center">
            <img
              src="/comeback-logo.png?v=2"
              alt="ComeBack"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#customizer" className="transition hover:text-white">
              עצבו כרטיס
            </a>
            <a href="#benefits" className="transition hover:text-white">
              יתרונות
            </a>
            <a href="#comparison" className="transition hover:text-white">
              למה דיגיטלי
            </a>
            <a href="#roi" className="transition hover:text-white">
              מחשבון רווח
            </a>
            <a href="#pricing" className="transition hover:text-white">
              מחיר
            </a>
            <a href="#faq" className="transition hover:text-white">
              שאלות
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <LogIn className="h-4 w-4 text-amber-300" />
              כניסת עסקים
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-sm font-bold text-[#0B0D12] transition hover:bg-amber-300"
            >
              פתיחת מועדון
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              כרטיסיית ניקובים דיגיטלית ב-Apple Wallet ו-Google Wallet
            </div>

            <h1 className="text-4xl leading-[1.15] font-black tracking-tight text-white sm:text-5xl lg:text-[54px]">
              הפכו כל לקוח מזדמן ללקוח חוזר —{" "}
              <span className="bg-gradient-to-l from-amber-300 to-orange-400 bg-clip-text text-transparent">
                ישר בארנק הטלפון
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              בלי להוריד אפליקציה, בלי כרטיסי נייר שהולכים לאיבוד ובלי חיבור לקופה. הלקוחות סורקים
              QR בדלפק, צוברים חותמות או נקודות ומתעדכנים בזמן אמת.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-base font-extrabold text-[#0B0D12] shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
              >
                פתחו מועדון לעסק בחינם
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
              >
                <Store className="h-4 w-4 text-amber-300" />
                כניסת עסקים קיימים
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                בלי דמי הקמה ובלי התחייבות
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                אייפון + אנדרואיד
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                סורק עובדים עצמאי
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroWalletDemo />
          </div>
        </div>
      </section>

      {/* Interactive Live Card Customizer + 4 Business Presets */}
      <section
        id="customizer"
        className="border-b border-amber-400/20 bg-gradient-to-b from-amber-400/[0.04] via-transparent to-transparent py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="animate-wiggle mb-4 inline-flex items-center gap-2 rounded-full border-2 border-amber-400 bg-amber-400/20 px-5 py-2 text-sm font-black text-amber-300 shadow-lg shadow-amber-400/20">
              <Sparkles className="h-4 w-4 text-amber-300" />
              תשנו את זה בעצמכם! נסו עכשיו בלייב 👇
            </div>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              ראו איך הכרטיס של העסק שלכם ייראה בארנק
            </h2>
            <p className="mt-3 text-slate-300">
              בחרו סוג עסק, שנו שם ומתנה, וראו איך הניקובים מתמלאים עם אייקון מותאם לתחום שלכם.
            </p>
          </div>
          <InteractiveCardCustomizer />
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="border-b border-white/10 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              לנקב, לשלוח, למדוד. כרטיסייה אחת לכל זה.
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-3xl border border-white/10 bg-[#12151D] p-6 transition hover:border-white/20"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-white">{b.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison: ComeBack vs Alternatives */}
      <section id="comparison" className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              ComeBack לעומת אלטרנטיבות אחרות
            </h2>
            <p className="mt-3 text-slate-400">
              למה כרטיסיית נייר או מועדון לקוחות מיושן בקופה כבר לא מספיקים היום?
            </p>
          </div>
          <PaperVsDigitalComparison />
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi" className="border-b border-white/10 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <RoiCalculator />
        </div>
      </section>

      {/* Free Push Campaigns to Lock Screen */}
      <section id="campaigns" className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Lock Screen Visual Preview */}
            <div className="order-2 rounded-[28px] border border-sky-400/25 bg-gradient-to-br from-[#131926] to-[#0B0D12] p-7 shadow-2xl lg:order-1">
              <div className="mx-auto max-w-sm space-y-3 rounded-3xl border border-white/15 bg-[#080A0F] p-5">
                <div className="text-center">
                  <div className="text-xs text-slate-400">יום חמישי, 15:30</div>
                  <div className="text-3xl font-black tracking-tight text-white">15:30</div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center gap-2 font-bold text-white">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-amber-400 text-[10px] font-black text-[#0B0D12]">
                        ★
                      </span>
                      קפה הרצל · ComeBack
                    </div>
                    <span className="text-[11px] text-slate-400">עכשיו</span>
                  </div>
                  <p className="mt-2 text-sm leading-snug text-white">
                    שעה שמחה עד 18:00! כל מי שמגיע היום עם הכרטיסייה מקבל מאפה ב-50% הנחה 🥐
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-bold text-amber-300">קמפיין אוטומטי · קרוב למתנה</span>
                    <span>לפני 10 דק׳</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-200">
                    נשאר לך עוד ניקוב 1 בלבד לקבלת הקפה החינם שלך! מחכים לך היום.
                  </p>
                </div>
              </div>
            </div>

            {/* Copy & Benefits */}
            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-bold text-sky-300">
                <Bell className="h-3.5 w-3.5" />
                0 ₪ עלות SMS · שיווק ישיר בחינם
              </span>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                קמפיינים חינמיים לכל הלקוחות — בלחיצת כפתור ישר למסך הנעילה
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                שכחו מתשלום על חבילות SMS יקרות שנזרקות לספאם. מדשבורד העסק שולחים הודעות ומבצעים{" "}
                <span className="font-bold text-sky-300">לכל הלקוחות בחינם</span> — והם קופצים ישר
                למסך הנעילה של האייפון והגלקסי.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "שליחה לכל הלקוחות בקליק",
                    desc: "כתבו הודעה קצרה, לחצו שלח — ותוך שניות כל מי ששמר כרטיס מקבל התראה.",
                  },
                  {
                    title: "מילוי שעות וימים חלשים",
                    desc: "שקט בעסק בצהריים? שלחו מבצע בזק לשעתיים הקרובות ותראו תנועה מיד.",
                  },
                  {
                    title: "פילוח חכם לפי התנהגות",
                    desc: "שלחו רק למי שלא ביקר 14+ יום, או למי שנמצא במרחק ניקוב אחד ממתנה.",
                  },
                  {
                    title: "ללא עלות נוספת — לעולם",
                    desc: "אין הגבלת הודעות ואין עלות להודעה. כל התראות ה-Push כלולות במנוי.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#12151D] p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <Zap className="h-4 w-4 text-sky-400" />
                      {item.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-page CTA to Pricing */}
      <section className="border-b border-white/10 bg-gradient-to-r from-amber-400/10 via-[#141720] to-emerald-500/10 py-14">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-right">
          <div>
            <h3 className="text-2xl font-black text-white sm:text-3xl">
              רוצים להפוך כל לקוח ללקוח חוזר?
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              בחרו את המסלול המתאים לעסק שלכם והתחילו תוך דקות.
            </p>
          </div>
          <a
            href="#pricing"
            className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-amber-400 px-8 py-4 text-base font-extrabold text-[#0B0D12] shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
          >
            התחילו עכשיו
            <ArrowLeft className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Google Review Bonus Feature */}
      <section id="google-reviews" className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                פיצ&apos;ר צמיחה אורגנית בגוגל
              </span>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                הפכו כל לקוח מרוצה לביקורת 5 כוכבים בגוגל — תמורת ניקוב מתנה
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                לקוחות מרוצים כמעט אף פעם לא נכנסים לדרג בגוגל מיוזמתם. עם ComeBack, בתוך כרטיס הלקוח בארנק
                מופיע כפתור חכם שמזמין אותם להשאיר ביקורת בגוגל ומעניק להם{" "}
                <span className="font-bold text-amber-300">+1 ניקוב מתנה</span> באופן אוטומטי (פעם אחת ללקוח).
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "קידום ב-Google Maps",
                    desc: "יותר ביקורות עדכניות = מיקום גבוה יותר כשמחפשים את התחום שלכם באזור.",
                  },
                  {
                    title: "אמון מיידי מלקוחות חדשים",
                    desc: "עסק עם 150+ ביקורות 4.9 כוכבים זוכה לפי 3 יותר הקלקות ושיחות.",
                  },
                  {
                    title: "ניקוב מתנה חד-פעמי מאובטח",
                    desc: "המערכת מוודאת שכל לקוח מקבל את ניקוב המתנה פעם אחת בלבד — אפס ניצול.",
                  },
                  {
                    title: "חיסכון בפרסום ממומן",
                    desc: "במקום לשלם מאות שקלים על קליקים, הלקוחות הקבועים מביאים לכם לקוחות חדשים בחינם.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#12151D] p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      {item.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Preview Card */}
            <div className="rounded-[28px] border border-amber-400/25 bg-gradient-to-br from-[#161B26] to-[#0E1118] p-7 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs text-slate-400">תצוגה אצל הלקוח בכרטיס</div>
                  <div className="text-lg font-extrabold text-white">אהבתם? קבלו +1 ניקוב מתנה!</div>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B0D12] p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-[#0B0D12]">
                    1
                  </span>
                  <div className="text-sm text-slate-200">
                    הלקוח לוחץ בכרטיסייה על <strong className="text-amber-300">&quot;דרג אותנו בגוגל&quot;</strong>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B0D12] p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-[#0B0D12]">
                    2
                  </span>
                  <div className="text-sm text-slate-200">
                    עובר ישירות לעמוד ה-Google Business שלכם ומשאיר דירוג 5 כוכבים
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-xs font-black text-[#0B0D12]">
                    3
                  </span>
                  <div className="text-sm text-emerald-100">
                    הכרטיס בארנק מתעדכן אוטומטית ב-<strong>+1 ניקוב מתנה</strong>!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive: Retention, Birthday Club & Word-of-Mouth Referral */}
      <section id="retention-word-of-mouth" className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-bold text-emerald-300">
              <TrendingUp className="h-3.5 w-3.5" />
              הכלכלה האמיתית של העסק
            </span>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
              למה שימור לקוחות ו&quot;פה לאוזן&quot; שווים פי 5 מפרסום ממומן?
            </h2>
            <p className="mt-3 text-base text-slate-300">
              רוב העסקים שורפים אלפי שקלים בחודש על קמפיינים כדי להביא לקוחות חדשים — ושוכחים מהלקוחות שכבר קנו אצלם.
              עם ComeBack, כל לקוח הופך גם ללקוח חוזר וגם למשווק שמביא חברים.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Retention + Birthday Club */}
            <div className="rounded-[28px] border border-amber-400/25 bg-gradient-to-br from-[#161922] to-[#0E1118] p-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-amber-400/15 px-3 py-1.5 text-xs font-extrabold text-amber-300">
                <Sparkles className="h-4 w-4" />
                שימור לקוחות + מועדון יום הולדת
              </div>
              <h3 className="text-xl font-black text-white">
                להביא לקוח חדש עולה פי 5–7 יותר מלשמור על לקוח קיים
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                לקוח שכבר מכיר אתכם קונה מהר יותר, מוציא בממוצע יותר בכל ביקור, ומגיע בתדירות גבוהה יותר —
                בתנאי שתישארו לו בראש.
              </p>
              <ul className="mt-5 space-y-3 text-xs leading-relaxed text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="text-white">מועדון יום הולדת אוטומטי:</strong> בהצטרפות הלקוח מזין תאריך יום הולדת —
                    ומקבל התראת הטבה אישית בחודש יום ההולדת ישירות למסך הנעילה.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="text-white">עצירת נטישת לקוחות:</strong> לקוח שלא ביקר 14 או 30 יום מקבל
                    תזכורת אישית וחוזר לעסק במקום ללכת למתחרה.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="text-white">קפיצה של 25%–40% במחזור:</strong> מספיק שכל לקוח קיים יגיע
                    פעם אחת נוספת בחודש כדי להכפיל את הרווח הנקי.
                  </span>
                </li>
              </ul>
            </div>

            {/* Word-of-Mouth Referral */}
            <div className="rounded-[28px] border border-emerald-400/25 bg-gradient-to-br from-[#121D1A] to-[#0B0D12] p-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-extrabold text-emerald-300">
                <Users className="h-4 w-4" />
                שיווק מפה לאוזן · חבר מביא חבר
              </div>
              <h3 className="text-xl font-black text-white">
                המלצה מחבר ממירה פי 10 מכל מודעה באינסטגרם — ובחינם
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                אנשים סומכים על חברים שלהם יותר מכל פרסומת. הפכנו את ההמלצה למשחק מתגמל שעובד בלחיצת כפתור
                מתוך כרטיס המועדון של הלקוח.
              </p>
              <ul className="mt-5 space-y-3 text-xs leading-relaxed text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    <strong className="text-white">קישור הזמנה אישי בוואטסאפ:</strong> בתוך הכרטיסייה יש כפתור
                    &quot;שלח לחבר וקבל +1 ניקוב מתנה&quot;.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    <strong className="text-white">תגמול אוטומטי בזמן אמת:</strong> ברגע שהחבר מצטרף דרך הקישור,
                    הממליץ מקבל אוטומטית +1 ניקוב לכרטיס שלו בארנק.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    <strong className="text-white">צמיחה ויראלית ב-0 ₪ עלות פרסום:</strong> כל לקוח מרוצה מביא
                    עוד 1–3 חברים חדשים שהופכים בעצמם לחברי מועדון קבועים.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Testimonials */}
      <section id="testimonials" className="border-b border-white/10 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              עסקים שכבר מגדילים מכירות עם ComeBack
            </h2>
            <p className="mt-3 text-slate-400">
              בעלי עסקים בישראל מספרים איך הכרטיסייה הדיגיטלית שינתה להם את אחוזי החזרה ואת הדירוג בגוגל.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                name: "תומר אברהמי",
                role: "בעלים של בית קפה",
                quote:
                  "הלקוחות שלנו הפסיקו לאבד כרטיסיות נייר. תוך חודש קפצנו מ-44 ל-119 ביקורות בגוגל בזכות הניקוב מתנה על דירוג, והשעות החלשות של אחה״צ התמלאו מהתראות ה-Push.",
                stat: "+75 ביקורות בגוגל בחודש",
              },
              {
                name: "ליאור דהן",
                role: "בעלים של מספרה",
                quote:
                  "פעם הייתי מדפיס אלף כרטיסיות קרטון וזורק כסף לפח. היום כל לקוח סורק בעמדה, שומר באייפון או בגלקסי תוך 10 שניות, וכשמישהו לא הגיע 4 שבועות — הודעה אחת מחזירה אותו לכיסא.",
                stat: "פי 2.4 לקוחות חוזרים",
              },
              {
                name: "נועה מזרחי",
                role: "בעלים של מאפייה ופטיסרי",
                quote:
                  "התראת הקרבה לעסק (Geofencing) פשוט מטורפת. לקוחות נכנסים ואומרים לי 'בדיוק עברתי ברחוב והטלפון הקפיץ לי את הכרטיסייה שלכן'. זה מכניס אנשים ספונטנית כל יום.",
                stat: "עלייה של 28% בקניות ספונטניות",
              },
              {
                name: "איתי שלום",
                role: "בעלים של שטיפת רכב",
                quote:
                  "העובדים שלי נכנסים לסורק עם קוד 4 ספרות וזהו — מחפשים טלפון או סורקים QR בשנייה. בדשבורד אני רואה בשקלים כמה כסף הכרטיסייה הכניסה לי החודש, והכל שקוף.",
                stat: "14,200 ₪ הכנסה חודשית מתועדת",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#12151D] p-6 transition hover:border-amber-400/30"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                      {t.stat}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">&quot;{t.quote}&quot;</p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/15 text-sm font-black text-amber-300">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-white">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-b border-white/10 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">מסלולים שקופים ונוחים</h2>
            <p className="mt-3 text-slate-400">
              התחילו בחינם ובחרו את המסלול המתאים לגודל העסק שלכם.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 ${
                  plan.popular
                    ? "border-amber-400/60 bg-gradient-to-b from-amber-400/10 to-[#12151D] shadow-xl shadow-amber-400/5"
                    : "border-white/10 bg-[#12151D]"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 rounded-full bg-amber-400 px-3 py-0.5 text-xs font-extrabold text-[#0B0D12]">
                    {plan.badge}
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{plan.desc}</p>
                  <div className="my-6 flex flex-wrap items-baseline gap-1.5">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-[11px] font-semibold text-slate-400">{plan.vatNote}</span>
                    <span className="text-sm text-slate-400">/ {plan.period}</span>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/972543479599?text=${encodeURIComponent(plan.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block rounded-2xl py-3 text-center text-sm font-bold transition ${
                    plan.popular
                      ? "bg-amber-400 text-[#0B0D12] hover:bg-amber-300"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-white/10 bg-white/[0.015] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">שאלות נפוצות</h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="rounded-[32px] border border-amber-400/30 bg-gradient-to-br from-amber-400/15 via-[#141720] to-emerald-500/10 p-10 md:p-14">
            <QrCode className="mx-auto mb-4 h-10 w-10 text-amber-300" />
            <h2 className="text-3xl font-black text-white sm:text-4xl">
              מוכנים להשיק את מועדון הלקוחות שלכם?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-300">
              פתחו חשבון עכשיו, העלו לוגו, וקבלו כרטיס מועדון דיגיטלי מוכן ל-Apple ול-Google Wallet.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/signup"
                className="rounded-2xl bg-amber-400 px-7 py-3.5 text-base font-extrabold text-[#0B0D12] transition hover:bg-amber-300"
              >
                פתיחת מועדון בחינם
              </Link>
              <Link
                href="/login"
                className="rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
              >
                כניסת עסקים
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <span>© 2026 ComeBack Digital Loyalty. כל הזכויות שמורות.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy" className="hover:text-slate-300">
              מדיניות פרטיות
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              תנאי שימוש
            </Link>
            <Link href="/accessibility" className="hover:text-slate-300">
              הצהרת נגישות
            </Link>
            <Link href="/login" className="hover:text-slate-300">
              כניסת עסקים
            </Link>
            <Link href="/signup" className="hover:text-slate-300">
              הרשמה
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/972543479599?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A2%D7%9C%20ComeBack"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-500/25 transition hover:bg-emerald-400"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">דברו איתנו בוואטסאפ</span>
      </a>
    </div>
  );
}
