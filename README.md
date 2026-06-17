<div dir="rtl">

# מערכת ניטור מכווני טיסה

מערכת Web לניטור וקליטת נתוני מכווני טיסה בזמן אמת.

המערכת מאפשרת להזין נתוני טיסה (Altitude, HSI, ADI) דרך ממשק משתמש,
לשלוח אותם לשרת ולצפות בהם באופן ויזואלי או טקסטואלי:

- **Altitude** – גובה (0–3000), מוצג כבר אנכי
- **HSI** – כיוון מצפן (0–360), מוצג כעיגול מסתובב
- **ADI** – זווית אופק (100- עד 100), העיגול כחול כשהערך ≤ 0, ירוק כשהערך > 0

## פונקציונליות

- כפתור **TEXT** – הצגת ערכי המכווונים כטקסט
- כפתור **VISUAL** – הצגה ויזואלית גרפית של המכווונים
- כפתור **+** – פתיחת דיאלוג להזנת נתונים חדשים ושליחתם לשרת
- הנתונים נשמרים ב-MongoDB דרך REST API

## טכנולוגיות

- **Backend:** Node.js, Express, TypeScript
- **Frontend:** React, TypeScript, Vite
- **DB:** MongoDB

## הוראות הרצה

### שרת (Server)

```bash
cd server
npm install
npm run dev
```

### לקוח (Client)

```bash
cd client
npm install
npm run dev
```

## צילומי מסך

**דיאלוג הזנת נתונים**  
<img width="1915" height="907" alt="Image" src="https://github.com/user-attachments/assets/1be692dc-6065-4aa1-979d-f4bbccaf687a" />

**תצוגה ויזואלית**  
<img width="1915" height="903" alt="Image" src="https://github.com/user-attachments/assets/259fa2d6-9861-49b4-b1ec-2f7d3cff2890" />

**תצוגת טקסט**  
<img width="1916" height="906" alt="Image" src="https://github.com/user-attachments/assets/d3a96b35-4f76-4e69-a8c3-a9d56225201c" />

</div>
