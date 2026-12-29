/**
 * O‘zbek lotin matnini yangi alifbo shakliga o‘giradi: o‘ → ö, g‘ → ğ, sh → ş, ch → ç.
 * Manba matnlar (lug‘at va baza) amaldagi yozuvda saqlanadi; o‘girish faqat ko‘rsatishda bajariladi,
 * shuning uchun NEW_ALPHABET ni false qilish bilan avvalgi yozuvga qaytish mumkin.
 */
export const NEW_ALPHABET = true;

const SKIP_TOKEN = /(:\/\/|www\.|@|\.(uz|com|org|ru|net)\b)/i;
const SKIP_KEYS = new Set(["path", "url", "href", "src", "host", "slug", "coverUrl", "pdfUrl", "coverColor"]);

/** O‘zbekcha bo‘lmagan, o‘zgartirilmaydigan so‘zlar (kerak bo‘lsa shu yerga qo‘shiladi). */
const KEEP_WORDS = /^(research|scholar|springer|china|chicago|washington|school|technology|scholarship|archive|chief|chat|search|switch|english|publishing|publisher)\b/i;

function convertToken(token: string): string {
  if (SKIP_TOKEN.test(token) || (token.match(/-/g)?.length ?? 0) >= 3) return token;
  if (KEEP_WORDS.test(token.replace(/^[^A-Za-z]+/, ""))) return token;
  return token
    .replace(/([oOgG])[‘ʻ'`’ʼ´]/g, (_, c: string) => ({ o: "ö", O: "Ö", g: "ğ", G: "Ğ" })[c] ?? c)
    .replace(/SH|Sh/g, "Ş")
    .replace(/sh/g, "ş")
    .replace(/CH|Ch/g, "Ç")
    .replace(/ch/g, "ç");
}

export function toNewUz(text: string): string {
  if (!NEW_ALPHABET) return text;
  // HTML teglari va &belgi; lar o‘zgarmaydi
  return text
    .split(/(<[^>]*>|&[a-zA-Z]+;)/)
    .map((part, i) => (i % 2 ? part : part.replace(/\S+/g, convertToken)))
    .join("");
}

/** Obyekt ichidagi barcha matnlarni o‘giradi; manzil va texnik maydonlarga tegmaydi. */
export function deepNewUz<T>(value: T, onlyKeys?: Set<string>, key?: string): T {
  if (typeof value === "string") {
    if (key && SKIP_KEYS.has(key)) return value;
    if (onlyKeys && !(key && onlyKeys.has(key))) return value;
    // faqat yaxlit manzil yoki langar (bo‘sh joysiz) o‘zgarmaydi; "## sarlavha" kabi matnlar o‘giriladi
    if (/^(\/\S*|#[\w-]*|https?:\S+|tel:\S+|mailto:\S+)$/.test(value)) return value;
    return toNewUz(value) as T;
  }
  if (Array.isArray(value)) return value.map((v) => deepNewUz(v, onlyKeys, key)) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = deepNewUz(v, onlyKeys, k);
    return out as T;
  }
  return value;
}
