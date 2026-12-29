// Boshlang'ich ma'lumotlar: eski saytdagi (tmarkaz.academy.uz) haqiqiy sarlavha va sanalar.
// Yangiliklar va sahifa matnlari prisma/import-old-site.ts orqali eski saytdan olinadi.
// Xronika voqealari namuna sifatida kiritilgan (isApproved: false), markaz tasdiqlashi kerak.
import { PrismaClient, PublicationType } from '@prisma/client';

const prisma = new PrismaClient();

const publications: {
  slug: string; type: PublicationType; year: number; pages?: number; authors?: string;
  publisher?: string; language: string; coverColor: string; title: string;
}[] = [
  { slug: 'xalqaro-munosabatlarning-metodologik-jihatlari', type: 'textbook', year: 2023, authors: 'G. Yuldasheva', language: 'uz', coverColor: '#162C7A', title: 'Xalqaro munosabatlarning metodologik jihatlari' },
  { slug: 'fashizm-ustidan-galabaga-qoshgan-hissa', type: 'album', year: 2020, pages: 320, publisher: 'O‘zbekiston', language: 'uz', coverColor: '#1B3BA8', title: 'O‘zbekiston xalqining fashizm ustidan qozonilgan g‘alabaga qo‘shgan hissasi' },
  { slug: 'harakatlar-strategiyasi-yangi-ozbekiston-poydevori', type: 'monograph', year: 2020, pages: 302, authors: 'N. Saydaliyeva, F. Usarova', publisher: 'Nodirabegim', language: 'uz', coverColor: '#0E9F78', title: 'Harakatlar strategiyasi: Yangi O‘zbekiston poydevori' },
  { slug: 'noveyshaya-istoriya-uzbekistana', type: 'textbook', year: 2020, pages: 512, publisher: 'Nurafshon Business', language: 'ru', coverColor: '#3A2E8C', title: 'Новейшая история Узбекистана' },
  { slug: 'manbashunoslik', type: 'textbook', year: 2019, pages: 480, publisher: 'Turon-Iqbol', language: 'uz', coverColor: '#0F8FB3', title: 'Manbashunoslik' },
  { slug: 'sovremennye-mnogostoronnie-otnosheniya-v-tsentralnoy-azii', type: 'monograph', year: 2020, pages: 224, authors: 'М. Рахимов', publisher: 'Fan', language: 'ru', coverColor: '#2B4590', title: 'Современные многосторонние отношения в Центральной Азии' },
  { slug: 'sovremennaya-istoriya-i-mezhdunarodnye-otnosheniya-uzbekistana', type: 'monograph', year: 2020, pages: 192, authors: 'М. Рахимов', publisher: 'Fan', language: 'ru', coverColor: '#0C6E8A', title: 'Современная история и международные отношения Узбекистана' },
  { slug: 'harakatlar-strategiyasi-va-manaviy-madaniy-taraqqiyot', type: 'collection', year: 2018, pages: 216, publisher: 'Tamaddun', language: 'uz', coverColor: '#167C6B', title: 'O‘zbekiston Respublikasini rivojlantirishning Harakatlar strategiyasi va mamlakatning ma’naviy-madaniy taraqqiyoti' },
  { slug: 'ozbekistonning-mustaqillikka-erishish-tarixi', type: 'collection', year: 2019, pages: 360, publisher: 'Turon-Iqbol', language: 'uz', coverColor: '#1D4FC4', title: 'O‘zbekistonning mustaqillikka erishish tarixi' },
];

const timeline = [
  { date: '1991-08-31', label: 'Mustaqillik', title: 'Davlat mustaqilligi e’lon qilindi', text: 'O‘zbekiston Respublikasining davlat mustaqilligi e’lon qilindi. Eng yangi tarix shu sanadan boshlanadi.' },
  { date: '1992-03-02', label: 'BMT a’zoligi', title: 'O‘zbekiston BMTga a’zo bo‘ldi', text: 'O‘zbekiston Respublikasi Birlashgan Millatlar Tashkilotiga a’zo etib qabul qilindi.' },
  { date: '1992-12-08', label: 'Konstitutsiya', title: 'Konstitutsiya qabul qilindi', text: 'Mustaqil O‘zbekistonning Konstitutsiyasi qabul qilindi.' },
  { date: '1994-07-01', label: 'Milliy valyuta', title: 'So‘m muomalaga kiritildi', text: 'Milliy valyuta so‘m muomalaga kiritildi.' },
  { date: '2016-12-04', label: 'Prezident saylovi', title: 'Prezident saylovi', text: 'Shavkat Mirziyoyev O‘zbekiston Respublikasi Prezidenti etib saylandi.' },
  { date: '2017-02-07', label: 'Harakatlar strategiyasi', title: 'Harakatlar strategiyasi tasdiqlandi', text: '2017–2021-yillarda O‘zbekistonni rivojlantirishning beshta ustuvor yo‘nalishi bo‘yicha Harakatlar strategiyasi tasdiqlandi.' },
  { date: '2017-09-05', label: 'Valyuta islohoti', title: 'Valyuta bozori erkinlashtirildi', text: 'Milliy valyutaning erkin konvertatsiyasi joriy etildi.' },
  { date: '2018-03-15', label: 'Markaziy Osiyo', title: 'Markaziy Osiyo rahbarlarining birinchi maslahat uchrashuvi', text: 'Ostona shahrida Markaziy Osiyo davlatlari rahbarlarining birinchi maslahat uchrashuvi bo‘lib o‘tdi.' },
  { date: '2022-01-28', label: 'Taraqqiyot strategiyasi', title: 'Yangi O‘zbekiston taraqqiyot strategiyasi', text: '2022–2026-yillarga mo‘ljallangan Yangi O‘zbekistonning taraqqiyot strategiyasi qabul qilindi.' },
  { date: '2023-04-30', label: 'Yangi tahrir', title: 'Yangi tahrirdagi Konstitutsiya', text: 'Umumxalq referendumida yangi tahrirdagi Konstitutsiya qabul qilindi.' },
  { date: '2023-09-11', label: '«O‘zbekiston — 2030»', title: '«O‘zbekiston — 2030» strategiyasi', text: '«O‘zbekiston — 2030» strategiyasi tasdiqlandi.' },
];

async function main() {
  await prisma.publication.deleteMany();
  await prisma.timelineEvent.deleteMany();
  await prisma.journalIssue.deleteMany();

  for (const [i, p] of publications.entries()) {
    const { title, ...rest } = p;
    await prisma.publication.create({
      data: { ...rest, sortOrder: i, translations: { create: { locale: 'uz', title } } },
    });
  }
  for (const e of timeline) {
    await prisma.timelineEvent.create({
      data: {
        date: new Date(e.date),
        translations: { create: { locale: 'uz', label: e.label, title: e.title, text: e.text } },
      },
    });
  }
  await prisma.journalIssue.create({ data: { year: 2022, number: '1-2' } });
  console.log('Seed tayyor:', { publications: publications.length, timeline: timeline.length });
}

main().finally(() => prisma.$disconnect());
