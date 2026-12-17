# מדריך העלאה ל-Netlify – ComeBack SaaS

> **חשוב:** מכיוון שהמערכת כוללת שרת API, מסד נתונים (Prisma/Supabase) והנפקת כרטיסי Apple/Google Wallet בזמן אמת, **גרירה ידנית (Drag & Drop)** של תיקייה ב-Netlify לא תריץ את ה-API.
> יש שתי דרכים קלות וחינמיות להעלות את `loyalty-saas` ל-Netlify כך שהכול יעבוד:

---

## דרך א': חיבור דרך GitHub (מומלץ – 2 דקות)
1. העלה את תיקיית `loyalty-saas` ל-GitHub (ריפו פרטי או ציבורי — קובץ `.env` מוחרג אוטומטית ב-`.gitignore`).
2. ב-Netlify לחץ **Add new site -> Import an existing project -> GitHub** ובחר את הריפו.
3. Netlify תזהה אוטומטית את [`netlify.toml`](netlify.toml) (`npx prisma generate && npm run build`).
4. תחת **Site configuration -> Environment variables**, הוסף את כל המשתנים מתוך `loyalty-saas/.env`, וודא שאת **`NEXT_PUBLIC_APP_URL`** תשנה לכתובת ה-`https://...netlify.app` שקיבלת!
5. לחץ **Trigger deploy -> Clear cache and deploy site**.

---

## דרך ב': העלאה ישירה מהמחשב דרך Netlify CLI (בלי GitHub)
אפשר להריץ מתוך תיקיית `loyalty-saas`:
```bash
npx netlify-cli login
npx netlify-cli init
npx netlify-cli env:import .env
npx netlify-cli deploy --build --prod
```
*(ולאחר מכן לעדכן את `NEXT_PUBLIC_APP_URL` לכתובת ה-`https://...netlify.app` ולעשות עוד `npx netlify-cli deploy --build --prod`).*
