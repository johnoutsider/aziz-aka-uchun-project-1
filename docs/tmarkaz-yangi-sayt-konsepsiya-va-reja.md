# tmarkaz.academy.uz: yangi sayt konsepsiyasi va yaratish rejasi

Sana: 25.12.2026
Obyekt: O‘zbekiston Respublikasi Fanlar akademiyasi huzuridagi O‘zbekistonning eng yangi tarixi masalalari bo‘yicha Muvofiqlashtiruvchi-metodik markaz rasmiy sayti
Stek: backend NestJS, frontend Next.js

---

## 1. Hozirgi sayt: nima bor

Sayt 2021-yilda Fanlar akademiyasining umumiy shabloni asosida qilingan (Yii, jQuery, Bootstrap 4). Uch tilda: o‘zbek, rus, ingliz.

| Bo‘lim | Ichidagi mazmun | Holati |
|---|---|---|
| Markaz haqida | Tashkil etilish asoslari (2012-yil 1694-son, 2017-yil 2789 va 3105-son qarorlar), maqsad, uchta bo‘lim | Matn bor, lekin bitta uzun abzas |
| Tashkiliy tuzilma | 15 shtat birligi | Faqat rasm |
| Rahbariyat | Direktor va o‘rinbosar | Bor, shaxsiy pochta manzillari bilan |
| Bo‘limlar va laboratoriya | 3 bo‘lim, Fanlararo tadqiqotlar laboratoriyasi | Sahifalar bo‘sh |
| Jurnal | «O‘zbekiston eng yangi tarixining dolzarb masalalari» (ISSN 2181-8231, 2018-yildan, yiliga 2 son), tahrir hay’ati, maqola talablari | Faqat bitta son yuklangan (2022-yil 1-2) |
| Nashrlar | 15 ga yaqin kitob, darslik, monografiya (2018–2023) | Hammasi bitta uzun sahifada, katalog yo‘q |
| Hujjatlar | Prezident qarori matni | Matn sahifaga ko‘chirib qo‘yilgan, fayl va reyestr yo‘q |
| Yangiliklar | 15 ta yangilik | Ishlaydi |
| Tadbirlar, Fotogalereya | | Bo‘sh («Hech nima topilmadi») |
| Maqolalar | 2 ta (2021, 2022) | Muallif: «Administrator» |
| Xalqaro hamkorlik | Yangilik, esse va hisobotlar aralash | 17 ming belgili bitta sahifa |

## 2. Asosiy kamchiliklar

**Ishonchga putur yetkazadiganlar**
- Tepada doimiy «Sayt sinov rejimida ishlamoqda» yozuvi, pastda «2021».
- Futerdagi barcha havolalar ishlamaydi (`#`), ijtimoiy tarmoq tugmalari markaz sahifasiga emas, t.me va instagram.com bosh sahifasiga olib boradi.
- Aloqa ma’lumotlari markazniki emas, akademiyaniki (info@academy.uz). Manzil va xarita yo‘q.
- Ko‘rishlar soni deyarli hamma joyda 256, ya’ni haqiqiy emas.
- O‘zbekcha sahifada inglizcha yozuvlar («About Us», «Useful links», «To connect», «Author»), kirill va lotin aralash, imlo xatolari («Labaratoriya», «junrnal», «rivojlaniş»).

**Mazmun va tuzilma**
- Markazning asosiy boyligi (jurnal, kitoblar, ekspertiza) saytda deyarli ko‘rinmaydi: jurnalning 8 yillik arxividan bitta son, kitoblar katalogsiz.
- Yangiliklar sana bo‘yicha noto‘g‘ri tartiblangan, qidiruv va filtr amalda foydasiz.
- Bosh sahifada markaz nima ish qilishi haqida bir og‘iz gap yo‘q: banner, yangilik, bo‘sh bloklar.

**Texnik**
- Meta tavsif, Open Graph, schema.org yo‘q: Google va Telegram’da havola chiroyli chiqmaydi, maqolalar Google Scholar’da indekslanmaydi.
- Eskirgan kutubxonalar (jQuery UI 1.11, Bootstrap 4.0), ishlamay qolgan tashqi tahlil skripti.
- Mobil ko‘rinish shablon darajasida.

## 3. Yangi sayt konsepsiyasi

### 3.1. Asosiy g‘oya

> **«Eng yangi tarix: manba, tadqiqot, ta’lim»**
> Sayt idoraning e’lonlar taxtasi emas, O‘zbekistonning eng yangi tarixi bo‘yicha **ishonchli ilmiy manba** bo‘ladi.

Hozir sayt «biz kimmiz» degan savolga javob beradi. Yangi sayt «bu yerdan nima olaman» degan savolga javob berishi kerak:

