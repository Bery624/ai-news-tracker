# מדריך פריסה ל-Google Cloud (GCP) - אוטומציית חדשות AI

המדריך הזה נכתב במיוחד בשבילך, כדי להעלות את הפרויקט לשרתים של גוגל כך שהוא ירוץ באופן אוטומטי בכל בוקר ב-06:00 בלי שתצטרך להשאיר את המחשב דולק.

יש שתי דרכים לעשות זאת: דרך הממשק הגרפי באתר של גוגל (Console) או דרך שורת הפקודה (CLI). נסביר כאן צעד אחר צעד בצורה הפשוטה ביותר.

## שלב 1: הכנות מקדימות (חובה בשתי הדרכים)

1. **פתיחת חשבון ב-Google Cloud:**
   - כנס לאתר [Google Cloud Console](https://console.cloud.google.com/).
   - אם אין לך חשבון, הירשם (זה דורש הזנת כרטיס אשראי לאימות, אבל גוגל נותנים קרדיט חינמי בהתחלה והפרויקט הזה כמעט ולא יעלה כסף, אולי סנטים בודדים בחודש).
   
2. **יצירת פרויקט חדש:**
   - למעלה בצד שמאל, לחץ על "Select a project" ואז על "New Project".
   - תן לו שם, למשל: `ai-news-reporter`.
   - לחץ על "Create". ודא שהפרויקט החדש בחור למעלה.

3. **הגדרת חיוב (Billing):**
   - בתפריט הצדדי (ההמבורגר), חפש "Billing" וודא שיש חשבון חיוב מקושר לפרויקט.

---

## הדרך המומלצת והמהירה: שימוש בשורת הפקודה (gcloud CLI)

אם אתה מסתדר עם המסוף (Terminal / Command Prompt), זו הדרך הכי מהירה.

### 1. התקנת gcloud CLI
הורד והתקן את [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) לפי מערכת ההפעלה שלך.
לאחר ההתקנה, פתח את חלון הפקודות שלך (Terminal / CMD) בתיקיית הפרויקט והרץ:
```bash
gcloud auth login
```
זה יפתח חלון בדפדפן שיבקש ממך להתחבר לחשבון הגוגל שלך.

### 2. בחירת הפרויקט
הרץ את הפקודה הבאה (החלף את `PROJECT_ID` ב-ID של הפרויקט שיצרת, אפשר למצוא אותו ב-Console):
```bash
gcloud config set project PROJECT_ID
```

### 3. הפעלת השירותים הנדרשים (APIs)
הרץ את הפקודה הבאה כדי להפעיל את השירותים שבהם נשתמש בגוגל:
```bash
gcloud services enable run.googleapis.com cloudscheduler.googleapis.com artifactregistry.googleapis.com cloudbuild.googleapis.com
```

### 4. פריסת הפרויקט כ-Cloud Run Job
הפרויקט שלנו רץ כמשימה מתוזמנת (Job), לכן נשתמש ב-Cloud Run Jobs.
הרץ את הפקודה הבאה. הפקודה תיקח את הקוד, תבנה אותו (בעזרת ה-Dockerfile) ותעלה אותו לגוגל.
(שימו לב לשנות את הערכים של `YOUR_GEMINI_API_KEY`, `YOUR_EMAIL`, `YOUR_APP_PASSWORD` לערכים האמיתיים שלך מתוך קובץ ה-`.env`):

```bash
gcloud run jobs deploy ai-news-job \
  --source . \
  --region europe-west1 \
  --set-env-vars="GEMINI_API_KEY=YOUR_GEMINI_API_KEY,EMAIL_USER=YOUR_EMAIL,EMAIL_APP_PASSWORD=YOUR_APP_PASSWORD,NOTIFICATION_EMAIL=YOUR_EMAIL" \
  --max-retries 0 \
  --task-timeout 10m
```
*הערה: בחרנו באזור `europe-west1` (בלגיה) כי הוא קרוב וזול, אפשר לבחור אזורים אחרים.*

### 5. הגדרת התזמון (Cloud Scheduler)
כדי שהמשימה תרוץ כל יום ב-06:00 בבוקר שעון ישראל, נריץ את הפקודה הבאה:
```bash
gcloud scheduler jobs create http ai-news-trigger \
  --location europe-west1 \
  --schedule "0 6 * * *" \
  --time-zone "Asia/Jerusalem" \
  --uri "https://europe-west1-run.googleapis.com/apis/run.googleapis.com/v1/namespaces/PROJECT_ID/jobs/ai-news-job:run" \
  --http-method POST \
  --oauth-service-account-email="PROJECT_NUMBER-compute@developer.gserviceaccount.com"
```
*(החלף את `PROJECT_ID` ב-ID של הפרויקט, ואת `PROJECT_NUMBER` במספר הפרויקט. את שניהם ניתן למצוא בעמוד הבית של ה-Console).*

---

## הדרך השנייה: דרך הממשק של גוגל (Google Cloud Console)

אם אתה מעדיף לא להשתמש בשורת הפקודה, תוכל להשתמש בכלי הנקרא **Cloud Shell** (חלון פקודות קטן בתוך הדפדפן שלך באתר של גוגל).

1. ב-[Google Cloud Console](https://console.cloud.google.com/), לחץ על הסמל של הטרמינל (נראה כמו `>_`) למעלה בצד ימין כדי לפתוח את ה-**Cloud Shell**.
2. לאחר שהוא נפתח, עליך להעלות אליו את הקבצים של הפרויקט. לחץ על כפתור 3 הנקודות ב-Cloud Shell ובחר "Upload". תעלה את כל תיקיית הפרויקט.
3. נווט לתיקיית הפרויקט בתוך ה-Cloud Shell בעזרת הפקודה:
   ```bash
   cd name_of_the_folder_you_uploaded
   ```
4. כעת, תוכל להריץ את שלבים 3, 4, ו-5 מהמדריך של שורת הפקודה (הפעלת APIs, פריסה כ-Job והגדרת ה-Scheduler) ישירות בתוך ה-Cloud Shell הזה!

## בדיקה שהכל עובד

כדי לבדוק שהכל תקין, אפשר להריץ את המשימה באופן ידני:
1. ב-Google Cloud Console, חפש בשורת החיפוש למעלה: "Cloud Run".
2. עבור ללשונית "Jobs" (משימות).
3. לחץ על המשימה `ai-news-job` שיצרנו.
4. לחץ למעלה על הכפתור "Execute" (הפעל).
5. המתן מספר דקות. בלשונית "Executions" תוכל לראות אם המשימה הסתיימה בהצלחה (V ירוק). אם כן, בדוק את המייל שלך!

## זקוק לעזרה?
אם משהו לא עובד או שאתה מסתבך באחד השלבים, תוכל לכתוב לנו שגיאות או צילומי מסך ונעזור לך לפתור הכל!
