# Coding Standards (Cross-Agent, Cross-Project)

> **Single source of truth.** This file is imported by `~/.claude/CLAUDE.md`
> (via `@C:/Users/ori2s/global-knowledge-base/rules/coding_standards.md`) and
> referenced explicitly by `~/.gemini/GEMINI.md`. Any change here applies to
> BOTH Claude and Gemini, in EVERY project. Personal preferences that are not
> code standards belong in `~/.claude/CLAUDE.md`, not here.
>
> כללי הברזל הללו מנוסחים בשפה ניטרלית: "הסוכן" / "כל סוכן AI" — לא "Claude"
> ולא "Gemini" — כך ששינוי במסמך הזה תקף לשני המודלים באותה מידה.

---

## 1. שפות וכלים (Languages & Tooling)

- **TypeScript מומלץ לפרויקטים חדשים** שאין בהם סיבה מוקדמת להעדיף אחרת.
  בפרויקטים קיימים — הסוכן יעקוב אחרי השפה שכבר בשימוש בפרויקט. אין לשנות שפה
  בפרויקט קיים בלי בקשה מפורשת מהמשתמש.
- כשעובדים ב-TypeScript/JavaScript: שימוש ב-ESModules (`import` / `export`)
  כברירת מחדל. CommonJS רק כשהפרויקט הקיים משתמש בזה.
- בכל שפה אחרת — הסוכן יזהה את conventions של הפרויקט מ-config files
  (`pyproject.toml`, `Cargo.toml`, `go.mod`, וכו') ויעקוב אחריהם.

## 2. סגנון כתיבה (Code Style)

- **שמות משתנים ופונקציות:** באנגלית.
  - `camelCase` לפונקציות ולמשתנים.
  - `PascalCase` למחלקות וטיפוסים.
  - `UPPER_SNAKE_CASE` לקבועים מודולריים.
- **פונקציות קצרות וממוקדות:** עקרון ה-Single Responsibility — פונקציה אחת,
  אחריות אחת. אם פונקציה גדלה מעבר ל-~40 שורות בלי סיבה ברורה, לפצל.
- **אין dead code:** קוד שכובה ע"י הערות יש למחוק, לא להשאיר מוקף ב-`/* */`.

## 3. הערות (Comments)

- **ברירת מחדל: לכתוב מעט הערות.** רק על WHY שלא מובן מן הקוד עצמו
  (הגבלות נסתרות, invariants עדינים, workarounds לבאגים ספציפיים).
- **לא לתעד WHAT** — שמות זיהוי טובים כבר עושים את זה.
- **לעקוב אחרי הסגנון הקיים בפרויקט.** אם פרויקט עברי קיים משתמש בהערות
  בעברית להסברים עסקיים — להמשיך באותו סגנון. אין כלל גורף.
- **לא להוסיף הערות-שיוך** ("נוסף ע"י X", "for the Y flow", "issue #123") —
  שייכות לתיאור PR, לא לקוד.

## 4. עיצוב ו-CSS (Design & CSS)

- **החלטת CSS framework נקבעת ברמת הפרויקט**, לא ברמת חוקים גלובליים.
  אין איסור כללי על Tailwind, Bootstrap, או כל ספריה אחרת.
- **כשמשתמשים בסקיל gstack `design-html`** — לפעול לפי בחירות הסקיל
  (הוא מייצר Pretext-native HTML/CSS ללא תלויות; אין לערב Tailwind בקוד שהוא
  מייצר אלא אם המשתמש ביקש זאת במפורש לפרויקט הספציפי).
- בפרויקט חדש: הסוכן ישאל מה ה-design system הרצוי לפני שיוסיף framework.

## 5. תוצרי קוד וגרף ידע (Code Artifacts & Knowledge Graph)

- כל קובץ או מודול שנוצר על ידי הסוכן בפרויקט שכולל Graphify ילווה בסט הערות
  ודוקומנטציה מינימלי אך מספיק כדי שסריקת Graphify הבאה תוכל למפות אותו ולעשות
  אותו נגיש לסוכנים אחרים.
- **הימנעות משכפול דעת:** אין להמציא חוקים נוספים שסותרים את `~/.claude/CLAUDE.md`
  או את ההתנהגות של סקילי gstack/superpowers. במקרה של ספק — הסקיל מנצח.

## 6. שמירת תבניות חוצות-פרויקטים

- אם הסוכן מזהה שייצר פתרון גנרי בעל שימוש חוזר בעתיד (תבנית CSS, סקריפט עזר,
  ארכיטקטורת רכיב), עליו להציע למשתמש להעביר עותק או תבנית של הפתרון לתיקייה
  המתאימה תחת `C:/Users/ori2s/global-knowledge-base/` (`rules/` או תיקייה
  ייעודית לתבניות אם תיווצר בעתיד). **לא להעתיק אוטומטית** — להציע ולחכות
  לאישור.

---

**קישורים קשורים:**
- העדפות אישיות של המשתמש: `~/.claude/CLAUDE.md`
- חוקי אינטגרציה עם הגרף: `agent_integration.md` (באותה תיקייה)
- חזון ראוטר עתידי (לא תשתית פעילה): `../vision/agent_routing.md`