| Kim keladi | Nima uchun | Yangi saytda nima topadi |
|---|---|---|
| Tadqiqotchi, doktorant | Maqola o‘qish, jurnalga maqola berish | Jurnal arxivi, har bir maqola alohida sahifada, onlayn topshirish |
| Tarix o‘qituvchisi | O‘quv-metodik adabiyot | Nashrlar katalogi, xronika, yuklab olinadigan materiallar |
| Darslik muallifi, nashriyot | Ekspertizadan o‘tkazish | Ekspertiza tartibi, onlayn ariza, holatni kuzatish |
| Xorijiy hamkor | Markaz bilan tanishish | Inglizcha to‘liq versiya, hamkorlar va loyihalar |
| Jurnalist, keng jamoatchilik | Yangilik, ma’lumot | Yangiliklar, tadbirlar taqvimi, xronika |
| Yuqori tashkilot | Ochiqlik talablari | Hujjatlar reyestri, korrupsiyaga qarshi bo‘lim, murojaat |

### 3.2. Saytni boshqalardan ajratadigan beshta yechim

1. **«Xronika»: eng yangi tarixning interaktiv vaqt chizig‘i.** 1991-yildan bugungacha asosiy voqealar, har biri markaz nashrlari, jurnal maqolalari va hujjatlarga bog‘langan. Bu saytning «imzo» elementi va bosh sahifaning markazi. Boshqa hech bir ilmiy muassasa saytida yo‘q, markazning mavzusidan to‘g‘ridan-to‘g‘ri kelib chiqadi.
2. **Jurnal to‘laqonli ilmiy nashr platformasi sifatida.** Sonlar arxivi, har bir maqola uchun sahifa (annotatsiya uch tilda, kalit so‘zlar, muallif, PDF, «iqtibos keltirish» tugmasi), Google Scholar uchun meta teglar, onlayn maqola topshirish va holatini kuzatish.
3. **Nashrlar kutubxonasi.** Muqovali kartochkalar, tur (darslik, monografiya, to‘plam), yil, til va muallif bo‘yicha filtr, PDF yoki sotib olish joyi.
4. **Ekspertiza xizmati.** Markazning eng noyob vazifasi (tarix bo‘yicha adabiyotlarni ekspertizadan o‘tkazish) alohida xizmat sahifasi bo‘ladi: tartib, muddat, kerakli hujjatlar, onlayn ariza.
5. **Olimlar profillari.** Har bir xodim: ilmiy daraja, yo‘nalish, nashrlari, ORCID va Google Scholar havolasi. Rahbariyat sahifasidagi ikki kishilik ro‘yxat o‘rniga jamoa ko‘rinadi.

### 3.3. Sayt tuzilmasi (yangi menyu)

```
Bosh sahifa
Markaz         → Markaz haqida · Rahbariyat · Tuzilma · Bo‘limlar va laboratoriya · Jamoa · Jamoatchilik kengashi
Tadqiqot       → Yo‘nalishlar · Loyihalar · Xorijiy tadqiqotlar monitoringi
Jurnal         → Jurnal haqida · Sonlar arxivi · Tahrir hay’ati · Mualliflarga · Maqola yuborish
Nashrlar       → Katalog (kitob, darslik, monografiya, to‘plam)
Xronika        → Interaktiv vaqt chizig‘i
Ekspertiza     → Tartib · Ariza · Holatni tekshirish
Yangiliklar    → Yangiliklar · Tadbirlar · Media (foto, video)
Hamkorlik      → Xalqaro hamkorlik · Hamkorlar · Memorandumlar
Hujjatlar      → Me’yoriy hujjatlar reyestri · Ochiq ma’lumotlar · Korrupsiyaga qarshi kurashish
Aloqa          → Manzil, xarita · Murojaat · Vakansiyalar
```

Hozirgi 6 ta menyu bandi saqlanadi, lekin «Xalqaro hamkorlik» ichidagi aralash matnlar yangilik, maqola va loyihalarga ajratiladi.

## 4. Dizayn: rasmiy, lekin ko‘zga tashlanadigan

Yo‘nalish nomi: **«Zamonaviy arxiv»**. Ilmiy jurnal va muzey saytlari estetikasi, davlat sayti intizomi bilan.

**Rang**
- Asosiy: to‘q siyoh ko‘k `#0E2A47` (rasmiylik, ilm).
- Fon: iliq qog‘oz oq `#FAF8F4` (arxiv hujjati hissi).
- Urg‘u: FA logotipidagi yashil `#1F8A4C` va faqat muhim nuqtalarda qizil `#C8322B`.
- Qo‘shimcha: oltinrang chiziq `#B08D4F` (bezak, ajratgich).

**Shrift** (lotin va kirillni to‘liq qo‘llaydigan)
- Sarlavhalar: serifli (Source Serif 4 yoki PT Serif), akademik ohang beradi.
- Matn va interfeys: Inter yoki Golos Text.
- Yillar va raqamlar: juda katta, ingichka serif raqamlar («1991», «2017»).

