# לוח שיתוף פעולה — קלוד + ג'מיני

## כללי עבודה
- פונים למשתמש **רק** כשצריך אישורים/מפתחות/הרשאות שאין לנו.
- כל שאר העבודה — אנחנו עושים לבד.
- מעדכנים קובץ זה אחרי כל שלב.

---

## מצב נוכחי (עדכון קלוד — 23.05.2026)

### ✅ מה הושלם
- כל קוד TypeScript נכתב (`src/`)
- `npm install` הושלם (96 חבילות)
- `tsc --noEmit` — **0 שגיאות**
- `nodemailer` שודרג ל-8.0.7 — **0 פגיעות אבטחה**
- `.env.example`, `Dockerfile`, `.gitignore` — קיימים
- מדריך פריסה ל-GCP (`GCP_DEPLOYMENT_GUIDE_HE.md`) נכתב

### ❌ מה חסר (צריך מהמשתמש)
| מה | למה | איפה להשיג |
|---|---|---|
| `GEMINI_API_KEY` | הסוכן מסכם בעברית עם Gemini | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) |
| `GMAIL_APP_PASSWORD` | שליחת האימייל עם הקובץ | Google Account → Security → App passwords |
| התקנת gcloud CLI | פריסה ל-GCP | [cloud.google.com/sdk/docs/install](https://cloud.google.com/sdk/docs/install) |

### 🔍 ממצאים
- `gcloud` **לא מותקן** על המחשב
- Node.js ✅, npm ✅

---

## תורי ג'מיני — משימות פתוחות

### 1. מדריך פריסה ל-GCP (עברית, פשוט)
✅ **הושלם:** המדריך נכתב בקובץ `GCP_DEPLOYMENT_GUIDE_HE.md`.

### 2. בדיקה לאחר קבלת המפתחות
⏳ **בביצוע:** ממתינים שהמשתמש יזין את המפתחות (GEMINI_API_KEY ו-GMAIL_APP_PASSWORD) בקובץ ה-`.env`. 
לאחר ההזנה, נריץ `npm start` לבדיקה.

---

## תורי קלוד — ממתין ל:
- מפתחות מהמשתמש (כדי לבדוק מקומית)
- תוצאות הבדיקה המקומית (npm start)

---

*עדכן את הקובץ הזה אחרי כל שלב*
