import { deepNewUz, toNewUz } from "./newuz";

export const LOCALES = ["uz", "oz", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_LABELS: Record<Locale, string> = { uz: toNewUz("O‘z"), oz: "Ўз", ru: "Ру", en: "En" };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

const uz = {
  siteName: "O‘zbekistonning eng yangi tarixi markazi",
  academy: "O‘zbekiston Respublikasi Fanlar akademiyasi",
  academyShort: "O‘zR Fanlar akademiyasi",
  fullName:
    "O‘zbekistonning eng yangi tarixi masalalari bo‘yicha Muvofiqlashtiruvchi-metodik markaz",
  description:
    "Markaz O‘zbekistonning eng yangi tarixini tadqiq etadi, o‘quv va ilmiy-metodik adabiyotlarni ekspertizadan o‘tkazadi hamda «O‘zbekiston eng yangi tarixining dolzarb masalalari» jurnalini nashr qiladi.",
  hotline: "Ishonch telefoni: (+998) 71 233-56-23",
  utilMail: "info@academy.uz",
  utilPhone: "(+998) 71 200-00-36",
  a11y: "Maxsus rejim",
  search: "Qidiruv",
  nav: [
    { path: "/markaz", label: "Markaz" },
    { path: "/jurnal", label: "Jurnal" },
    { path: "/nashrlar", label: "Nashrlar" },
    { path: "/#xronika", label: "Xronika" },
    { path: "/#ekspertiza", label: "Ekspertiza" },
    { path: "/yangiliklar", label: "Yangiliklar" },
  ],
  common: {
    home: "Bosh sahifa",
    all: "Barchasi",
    prev: "Oldingi",
    next: "Keyingi",
    empty: "Hozircha ma’lumot yo‘q.",
    backToNews: "Barcha yangiliklar",
    updated: "Manba: markazning amaldagi sayti",
    menu: "Menyu",
  },
  about: { title: "Markaz haqida", eyebrow: "Markaz" },
  journalPage: {
    issues: "Sonlar arxivi",
    issue: "son",
    noPdf: "PDF hali yuklanmagan",
    download: "PDF yuklab olish",
    board: "Tahrir hay’ati",
    rules: "Mualliflarga: maqola talablari",
    about: "Jurnal haqida",
    tabs: { about: "Jurnal haqida", board: "Tahrir hay’ati", authors: "Mualliflarga", archive: "Sonlar arxivi" },
    passport: "Jurnal pasporti",
    current: "Joriy son",
    ctaTitle: "Maqolangizni yuboring",
    ctaText: "Maqolalar o‘zbek, rus va ingliz tillarida qabul qilinadi va tahrir hay’ati tomonidan taqriz qilinadi.",
    ctaLink: "Talablar bilan tanishish",
    office: "Tahririyat",
    officeAddress: "Toshkent sh., Ya. G‘ulomov ko‘chasi, 70-uy, 2-qavat",
    officePhone: "+998 71 233-37-01",
    officeMail: "uzconhistory@academy.uz",
    chief: "Rahbariyat",
    members: "Tahrir hay’ati a’zolari",
    membersCount: "a’zo",
  },
  hero: {
    parent: "O‘zbekiston Respublikasi Fanlar akademiyasi huzuridagi",
    title: "O‘zbekistonning eng yangi tarixi masalalari bo‘yicha Muvofiqlashtiruvchi-metodik markaz",
    tagline: "Manba, tadqiqot, ta’lim",
    about: "Markaz haqida",
    chronicle: "Xronikani ko‘rish",
    panelLabel: "Tarixda shu sana",
  },
  vhero: {
    kicker: "O‘zbekiston Respublikasi Fanlar akademiyasi huzuridagi Muvofiqlashtiruvchi-metodik markaz",
    clips: [
      { src: "/video/registon.mp4", label: "Samarqand · Registon", seconds: 11 },
      { src: "/video/bayroq.mp4", label: "Davlat bayrog‘i", seconds: 7.4, pos: "50% 58%" },
      { src: "/video/toshkent.mp4", label: "Toshkent · Hazrati Imom", seconds: 16 },
      { src: "/video/temur-muzeyi.mp4", label: "Temuriylar tarixi muzeyi", seconds: 18.9 },
      { src: "/video/buxoro-1.mp4", label: "Buxoro · Madrasa", seconds: 12.1 },
    ],
    titleA: "O‘zbekiston eng yangi tarixining",
    titleB: "dolzarb masalalari",
    sub: "Markaz O‘zbekistonning eng yangi tarixini tadqiq etadi, o‘quv va ilmiy-metodik adabiyotlarni ekspertizadan o‘tkazadi hamda shu nomdagi fanlararo ilmiy jurnalni nashr qiladi.",
    read: "Jurnalni o‘qish",
    submit: "Maqola yuborish",
    about: "Markaz haqida",
    pause: "Videoni to‘xtatish",
    play: "Videoni davom ettirish",
  },
  toc: {
    eyebrow: "Mundarija",
    title: "Saytda nima bor",
    items: [
      { path: "/jurnal", title: "Jurnal", text: "Sonlar arxivi, tahrir hay’ati va mualliflar uchun talablar." },
      { path: "/nashrlar", title: "Nashrlar", text: "Darsliklar, monografiyalar va ilmiy to‘plamlar katalogi." },
      { path: "/#xronika", title: "Xronika", text: "1991-yildan bugungacha bo‘lgan asosiy voqealar, Yangi O‘zbekiston davri." },
      { path: "/#ekspertiza", title: "Ekspertiza", text: "Tarix bo‘yicha adabiyotlarni ekspertizadan o‘tkazish tartibi." },
      { path: "/yangiliklar", title: "Yangiliklar", text: "Tadbirlar, hamkorlik va markaz hayoti." },
    ],
  },
  quick: [
    { path: "/jurnal", title: "Ilmiy jurnal", text: "Sonlar arxivi, tahrir hay’ati va maqola talablari" },
    { path: "/nashrlar", title: "Nashrlar", text: "Darslik, monografiya va ilmiy to‘plamlar katalogi" },
    { path: "/#ekspertiza", title: "Ekspertiza", text: "Tarix bo‘yicha adabiyotlarni ekspertizadan o‘tkazish" },
    { path: "/yangiliklar", title: "Yangiliklar", text: "Tadbirlar, hamkorlik va markaz hayoti" },
  ],
  chron: {
    eyebrow: "Xronika",
    title: "Eng yangi tarix yo‘li",
    text: "1991-yildan bugungi kungacha bo‘lgan asosiy voqealar.",
    era1: "Mustaqillikning ilk davri",
    era1Years: "1991–2016",
    era2: "Yangi O‘zbekiston",
    era2Badge: "2016-yildan bugungacha",
    era2Text: "Keng ko‘lamli islohotlar davri: Harakatlar strategiyasi, Yangi O‘zbekistonning taraqqiyot strategiyasi, yangi tahrirdagi Konstitutsiya va «O‘zbekiston — 2030» strategiyasi.",
    era2Link: "Shu davr bo‘yicha nashrlar",
  },
  links: {
    eyebrow: "Rasmiy manbalar",
    title: "Foydali havolalar",
    items: [
      { url: "https://president.uz", host: "president.uz", title: "O‘zbekiston Respublikasi Prezidentining rasmiy veb-sayti" },
      { url: "https://gov.uz", host: "gov.uz", title: "O‘zbekiston Respublikasi Hukumat portali" },
      { url: "https://academy.uz", host: "academy.uz", title: "O‘zbekiston Respublikasi Fanlar akademiyasi" },
      { url: "https://lex.uz", host: "lex.uz", title: "Qonunchilik ma’lumotlari milliy bazasi" },
      { url: "https://my.gov.uz", host: "my.gov.uz", title: "Yagona interaktiv davlat xizmatlari portali" },
      { url: "https://murojaat.gov.uz", host: "murojaat.gov.uz", title: "Jismoniy va yuridik shaxslarning murojaatlari portali" },
    ],
  },
  facts: [
    { value: "2012", sup: "", text: "Markaz Jamoatchilik kengashining ishchi organi sifatida tashkil etilgan" },
    { value: "2018", sup: "", text: "Jurnal shu yildan nashr etiladi, yiliga ikki son" },
    { value: "15", sup: "+", text: "Darslik, monografiya va ilmiy to‘plamlar chop etilgan" },
    { value: "3", sup: "+1", text: "Uchta ilmiy bo‘lim va Fanlararo tadqiqotlar laboratoriyasi" },
  ],
  activity: {
    eyebrow: "Faoliyat",
    title: "Markaz nima bilan shug‘ullanadi",
    about: "Markaz haqida",
    more: "Batafsil",
    apply: "Ariza berish",
    items: [
      { title: "Ilmiy tadqiqotlar va metodik adabiyotlar", text: "Tadqiqotlarni tashkil etish, o‘quv va ilmiy-metodik adabiyotlarni tayyorlash." },
      { title: "Adabiyotlar ekspertizasi", text: "Tarix bo‘yicha ma’naviy-ma’rifiy va o‘quv-uslubiy adabiyotlarni ekspertizadan o‘tkazish." },
      { title: "Xorijiy tadqiqotlar monitoringi", text: "Eng yangi tarix bo‘yicha xorijda olib borilayotgan tadqiqotlar tahlili va monitoringi." },
      { title: "Fanlararo tadqiqotlar laboratoriyasi", text: "Tarix va boshqa ijtimoiy-gumanitar fanlar tutashgan yo‘nalishlardagi tadqiqotlar." },
    ],
  },
  journal: {
    eyebrow: "Jurnal",
    kind: "Fanlararo ilmiy-nazariy jurnal",
    title: "O‘zbekiston eng yangi tarixining dolzarb masalalari",
    text: "Mamlakatning ijtimoiy-siyosiy, iqtisodiy va madaniy hayotidagi tarixiy voqea va jarayonlarga bag‘ishlangan tahliliy maqolalar. Barcha maqolalar tahrir hay’ati tomonidan taqriz qilinadi.",
    city: "Toshkent",
    meta: [
      { k: "ISSN", v: "2181-8231" },
      { k: "Nashr", v: "2018-yildan" },
      { k: "Davriyligi", v: "Yiliga 2 son" },
      { k: "Tillar", v: "O‘zbek · Rus · Ingliz" },
    ],
    submit: "Maqola yuborish",
    archive: "Sonlar arxivi",
    authors: "Mualliflarga",
  },
  pubs: {
    eyebrow: "Kutubxona",
    title: "Markaz nashrlari",
    text: "Darsliklar, monografiyalar va ilmiy to‘plamlar.",
    all: "Barcha nashrlar",
    pagesUnit: "b.",
    count: "ta nashr",
    langs: { uz: "o‘zbek tilida", ru: "rus tilida", en: "ingliz tilida" } as Record<string, string>,
    types: { textbook: "Darslik", monograph: "Monografiya", collection: "Ilmiy to‘plam", album: "Kitob-albom" },
  },
  news: {
    eyebrow: "Markaz hayoti",
    title: "Yangiliklar va tadbirlar",
    all: "Barcha yangiliklar",
    categories: { news: "Yangilik", event: "Tadbir", cooperation: "Hamkorlik", publication: "Nashr" },
  },
  exp: {
    eyebrow: "Xizmat",
    title: "Tarix bo‘yicha adabiyotingizni ekspertizadan o‘tkazing",
    text: "Darslik, o‘quv qo‘llanma va ma’naviy-ma’rifiy adabiyotlar markazda ekspertizadan o‘tkaziladi. Ariza berish uchun markazga murojaat qiling.",
    apply: "Markazga murojaat",
    status: "Holatni tekshirish",
    steps: [
      { title: "Ariza va qo‘lyozma", text: "Ariza va qo‘lyozmani markazga taqdim etasiz." },
      { title: "Ekspert ko‘rib chiqishi", text: "Tegishli bo‘lim mutaxassislari qo‘lyozmani o‘rganadi." },
      { title: "Xulosa", text: "Ilmiy-uslubiy kengash xulosasi arizachiga beriladi." },
    ],
  },
  footer: {
    about: "O‘zbekistonning eng yangi tarixi masalalari bo‘yicha Muvofiqlashtiruvchi-metodik markazning rasmiy sayti.",
    cols: [
      {
        title: "Markaz",
        links: [
          { path: "/markaz", label: "Markaz haqida" },
          { path: "/yangiliklar", label: "Yangiliklar" },
          { path: "/nashrlar", label: "Nashrlar" },
          { path: "/#xronika", label: "Xronika" },
          { path: "/#ekspertiza", label: "Ekspertiza" },
        ],
      },
      {
        title: "Jurnal",
        links: [
          { path: "/jurnal", label: "Jurnal haqida" },
          { path: "/jurnal/tahrir-hayati", label: "Tahrir hay’ati" },
          { path: "/jurnal/mualliflarga", label: "Mualliflarga" },
        ],
      },
    ],
    contact: "Aloqa",
    contacts: [
      { k: "Yagona aloqa raqami", v: "(+998) 71 200-00-36", href: "tel:+998712000036" },
      { k: "Qo‘shimcha raqam", v: "(+998) 71 200-00-66", href: "tel:+998712000066" },
      { k: "Ishonch telefoni", v: "(+998) 71 233-56-23", href: "tel:+998712335623" },
      { k: "Elektron pochta", v: "info@academy.uz", href: "mailto:info@academy.uz" },
    ],
  },
  months: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
};

export type Dict = typeof uz;

// Hozircha faqat o'zbekcha (lotin) matnlar bor; qolgan tillar tarjima qilingach shu yerga qo'shiladi.
const uzShown: Dict = deepNewUz(uz);
const dictionaries: Partial<Record<Locale, Dict>> = { uz: uzShown };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale] ?? uzShown;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;
}