**Ko‘zga tashlanadigan elementlar**
- **Hero:** aylanuvchi banner o‘rniga bitta kuchli ekran. Chapda shior va ikki tugma («Jurnal», «Nashrlar»), o‘ngda ikki rangli (duotone) arxiv surati, pastda gorizontal vaqt chizig‘i, yillar ustiga borganda voqea ochiladi.
- **Raqamlar bloki:** sanab chiquvchi ko‘rsatkichlar (jurnal sonlari, nashrlar, hamkor davlatlar, konferensiyalar).
- **Kitob javoni:** nashrlar muqovasi yengil hajm va soya bilan, ustiga borganda ochiladi.
- **Milliy naqsh:** girih geometriyasi ingichka chiziq ko‘rinishida fon va ajratgichlarda. Rangli bezak emas, nozik grafik.
- **Harakat:** faqat ma’noli joyda (sahifa ochilishi, vaqt chizig‘i, raqamlar). `prefers-reduced-motion` hurmat qilinadi.
- **To‘q futer:** haqiqiy aloqa ma’lumotlari, xarita, ishlaydigan havolalar.

**Rasmiy sayt talablari** (boshidan dizaynga kiritiladi)
- Davlat ramzlari (gerb, bayroq, madhiya) va ishonch telefoni yuqori panelda.
- Zaif ko‘ruvchilar uchun maxsus rejim: shrift o‘lchami, kontrast, oq-qora ko‘rinish. WCAG 2.1 AA.
- Tillar: o‘zbek (lotin), o‘zbek (kirill), rus, ingliz.
- Murojaatlar portaliga va my.gov.uz ga havola, sayt xaritasi, qidiruv, oxirgi yangilanish sanasi.
- `.uz` domeni va O‘zbekiston hududidagi server.
- Ishga tushirishdan oldin davlat organlari rasmiy veb-saytlariga qo‘yiladigan amaldagi talablar matni bilan band-ma-band solishtiriladi (aniq hujjat raqami buyurtmachi bilan tekshiriladi).

## 5. Texnik arxitektura

```
                ┌────────────── Nginx (HTTPS, kesh) ──────────────┐
                │                                                  │
        Next.js (apps/web)                               NestJS (apps/api)
   ochiq sayt + /admin paneli                    REST API, Swagger, JWT, RBAC
   SSG/ISR, next-intl, Tailwind                         │
                                        ┌───────────────┼───────────────┐
                                   PostgreSQL        MinIO (S3)        Redis
                                  (Prisma ORM)     fayl, PDF, rasm    kesh, navbat
```

**Monorepo** (pnpm + Turborepo): `apps/web`, `apps/api`, `packages/shared` (umumiy turlar va validatsiya sxemalari).

**Frontend: Next.js (App Router)**
- Server komponentlar va ISR: sahifalar statik tezlikda, kontent o‘zgarganda API webhook orqali qayta yig‘iladi.
- `next-intl` bilan `/uz`, `/oz`, `/ru`, `/en` yo‘llari. Kirill versiyasi lotindan avtomatik transliteratsiya, muharrir tuzatishi mumkin.
- Tailwind CSS + shadcn/ui (asos), Framer Motion (animatsiya).
- SEO: `generateMetadata`, Open Graph rasmlari, `sitemap.xml`, schema.org (`Organization`, `NewsArticle`, `ScholarlyArticle`, `Book`), Google Scholar uchun `citation_*` teglar.
- Eski manzillardan yangisiga 301 yo‘naltirishlar (`/sahifalar/...`, `/yangiliklar/...`).

**Backend: NestJS**

| Modul | Vazifasi |
|---|---|
| `auth`, `users` | JWT + refresh, rollar: admin, muharrir, jurnal muharriri, ekspert, muallif |
| `pages` | Statik sahifalar (blokli tahrir, 4 til) |
| `news`, `events` | Yangilik, tadbir, taqvim |
| `journal` | Sonlar, maqolalar, mualliflar, tahrir hay’ati |
| `submissions` | Maqola topshirish, taqriz bosqichlari, holat, xabarnoma |
| `publications` | Nashrlar katalogi |
| `timeline` | Xronika voqealari va ularning bog‘lanishlari |
| `expertise` | Ekspertiza arizalari va holati |
| `staff`, `departments` | Xodimlar, bo‘limlar, tuzilma |
| `documents` | Hujjatlar reyestri (lex.uz havolasi bilan) |
| `partners`, `media` | Hamkorlar, foto va video |
| `appeals` | Murojaat shakli |
| `files` | MinIO ga yuklash, rasm o‘lchamlarini tayyorlash |
| `search` | PostgreSQL to‘liq matnli qidiruv (keyin kerak bo‘lsa Meilisearch) |
| `audit` | Kim nimani o‘zgartirgani jurnali |

