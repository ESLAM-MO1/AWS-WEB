# AWS | تطبيقات، ألعاب وذكاء اصطناعي

موقع AWS مبني بـ Next.js 16 (App Router) و TypeScript. الواجهة ثنائية اللغة (عربي/إنجليزي) مع系统性 تصميم داكن بهوية اللايم وصورة الأسد.

## التشغيل محليًا

```bash
npm install
npm run dev
```

- الموقع: http://localhost:3000 (يحوّل تلقائيًا إلى `/ar`)
- العربي: http://localhost:3000/ar
- الإنجليزي: http://localhost:3000/en
- الأدمن: http://localhost:3000/ar/admin

## الصفحات

كل صفحة موجودة بلغتين تحت `/ar` و `/en`:

- `/` الرئيسية
- `/apps` و `/games` و `/ai` — كورسات وباقات فقط (بدون قسم خدمات)
- `/contact` التواصل (فورم + واتساب + تليجرام)
- `/information` المعلومات والدفع (حسابات بنكية، بطاقة، طرق دفع)
- `/admin` لوحة التحكم

## لوحة التحكم

كلمة المرور في `.env.local` عبر `ADMIN_PASSWORD` و `ADMIN_SECRET`. الافتراضية محليًا: `aws-admin` (غيّرها قبل النشر).

كل التعديلات تُحفظ في `data/site.json` و `data/messages.json` وتظهر فورًا على الموقع باللغتين (هايutaione النصوص ثنائية اللغة، المحتوى والأسعار مشتركة).

## الأصول

- صورة الأسد اشتُقت من الصورة الأصلية بحذف شريط "AWS PRO"، وموجودة في:
  - `public/images/lion-backdrop.jpg` — خلفية الهيرو والصفحات
  - `public/images/lion-clean.png` — كروت الموقع
  - `public/images/lion-icon.png` و `public/favicon.ico` — أيقونة الموقع
- الخطوط كلها محلية في `public/fonts` (لا يوجد أي CDN).

## البنية

```
app/[locale]/        الصفحات باللغتين + لوحة التحكم
app/api/             واجهات التواصل والأدمن
components/          المكونات المشتركة (Header, Footer, ServicePage, PaymentCards, admin)
lib/                 الأنواع، البيانات، القاموس ثنائي اللغة، والتخزين
proxy.ts             تحويل المسارات إلى اللغة الافتراضية
public/              الأصول والخطوط
scripts/make_lion.py توليد صور الأسد من الصورة الأصلية
```
