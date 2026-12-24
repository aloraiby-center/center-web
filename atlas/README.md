# أطلس الجسم — سنتر العريبي

أطلس تشريح تفاعلي ثلاثي الأبعاد بالعربي، بيشتغل من المتصفح من غير حساب ومن غير تتبع.

## الرفع على المنصة
انسخ محتويات الفولدر ده في مجلد `atlas/` جوه ريبو `center-web`،
وسيب كل الملفات زي ما هي (المسارات كلها نسبية).
الرابط هيبقى: https://aloraiby-center.github.io/center-web/atlas/

مفيش أي خطوة build: الملفات جاهزة (HTML/CSS/JS + الموديلات).

## الملفات
- `index.html` — الصفحة
- `app.js` — العرض والتفاعل (three.js)
- `styles.css` — التصميم
- `data/catalog.json` — كتالوج الأعضاء (٤٢ عضو، ٩ أجهزة) بالعربي والإنجليزي
- `models/*.bin` — موديلات مضغوطة، ملف لكل جهاز
- `vendor/three.module.min.js` — three.js r160
- `sw.js` + `manifest.webmanifest` — تشغيل أوفلاين وتثبيت على الشاشة الرئيسية

## الحقوق
- الموديلات: BodyParts3D 4.0، © The Database Center for Life Science، رخصة CC BY 4.0.
- الحنجرة (وأي عضو إضافي من NIH 3D): NIH 3D / Human Reference Atlas، مبني على Visible Human Dataset (NLM)، رخصة CC BY 4.0 — https://3d.nih.gov/collections/40
  الإسناد لازم يفضل ظاهر في فوتر الصفحة.
- three.js: MIT.
- الواجهة والأيقونات: من عمل السنتر.
- المحتوى للتعليم والشرح، مش للتشخيص أو العلاج.