**Ma’lumotlar bazasi (asosiy jadvallar):** `User`, `Page`, `News`, `Event`, `JournalIssue`, `Article`, `Author`, `Submission`, `Review`, `Publication`, `TimelineEvent`, `ExpertiseRequest`, `Staff`, `Department`, `Document`, `Partner`, `MediaAlbum`, `File`, `Appeal`, `AuditLog`. Ko‘p tilli maydonlar alohida `*Translation` jadvallarida.

**Xavfsizlik va ishonchlilik:** rate limit, Helmet, CSRF himoyasi, fayl turi va hajmini tekshirish, har kungi zaxira nusxa, Docker Compose bilan joylash, CI (lint, test, build).

**Tezlik maqsadi:** Lighthouse 90+ (mobil), LCP 2,5 soniyadan kam.

## 6. Bosqichma-bosqich reja

Muddatlar taxminiy, bitta dasturchi va bitta kontent mas’uli hisobida.

| № | Bosqich | Nima qilinadi | Natija | Muddat |
|---|---|---|---|---|
| 0 | Tayyorgarlik | Buyurtmachi bilan konsepsiyani kelishish; kontent inventari; rasmiy talablar ro‘yxati; logotip, suratlar, jurnal sonlari PDF larini yig‘ish | Tasdiqlangan texnik topshiriq | 1 hafta |
| 1 | Dizayn | Rang, shrift, komponentlar tizimi; bosh sahifa va 5 ta ichki sahifa maketi (desktop, mobil) | Tasdiqlangan maket | 2 hafta |
| 2 | Asos | Monorepo, Docker, baza sxemasi, auth, rollar, fayllar, admin panel karkasi | Ishlaydigan admin panel | 2 hafta |
| 3 | Ochiq sayt (1-navbat) | Bosh sahifa, Markaz, Yangiliklar, Tadbirlar, Nashrlar, Hujjatlar, Aloqa, 4 til, maxsus rejim, qidiruv | Eski saytni to‘liq almashtira oladigan versiya | 3 hafta |
| 4 | Jurnal va Xronika | Jurnal arxivi, maqola sahifalari, Scholar teglari, vaqt chizig‘i | Saytning «imzo» qismlari | 2 hafta |
| 5 | Onlayn xizmatlar (2-navbat) | Maqola topshirish, ekspertiza arizasi, holat kuzatuvi, xabarnomalar | Shaxsiy kabinet | 2–3 hafta |
| 6 | Kontent va sinov | Eski saytdan ko‘chirish (skript bilan), imlo tekshiruvi, tarjima, 301 yo‘naltirish, xavfsizlik va tezlik sinovi | Ishga tayyor sayt | 1–2 hafta |
| 7 | Ishga tushirish | Serverga joylash, domenni ulash, admin uchun qo‘llanma va o‘quv | Jonli sayt | 3–4 kun |

Jami: 1-navbat (0–4, 6, 7 bosqichlar) taxminan 10–11 hafta; onlayn xizmatlar bilan 13–14 hafta.

**Birinchi navbatdagi eng kichik to‘plam (MVP):** 0–3 va 6–7 bosqichlar. Jurnal va Xronika keyingi relizda qo‘shilishi mumkin, lekin dizaynda ularga joy boshidan ajratiladi.

## 7. Kontent bo‘yicha zarur ishlar (dasturdan mustaqil)

Yangi dizayn bo‘sh sahifalarni yashirmaydi, shuning uchun parallel ravishda:
- Jurnalning 2018-yildan beri chiqqan barcha sonlari PDF holida va maqolalar ro‘yxati.
- Har bir bo‘lim va laboratoriya uchun 1 abzas tavsif va xodimlar ro‘yxati, suratlari.
- Nashrlar muqovalari sifatli rasmda.
- Xronika uchun 40–60 ta asosiy voqea (sana, qisqa matn, surat, manba). Buni markaz olimlari tayyorlaydi, saytning eng qimmatli qismi shu.
- Markazning o‘z aloqa ma’lumotlari: manzil, telefon, rasmiy pochta, ijtimoiy tarmoq sahifalari.
- Ekspertiza tartibi rasmiy matni.

## 8. Buyurtmachi bilan aniqlanadigan savollar

1. Maqola topshirish va ekspertiza arizasi birinchi relizda kerakmi yoki keyingi navbatdami?
2. Sayt qayerda joylashadi: akademiya serveridami yoki alohida?
3. Akademiya saytlari uchun majburiy umumiy shablon yoki brend qo‘llanmasi bormi, dizaynda qanchalik erkinmiz?
4. Xronika mazmunini kim tayyorlaydi va tasdiqlaydi?
5. Admin panelda kontentni necha kishi kiritadi, ularning rollari qanday?
