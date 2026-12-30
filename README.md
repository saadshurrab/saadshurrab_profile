# موقع سعد شراب + المساعد كايو

## تشغيل محلي (Node 18 أو أحدث)
1. الخادم: `cd kayo-server` ثم `GEMINI_API_KEY=مفتاحك npm start`
2. الموقع: في المجلد الرئيسي انسخ `.env.example` إلى `.env` وضع `REACT_APP_KAYO_URL=http://localhost:3001` ثم `npm install && npm start`

## النشر على Render
- Web Service للخادم: Root Directory = `kayo-server`، أمر التشغيل `npm start`، والمتغيرات `GEMINI_API_KEY` و `ALLOWED_ORIGIN` (رابط موقعك).
- Static Site للموقع: Build = `npm install && npm run build`، Publish = `build`، والمتغير `REACT_APP_KAYO_URL` (رابط الخادم). أعد النشر بعد تغييره.
- أضف قاعدة Rewrite من `/*` إلى `/index.html`.

## تحديث معلومات المساعد
بعد تعديل `src/data.js` شغّل `node kayo-server/build-about.js`.

لا تضع مفتاح Gemini داخل كود الموقع أبداً.
