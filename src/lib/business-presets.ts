export interface BusinessPreset {
  id: string;
  label: string;
  businessName: string;
  rewardTitle: string;
  stampsCount: number;
  filledCount: number;
  bgColor: string;
  accentColor: string;
  stampIcon: string;
  tip: string;
}

export const BUSINESS_PRESETS: BusinessPreset[] = [
  { id: "cafe", label: "בית קפה", businessName: "קפה הפינה", rewardTitle: "קפה חינם", stampsCount: 10, filledCount: 6, bgColor: "#14243B", accentColor: "#F59E0B", stampIcon: "coffee", tip: "הכוס העשירית עלינו, ומבצע לשעה החלשה של אחר הצהריים." },
  { id: "carwash", label: "שטיפת רכב", businessName: "שטיפה ברק", rewardTitle: "שטיפה חינם", stampsCount: 8, filledCount: 3, bgColor: "#0F2942", accentColor: "#38BDF8", stampIcon: "car", tip: "ביום בהיר שולחים הודעה למסך הנעילה, והתור מתמלא." },
  { id: "barber", label: "מספרה לגברים", businessName: "מספרת הגבעה", rewardTitle: "תספורת חינם", stampsCount: 8, filledCount: 5, bgColor: "#181512", accentColor: "#E5D3B3", stampIcon: "scissors", tip: "תזכורת אוטומטית למי שעבר חודש מאז התספורת." },
  { id: "bakery", label: "מאפייה", businessName: "מאפיית השכונה", rewardTitle: "חלה חינם", stampsCount: 10, filledCount: 7, bgColor: "#3B2314", accentColor: "#FDBA74", stampIcon: "bakery", tip: "שעה לפני הסגירה, מה שנשאר נמכר בהודעת Push." },
  { id: "icecream", label: "גלידרייה", businessName: "גלידה רומא", rewardTitle: "גביע כפול חינם", stampsCount: 8, filledCount: 5, bgColor: "#2E1035", accentColor: "#F472B6", stampIcon: "icecream", tip: "מבצע קצר בימים חמים שמביא קהל תוך שעה." },
  { id: "pizza", label: "פיצרייה", businessName: "נאפולי פלוס", rewardTitle: "פיצה משפחתית מתנה", stampsCount: 8, filledCount: 4, bgColor: "#3B0D11", accentColor: "#FCA5A5", stampIcon: "pizza", tip: "כל הזמנה צוברת ניקוב — גם בדלפק וגם במשלוח." },
  { id: "nails", label: "מניקור ופדיקור", businessName: "Lumina Nails", rewardTitle: "לק ג'ל ב-50% הנחה", stampsCount: 6, filledCount: 4, bgColor: "#2D1226", accentColor: "#F9A8D4", stampIcon: "beauty", tip: "שומר על הלקוחות חוזרות בזמן במקום לעבור למתחרה." },
  { id: "burger", label: "המבורגר", businessName: "בורגר בר", rewardTitle: "המבורגר חינם", stampsCount: 10, filledCount: 6, bgColor: "#161412", accentColor: "#FBBF24", stampIcon: "burger", tip: "תזכורת לפני ארוחת צהריים שמחזירה לקוחות קבועים." },
  { id: "gym", label: "מכון כושר", businessName: "Pulse Studio", rewardTitle: "אימון אישי מתנה", stampsCount: 12, filledCount: 7, bgColor: "#0F291E", accentColor: "#34D399", stampIcon: "gym", tip: "תזכורת מעודדת למי שלא הגיע שבועיים לאימון." },
  { id: "flowers", label: "חנות פרחים", businessName: "זר אביבי", rewardTitle: "זר מתנה בשווי 80 ₪", stampsCount: 6, filledCount: 3, bgColor: "#192A21", accentColor: "#A7F3D0", stampIcon: "flower", tip: "תזכורת לפני חגים וסופי שבוע שמעלה הזמנות." },
  { id: "pets", label: "חנות חיות", businessName: "פרווה שמחה", rewardTitle: "שק אוכל / חטיף מתנה", stampsCount: 10, filledCount: 5, bgColor: "#1F2937", accentColor: "#FCD34D", stampIcon: "paw", tip: "כל רכישת מזון חודשית מקרבת להטבה שווה." },
  { id: "spa", label: "ספא וקוסמטיקה", businessName: "אואזיס ספא", rewardTitle: "טיפול פנים מתנה", stampsCount: 6, filledCount: 3, bgColor: "#23192D", accentColor: "#E9D5FF", stampIcon: "heart", tip: "הזמנת לקוחות קבועים בימים שקטים באמצע השבוע." },
  { id: "clothing", label: "חנות בגדים", businessName: "Studio Wear", rewardTitle: "100 ₪ מתנה בקנייה", stampsCount: 8, filledCount: 4, bgColor: "#111827", accentColor: "#E5E7EB", stampIcon: "shirt", tip: "התראה ראשונה על קולקציה חדשה לחברי המועדון." },
  { id: "jewelry", label: "תכשיטים", businessName: "גולדן טאץ'", rewardTitle: "צמיד מתנה / הנחה", stampsCount: 6, filledCount: 2, bgColor: "#1C1917", accentColor: "#FDE047", stampIcon: "gem", tip: "שימור לקוחות חוזרים למתנות ימי הולדת ואירועים." },
  { id: "womens_salon", label: "מספרה לנשים", businessName: "סטודיו גלית", rewardTitle: "פן ומסכה חינם", stampsCount: 8, filledCount: 5, bgColor: "#2C1628", accentColor: "#FBCFE8", stampIcon: "scissors", tip: "מילוי יומן אוטומטי ללקוחות שלא ביקרו 5 שבועות." },
  { id: "members_club", label: "מועדון חברים", businessName: "VIP Club", rewardTitle: "הטבת VIP בלעדית", stampsCount: 10, filledCount: 5, bgColor: "#0F172A", accentColor: "#FBBF24", stampIcon: "star", tip: "מועדון נאמנות ממותג שמחבר את הקהילה שלך." },
  { id: "restaurant", label: "מסעדה", businessName: "ביסטרו העיר", rewardTitle: "מנה ראשונה + קינוח מתנה", stampsCount: 8, filledCount: 4, bgColor: "#1E1B18", accentColor: "#F59E0B", stampIcon: "utensils", tip: "הגדלת חזרה של סועדי צהריים וערב." },
  { id: "falafel", label: "פלאפל", businessName: "פלאפל הזהב", rewardTitle: "מנת פלאפל + שתייה חינם", stampsCount: 10, filledCount: 6, bgColor: "#1B2E1B", accentColor: "#FACC15", stampIcon: "utensils", tip: "לקוחות הצהריים הקבועים צוברים תוך שבועיים." },
  { id: "shawarma", label: "שווארמה", businessName: "שווארמה המרכז", rewardTitle: "לאפה + שתייה מתנה", stampsCount: 10, filledCount: 5, bgColor: "#2B1810", accentColor: "#FB923C", stampIcon: "burger", tip: "ניקוב מהיר בתור שמחזיר קבועים פעמיים בשבוע." },
  { id: "sushi", label: "סושי", businessName: "אוסאקה סושי", rewardTitle: "רול ספיישל חינם", stampsCount: 8, filledCount: 4, bgColor: "#111827", accentColor: "#FB7185", stampIcon: "fish", tip: "מבצע ערב ללקוחות שלא הזמינו החודש." },
  { id: "patisserie", label: "קונדיטוריה", businessName: "פטיסרי פריז", rewardTitle: "מארז מקרונים מתנה", stampsCount: 8, filledCount: 5, bgColor: "#2D1E2F", accentColor: "#FDE68A", stampIcon: "bakery", tip: "מושלם למכירת מארזים לפני סוף השבוע." },
  { id: "donuts", label: "סופגניות", businessName: "Donut House", rewardTitle: "קופסת 4 דונאטס חינם", stampsCount: 8, filledCount: 4, bgColor: "#31102F", accentColor: "#F472B6", stampIcon: "bakery", tip: "טעמים חדשים קופצים ישירות למסך הנעילה." },
  { id: "juices", label: "מיצים וסמוזי", businessName: "פרש בר", rewardTitle: "שייק L חינם", stampsCount: 10, filledCount: 7, bgColor: "#062C24", accentColor: "#34D399", stampIcon: "cup", tip: "כרטיסייה קיצית שמתמלאת מהר מאוד." },
  { id: "bar", label: "בר ופאב", businessName: "הבר השכונתי", rewardTitle: "בירה מהחבית / צ'ייסר מתנה", stampsCount: 8, filledCount: 5, bgColor: "#18181B", accentColor: "#F59E0B", stampIcon: "wine", tip: "הודעת Happy Hour ב-19:00 מביאה חברים." },
  { id: "hummus", label: "חומוסייה", businessName: "חומוס אבו דוד", rewardTitle: "מנת חומוס + שתייה מתנה", stampsCount: 10, filledCount: 6, bgColor: "#292218", accentColor: "#FBBF24", stampIcon: "utensils", tip: "הלקוחות של יום שישי חוזרים גם באמצע שבוע." },
  { id: "teahouse", label: "בית תה", businessName: "עלי תה", rewardTitle: "קנקן חליטה חינם", stampsCount: 8, filledCount: 4, bgColor: "#1A2E26", accentColor: "#A7F3D0", stampIcon: "coffee", tip: "קהילה נאמנה של חובבי תה וחליטות." },
  { id: "grocery", label: "מכולת ומינימרקט", businessName: "מינימרקט השכונה", rewardTitle: "50 ₪ הנחה בקנייה", stampsCount: 10, filledCount: 6, bgColor: "#0F2438", accentColor: "#60A5FA", stampIcon: "shopping", tip: "הופך קניות יומיות קטנות ללקוחות קבועים." },
  { id: "produce", label: "ירקן", businessName: "שוק הטריות", rewardTitle: "סל פירות עונתיים מתנה", stampsCount: 10, filledCount: 5, bgColor: "#14301B", accentColor: "#86EFAC", stampIcon: "apple", tip: "התראת סחורה טרייה לקראת שבת." },
  { id: "butcher", label: "קצבייה", businessName: "אטליז הגורמה", rewardTitle: "קילו בשר / נקניקיות מתנה", stampsCount: 8, filledCount: 4, bgColor: "#2E1114", accentColor: "#FCA5A5", stampIcon: "burger", tip: "הכנה מראש להזמנות סופ״ש וחגים." },
  { id: "fish", label: "דגים", businessName: "דגי הים", rewardTitle: "פילה סלמון / הנחה 50 ₪", stampsCount: 8, filledCount: 4, bgColor: "#0B253C", accentColor: "#7DD3FC", stampIcon: "fish", tip: "תזכורת קבועה בימי רביעי להזמנות שבת." },
  { id: "healthstore", label: "חנות טבע", businessName: "טבע בריא", rewardTitle: "מוצר טבע / 40 ₪ מתנה", stampsCount: 10, filledCount: 6, bgColor: "#132A1C", accentColor: "#6EE7B7", stampIcon: "leaf", tip: "חיבור חזק ללקוחות שקונים תוספים ומזון בריא." },
  { id: "pharmacy", label: "בית מרקחת", businessName: "פארם השכונה", rewardTitle: "30 ₪ הנחה במוצרי טיפוח", stampsCount: 8, filledCount: 4, bgColor: "#0E293B", accentColor: "#38BDF8", stampIcon: "pill", tip: "מעודד רכישת מוצרי מדף וטיפוח חוזרת." },
  { id: "optics", label: "משקפיים", businessName: "אופטיק ליין", rewardTitle: "עדשות / בדיקה וניקוי מתנה", stampsCount: 6, filledCount: 2, bgColor: "#1E293B", accentColor: "#93C5FD", stampIcon: "glasses", tip: "שמירת קשר עם לקוחות ומשפחות לאורך השנה." },
  { id: "laundry", label: "מכבסה", businessName: "כביסה נקייה", rewardTitle: "שק כביסה / גיהוץ חינם", stampsCount: 10, filledCount: 6, bgColor: "#0F2940", accentColor: "#93C5FD", stampIcon: "shirt", tip: "לקוחות שבועיים לא שוכחים להביא שק." },
  { id: "bikes", label: "אופניים", businessName: "Bike Pro", rewardTitle: "טיפול כיוון ותחזוקה חינם", stampsCount: 6, filledCount: 3, bgColor: "#18181B", accentColor: "#F97316", stampIcon: "bike", tip: "טיפול תקופתי ומכירת אביזרים לרוכבים." },
  { id: "garage", label: "מוסך", businessName: "מוסך הצפון", rewardTitle: "בדיקה וטיפול קטן ב-50%", stampsCount: 6, filledCount: 3, bgColor: "#1F2937", accentColor: "#F59E0B", stampIcon: "wrench", tip: "תזכורת לפני טסט או טיפול תקופתי." },
  { id: "photo", label: "סטודיו צילום", businessName: "פוקוס סטודיו", rewardTitle: "הדפסת אלבום / קנבס מתנה", stampsCount: 6, filledCount: 3, bgColor: "#1C1917", accentColor: "#FBBF24", stampIcon: "camera", tip: "החזרת משפחות לצילומי עונה וחגים." },
  { id: "books", label: "חנות ספרים", businessName: "דף חדש", rewardTitle: "ספר מתנה בבחירה", stampsCount: 10, filledCount: 6, bgColor: "#261C15", accentColor: "#FCD34D", stampIcon: "book", tip: "תולעי ספרים חוזרים בכל חודש לספר הבא." },
  { id: "toys", label: "חנות צעצועים", businessName: "עולם הילדים", rewardTitle: "מתנת יום הולדת / 50 ₪", stampsCount: 8, filledCount: 4, bgColor: "#1E1B4B", accentColor: "#F472B6", stampIcon: "gamepad", tip: "הורים חוזרים לכל ימי ההולדת בכיתה." },
  { id: "tattoos", label: "קעקועים", businessName: "Ink Studio", rewardTitle: "טאץ'-אפ / קעקוע קטן ב-50%", stampsCount: 6, filledCount: 2, bgColor: "#09090B", accentColor: "#F43F5E", stampIcon: "heart", tip: "שמירה על לקוחות שמתכננים את הקעקוע הבא." },
  { id: "massage", label: "עיסוי", businessName: "זן קליניק", rewardTitle: "עיסוי 50 דקות מתנה", stampsCount: 8, filledCount: 5, bgColor: "#1A2621", accentColor: "#6EE7B7", stampIcon: "heart", tip: "מבצעים למילוי שעות פנויות באותו יום." },
  { id: "yoga", label: "יוגה", businessName: "נשימה סטודיו", rewardTitle: "שיעור ספיישל / סדנה מתנה", stampsCount: 10, filledCount: 6, bgColor: "#1E2923", accentColor: "#A7F3D0", stampIcon: "gym", tip: "שומר על התמדה והגעה סדירה לשיעורים." },
  { id: "pilates", label: "פילאטיס", businessName: "Core Balance", rewardTitle: "שיעור מכשירים מתנה", stampsCount: 10, filledCount: 7, bgColor: "#271F2E", accentColor: "#E9D5FF", stampIcon: "gym", tip: "תזכורת חמה למי שפספס אימון השבוע." },
  { id: "dance", label: "סטודיו ריקוד", businessName: "Move Academy", rewardTitle: "שיעור פתוח / חולצה מתנה", stampsCount: 10, filledCount: 5, bgColor: "#2E1025", accentColor: "#F9A8D4", stampIcon: "music", tip: "מעודד הגעה קבועה למסיבות וסדנאות." },
  { id: "music", label: "חנות מוזיקה", businessName: "צליל ראשון", rewardTitle: "סט מיתרים / אביזר מתנה", stampsCount: 8, filledCount: 4, bgColor: "#18181B", accentColor: "#A855F7", stampIcon: "music", tip: "נגנים קבועים חוזרים לציוד ותחזוקה." },
  { id: "phonerepair", label: "תיקון טלפונים", businessName: "Fix Mobile", rewardTitle: "מגן מסך + כיסוי מתנה", stampsCount: 6, filledCount: 3, bgColor: "#0F172A", accentColor: "#38BDF8", stampIcon: "smartphone", tip: "הלקוח זוכר אתכם בפעם הבאה שנשבר מסך." },
  { id: "gifts", label: "חנות מתנות", businessName: "מתנה מהלב", rewardTitle: "מארז מתנה בשווי 50 ₪", stampsCount: 8, filledCount: 4, bgColor: "#2B192E", accentColor: "#FBBF24", stampIcon: "gift", tip: "חוזרים לכל אירוע, חג ויום נישואין." },
  { id: "nursery", label: "משתלה", businessName: "המשתלה הירוקה", rewardTitle: "עציץ חרס + צמח מתנה", stampsCount: 8, filledCount: 5, bgColor: "#122B1A", accentColor: "#4ADE80", stampIcon: "flower", tip: "התראות שתילה עונתית מחזירות גננים." },
  { id: "vet", label: "וטרינר", businessName: "מרפאת חברים", rewardTitle: "תספורת / חטיף ובדיקה מתנה", stampsCount: 6, filledCount: 3, bgColor: "#0F2634", accentColor: "#5EEAD4", stampIcon: "paw", tip: "תזכורת לחיסונים ובדיקות שגרתיות." },
  { id: "sports", label: "חנות ספורט", businessName: "Pro Sport", rewardTitle: "שובר 70 ₪ לציוד ספורט", stampsCount: 8, filledCount: 4, bgColor: "#0F172A", accentColor: "#22C55E", stampIcon: "trophy", tip: "מושלם לרצים, מתאמנים ורוכבים." },
];
