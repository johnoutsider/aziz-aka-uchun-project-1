# Eng yangi tarix markazi: yangi sayt

tmarkaz.academy.uz saytining yangi versiyasi. Konsepsiya va maket `docs/` papkasida.

## Tuzilma

- `apps/api`: NestJS + Prisma + PostgreSQL (port 4100, Swagger: `/api/docs`)
- `apps/web`: Next.js (port 3100)
- `docker-compose.yml`: lokal PostgreSQL (port 55440)

## Ishga tushirish

Docker Desktop yoqilgan bo‘lishi kerak.

```
npm install
npm run db:up
npm run db:migrate
npm run db:seed
npm run db:import
npm run dev:api
npm run dev:web
```

Sayt: http://localhost:3100

Birinchi marta: `apps/api/.env.example` ni `.env` ga, `apps/web/.env.example` ni `.env.local` ga nusxalang.

## Eslatma

- `db:seed` nashr, xronika va jurnal jadvallarini tozalab qayta to‘ldiradi.
- `db:import` eski saytdan (tmarkaz.academy.uz) yangiliklar va 4 ta sahifa matnini ko‘chiradi; qayta ishga tushirsa yozuvlar yangilanadi. Rasmlar hozircha eski sayt manzilidan ko‘rsatiladi.
- Baza sxemasini o‘zgartirishdan (`db:migrate`) oldin `dev:api` ni to‘xtating, aks holda Windows’da Prisma fayli band bo‘lib qoladi.
- Xronika voqealari namuna (`isApproved: false`), markaz tasdiqlashi kerak.
- Hozircha faqat o‘zbekcha (lotin) matnlar bor; `/oz`, `/ru`, `/en` manzillari ishlaydi, lekin o‘zbekcha matnni ko‘rsatadi.

## Fon videolari

Bosh ekranda to‘rtta video navbat bilan almashadi (`apps/web/public/video/`, 720p, jami 15 MB atrofida). Hammasi Pexels’dan, litsenziyasi bepul, muallifni ko‘rsatish shart emas:

- `registon.mp4`: Samarqand, Registon, https://www.pexels.com/video/timeless-beauty-of-samarkand-s-registan-square-32485939/
- `toshkent.mp4`: Toshkent, Hazrati Imom majmuasi, https://www.pexels.com/video/sunset-mosque-17874610/
- `buxoro-1.mp4`: Buxoro, https://www.pexels.com/video/exterior-view-of-arabic-style-building-9834828/
- `bayroq.mp4`: Davlat bayrog‘i, https://www.pexels.com/video/uzbekistan-flag-waving-against-clear-sky-39064922/ (tik video, kadr `pos` bilan tanlanadi)
- `temur-muzeyi.mp4`: Pixabay 87424, Temuriylar tarixi davlat muzeyi, 18.9 s (1080p)

Ro‘yxat va yozuvlar `apps/web/src/lib/i18n.ts` dagi `vhero.clips` da. Markazning o‘z videolari bo‘lsa, shu yerda almashtiriladi.

## Yangi alifbo

Matnlar manbada amaldagi lotin yozuvida (o‘, g‘, sh, ch) saqlanadi; saytda ko‘rsatishda `apps/web/src/lib/newuz.ts` ularni ö, ğ, ş, ç ga o‘giradi. Avvalgi yozuvga qaytish uchun shu fayldagi `NEW_ALPHABET` ni `false` qiling.

## Serverga joylash

Sayt serverda `/opt/tmarkaz` papkasida Docker bilan ishlaydi (`docker-compose.prod.yml`, sozlamalar `.env.prod` da, u git'ga kirmaydi).

Yangilash: o'zgarishni `main` tarmog'iga yuklang. Server har 2 daqiqada GitHub'ni tekshiradi (`scripts/server-update.sh`, systemd `tmarkaz-update.timer`) va yangi commit bo'lsa saytni qayta yig'adi. Qayta yig'ish paytida sayt taxminan bir daqiqa ochilmaydi. Jurnal: `/var/log/tmarkaz-update.log`.
