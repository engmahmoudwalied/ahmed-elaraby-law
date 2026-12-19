# موقع المستشار أحمد العربي

Next.js 16 + Tailwind CSS 4 + Framer Motion

## التشغيل
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # نسخة الإنتاج
```

## تعديل البيانات
كل البيانات (الرقم، العنوان، المواعيد، الدومين، التخصصات، الخدمات) في ملف واحد: `lib/site.ts`

- الألوان والأنيميشن: `app/globals.css` (جزء `@theme`)
- الخطوط: Cairo للعناوين والاسم (Black 900) + IBM Plex Sans Arabic للنص — متخزنة في المشروع عن طريق @fontsource، ومتعرفة في `app/layout.tsx` و `app/globals.css`

## الرفع على النت وظهوره في جوجل
1. ارفع المشروع على GitHub واربطه بـ Vercel (مجاني).
2. اشتري دومين واربطه بالمشروع، وغيّر `url` في `lib/site.ts`.
3. ضيف الموقع في Google Search Console وابعت `/sitemap.xml`.
4. اعمل Google Business Profile للمكتب عشان يظهر على الخريطة.
