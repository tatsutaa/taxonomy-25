"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { jaMessages, enMessages, additionalMessages } from "./locales";

export type Language =
  | "zh"
  | "es"
  | "en"
  | "hi"
  | "ar"
  | "bn"
  | "pt"
  | "ru"
  | "ja"
  | "fr"
  | "ur"
  | "id"
  | "de"
  | "yue"
  | "vi"
  | "tr"
  | "ko"
  | "jv"
  | "it"
  | "ta"
  | "fa"
  | "te"
  | "mr"
  | "th"
  | "gu"
  | "pl"
  | "pa"
  | "ha"
  | "my"
  | "uk"
  | "ms"
  | "kn"
  | "am"
  | "uz"
  | "sw"
  | "nl"
  | "tl"
  | "yo"
  | "ig"
  | "so"
  | "az"
  | "ro"
  | "cs"
  | "el"
  | "hu"
  | "sv"
  | "da"
  | "fi"
  | "no"
  | "he"
  | "km"
  | "lo"
  | "si"
  | "ne"
  | "kk"
  | "ka"
  | "hy"
  | "mn"
  | "sq"
  | "bg"
  | "sr"
  | "hr"
  | "sk"
  | "sl"
  | "lt"
  | "lv"
  | "et"
  | "ps"
  | "ku"
  | "zu"
  | "xh"
  | "mg"
  | "ceb"
  | "af"
  | "eu"
  | "be"
  | "bs"
  | "ca"
  | "cy"
  | "eo"
  | "gl"
  | "is"
  | "ga"
  | "lb"
  | "mk"
  | "mt"
  | "gd"
  | "rm"
  | "oc"
  | "br"
  | "kw"
  | "fy"
  | "fo"
  | "se"
  | "sm"
  | "to"
  | "fj"
  | "mi"
  | "haw"
  | "ny"
  | "sn"
  | "rw"
  | "rn"
  | "lg"
  | "ak"
  | "tw"
  | "ff"
  | "bm"
  | "wo"
  | "ln"
  | "kg"
  | "sg"
  | "tn"
  | "ts"
  | "ss"
  | "ve"
  | "xh"
  | "st"
  | "nso"
  | "dz"
  | "bo"
  | "as"
  | "or"
  | "mai"
  | "bho"
  | "doi"
  | "kok"
  | "ks"
  | "sd"
  | "gom"
  | "sat"
  | "mni"
  | "lus"
  | "tet"
  | "ch"
  | "bi"
  | "ty"
  | "na"
  | "niu"
  | "gil"
  | "mh"
  | "pwn"
  | "pam"
  | "pag"
  | "ilo"
  | "bcl"
  | "war"
  | "hil"
  | "hni"
  | "zza"
  | "tk"
  | "ky"
  | "tt"
  | "ba"
  | "cv"
  | "sah"
  | "udm"
  | "os"
  | "ab"
  | "tg"
  | "dv"
  | "gn"
  | "qu"
  | "ay"
  | "su"
  | "bug"
  | "min"
  | "ace";

export const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: "zh", label: "中文" },
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ar", label: "العربية" },
  { code: "bn", label: "বাংলা" },
  { code: "pt", label: "Português" },
  { code: "ru", label: "Русский" },
  { code: "ja", label: "日本語" },
  { code: "fr", label: "Français" },
  { code: "ur", label: "اردو" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "de", label: "Deutsch" },
  { code: "yue", label: "廣東話" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "tr", label: "Türkçe" },
  { code: "ko", label: "한국어" },
  { code: "jv", label: "Basa Jawa" },
  { code: "it", label: "Italiano" },
  { code: "ta", label: "தமிழ்" },
  { code: "fa", label: "فارسی" },
  { code: "te", label: "తెలుగు" },
  { code: "mr", label: "मराठी" },
  { code: "th", label: "ไทย" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "pl", label: "Polski" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "ha", label: "Hausa" },
  { code: "my", label: "မြန်မာဘာသာ" },
  { code: "uk", label: "Українська" },
  { code: "ms", label: "Bahasa Melayu" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "am", label: "አማርኛ" },
  { code: "uz", label: "Oʻzbekcha" },
  { code: "sw", label: "Kiswahili" },
  { code: "nl", label: "Nederlands" },
  { code: "tl", label: "Tagalog" },
  { code: "yo", label: "Yorùbá" },
  { code: "ig", label: "Igbo" },
  { code: "so", label: "Soomaali" },
  { code: "az", label: "Azərbaycan dili" },
  { code: "ro", label: "Română" },
  { code: "cs", label: "Čeština" },
  { code: "el", label: "Ελληνικά" },
  { code: "hu", label: "Magyar" },
  { code: "sv", label: "Svenska" },
  { code: "da", label: "Dansk" },
  { code: "fi", label: "Suomi" },
  { code: "no", label: "Norsk" },
  { code: "he", label: "עברית" },
  { code: "km", label: "ភាសាខ្មែរ" },
  { code: "lo", label: "ພາສາລາວ" },
  { code: "si", label: "සිංහල" },
  { code: "ne", label: "नेपाली" },
  { code: "kk", label: "Қазақша" },
  { code: "ka", label: "ქართული" },
  { code: "hy", label: "Հայերեն" },
  { code: "mn", label: "Монгол" },
  { code: "sq", label: "Shqip" },
  { code: "bg", label: "Български" },
  { code: "sr", label: "Српски" },
  { code: "hr", label: "Hrvatski" },
  { code: "sk", label: "Slovenčina" },
  { code: "sl", label: "Slovenščina" },
  { code: "lt", label: "Lietuvių" },
  { code: "lv", label: "Latviešu" },
  { code: "et", label: "Eesti" },
  { code: "ps", label: "پښتو" },
  { code: "ku", label: "Kurdî" },
  { code: "zu", label: "isiZulu" },
  { code: "xh", label: "isiXhosa" },
  { code: "mg", label: "Malagasy" },
  { code: "ceb", label: "Sinugbuanong Binisaya" },
  { code: "af", label: "Afrikaans" },
  { code: "be", label: "Беларуская" },
  { code: "bs", label: "Bosanski" },
  { code: "ca", label: "Català" },
  { code: "gl", label: "Galego" },
  { code: "ga", label: "Gaeilge" },
  { code: "is", label: "Íslenska" },
  { code: "mk", label: "Македонски" },
  { code: "ny", label: "Chichewa" },
  { code: "sn", label: "Shona" },
  { code: "rw", label: "Kinyarwanda" },
  { code: "rn", label: "Kirundi" },
  { code: "lg", label: "Luganda" },
  { code: "ak", label: "Twi" },
  { code: "ff", label: "Fulfulde" },
  { code: "bm", label: "Bamanankan" },
  { code: "wo", label: "Wolof" },
  { code: "ln", label: "Lingála" },
  { code: "kg", label: "Kikongo" },
  { code: "sg", label: "Sängö" },
  { code: "tn", label: "Setswana" },
  { code: "ts", label: "Xitsonga" },
  { code: "ss", label: "SiSwati" },
  { code: "ve", label: "Tshivenda" },
  { code: "st", label: "Sesotho" },
  { code: "nso", label: "Sesotho sa Leboa" },
  { code: "bo", label: "བོད་སྐད་" },
  { code: "as", label: "অসমীয়া" },
  { code: "or", label: "ଓଡ଼ିଆ" },
  { code: "mai", label: "मैथिली" },
  { code: "bho", label: "भोजपुरी" },
  { code: "doi", label: "डोगरी" },
  { code: "kok", label: "कोंकणी" },
  { code: "ks", label: "کٲشُر" },
  { code: "sd", label: "سنڌي" },
  { code: "sat", label: "ᱥᱟᱱᱛᱟᱲᱤ" },
  { code: "mni", label: "মৈতৈলোন্" },
  { code: "pam", label: "Kapampangan" },
  { code: "pag", label: "Pangasinan" },
  { code: "ilo", label: "Ilocano" },
  { code: "bcl", label: "Bikol Central" },
  { code: "war", label: "Winaray" },
  { code: "hil", label: "Hiligaynon" },
  { code: "hni", label: "Hani" },
  { code: "zza", label: "Zazaki" },
  { code: "tk", label: "Türkmençe" },
  { code: "ky", label: "Кыргызча" },
  { code: "tt", label: "Татарча" },
  { code: "ba", label: "Башҡортса" },
  { code: "cv", label: "Чӑвашла" },
  { code: "tg", label: "Тоҷикӣ" },
  { code: "gn", label: "Avañe'ẽ" },
  { code: "qu", label: "Runasimi" },
  { code: "ay", label: "Aymar aru" },
  { code: "su", label: "Basa Sunda" },
  { code: "bug", label: "Basa Ugi" },
  { code: "min", label: "Baso Minangkabau" },
  { code: "ace", label: "Bahsa Acèh" },
];

const LANGUAGE_STORAGE_KEY = "site_language";
const LANGUAGE_CHANGE_EVENT = "site-language-change";

export type MessageKey = keyof typeof jaMessages;

export type SymbolKey =
  | "period"
  | "comma"
  | "colon"
  | "semicolon"
  | "ellipsis"
  | "quoteOpen"
  | "quoteClose"
  | "arrowRight"
  | "arrowLeft"
  | "dash"
  | "numberSuffix"
  | "exclamation"
  | "question";

const symbolSets: Partial<Record<Language, Partial<Record<SymbolKey, string>>>> = {
  ja: { period: "。", comma: "、", colon: "：", semicolon: "；", ellipsis: "…", quoteOpen: "「", quoteClose: "」", arrowRight: "➔", arrowLeft: "←", dash: "－", numberSuffix: "番" },
  zh: { period: "。", comma: "，", colon: "：", semicolon: "；", ellipsis: "…", quoteOpen: "「", quoteClose: "」", arrowRight: "➔", arrowLeft: "←", dash: "－", numberSuffix: "" },
  yue: { period: "。", comma: "，", colon: "：", semicolon: "；", ellipsis: "…", quoteOpen: "「", quoteClose: "」", arrowRight: "➔", arrowLeft: "←", dash: "－", numberSuffix: "號" },
  ko: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "...", quoteOpen: "「", quoteClose: "」", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "번" },
  ar: { period: "۔", comma: "،", colon: ":", semicolon: "؛", ellipsis: "…", quoteOpen: "«", quoteClose: "»", arrowRight: "←", arrowLeft: "→", dash: "-", numberSuffix: "" },
  fa: { period: ".", comma: "،", colon: ":", semicolon: "؛", ellipsis: "…", quoteOpen: "«", quoteClose: "»", arrowRight: "←", arrowLeft: "→", dash: "-", numberSuffix: "" },
  ur: { period: "۔", comma: "،", colon: ":", semicolon: "؛", ellipsis: "…", quoteOpen: "«", quoteClose: "»", arrowRight: "←", arrowLeft: "→", dash: "-", numberSuffix: "" },
  ps: { period: "۔", comma: "،", colon: ":", semicolon: "؛", ellipsis: "…", quoteOpen: "«", quoteClose: "»", arrowRight: "←", arrowLeft: "→", dash: "-", numberSuffix: "" },
  he: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "״", quoteClose: "״", arrowRight: "→", arrowLeft: "←", dash: "-", numberSuffix: "" },
  hi: { period: "।", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "", exclamation: "!", question: "?" },
  mr: { period: "।", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "", exclamation: "!", question: "?" },
  ne: { period: "।", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "", exclamation: "!", question: "?" },
  mai: { period: "।", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "", exclamation: "!", question: "?" },
  bho: { period: "।", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "", exclamation: "!", question: "?" },
  bn: { period: "।", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "" },
  gu: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "" },
  pa: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "" },
  ta: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "" },
  te: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "" },
  kn: { period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "…", quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←", dash: "-", numberSuffix: "" },
};

const defaultSymbols: Record<SymbolKey, string> = {
  period: ".", comma: ",", colon: ":", semicolon: ";", ellipsis: "...",
  quoteOpen: "“", quoteClose: "”", arrowRight: "➔", arrowLeft: "←",
  dash: "-", numberSuffix: "", exclamation: "!", question: "?",
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: MessageKey, values?: Record<string, string | number>) => string;
  s: (key: SymbolKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribeToLanguage(onStoreChange: () => void) {
  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) onStoreChange();
  };

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onStoreChange);
  };
}

function getLanguageSnapshot(): Language {
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return (
    stored === "ja"
    || stored === "en"
    || (stored !== null && Object.prototype.hasOwnProperty.call(additionalMessages, stored))
  )
    ? (stored as Language)
    : "ja";
}

function getServerLanguageSnapshot(): Language {
  return "ja";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [languageSearch, setLanguageSearch] = useState("");
  const supportedLanguageOptions = LANGUAGE_OPTIONS.filter(
    (option) =>
      option.code === "ja"
      || option.code === "en"
      || Object.prototype.hasOwnProperty.call(additionalMessages, option.code),
  );

  useEffect(() => {
    const documentLanguages: Partial<Record<Language, string>> = {
      yue: "zh-HK", zh: "zh", en: "en", ja: "ja", ko: "ko",
      fa: "fa", ar: "ar", ur: "ur", pa: "pa", gu: "gu",
      hi: "hi", bn: "bn", ta: "ta", te: "te", kn: "kn",
      mr: "mr", th: "th", vi: "vi", tr: "tr", id: "id",
      ms: "ms", jv: "jv", sw: "sw", ha: "ha", am: "am",
      uk: "uk", ru: "ru", pl: "pl", nl: "nl", de: "de",
      fr: "fr", es: "es", pt: "pt", it: "it", my: "my",
      uz: "uz", tl: "tl", yo: "yo", ig: "ig", so: "so",
      az: "az", ro: "ro", cs: "cs", el: "el", hu: "hu",
      sv: "sv", da: "da", fi: "fi", no: "no", he: "he",
      km: "km", lo: "lo", si: "si", ne: "ne", kk: "kk",
      ka: "ka", hy: "hy", mn: "mn", sq: "sq", bg: "bg",
      sr: "sr", hr: "hr", sk: "sk", sl: "sl", lt: "lt",
      lv: "lv", et: "et", ps: "ps", ku: "ku", zu: "zu",
      xh: "xh", mg: "mg", ceb: "ceb",
      af: "af", eu: "eu", be: "be", bs: "bs", ca: "ca",
      cy: "cy", eo: "eo", gl: "gl", is: "is", ga: "ga",
      lb: "lb", mk: "mk", mt: "mt", gd: "gd", rm: "rm",
      oc: "oc", br: "br", kw: "kw", fy: "fy", fo: "fo",
      se: "se", sm: "sm", to: "to", fj: "fj", mi: "mi",
      haw: "haw", ny: "ny", sn: "sn", rw: "rw", rn: "rn",
      lg: "lg", ak: "ak", tw: "tw", ff: "ff", bm: "bm",
      wo: "wo", ln: "ln", kg: "kg", sg: "sg", tn: "tn",
      ts: "ts", ss: "ss", ve: "ve", st: "st", nso: "nso",
      dz: "dz", bo: "bo", as: "as", or: "or", mai: "mai",
      bho: "bho", doi: "doi", kok: "kok", ks: "ks", sd: "sd",
      gom: "gom", sat: "sat", mni: "mni", lus: "lus", tet: "tet",
      ch: "ch", bi: "bi", ty: "ty", na: "na", niu: "niu",
      gil: "gil", mh: "mh", pwn: "pwn", pam: "pam", pag: "pag",
      ilo: "ilo", bcl: "bcl", war: "war", hil: "hil", hni: "hni",
      zza: "zza", tk: "tk", ky: "ky", tt: "tt", ba: "ba",
      cv: "cv", sah: "sah", udm: "udm", os: "os", ab: "ab",
      tg: "tg", dv: "dv", gn: "gn", qu: "qu", ay: "ay",
      su: "su", bug: "bug", min: "min", ace: "ace",
    };
    document.documentElement.lang = documentLanguages[language] ?? language;
    document.documentElement.dir =
      ["ar", "he", "fa", "ur", "ps", "ku", "ks", "dv"].includes(language)
        ? "rtl"
        : "ltr";
    const localizedMessages = additionalMessages as unknown as Partial<
      Record<Language, Partial<Record<MessageKey, string>>>
    >;
    document.title = localizedMessages[language]?.siteTitle
      ?? (language === "en" ? enMessages.siteTitle : jaMessages.siteTitle);
  }, [language]);

  useEffect(() => {
    if (language === "en" || typeof window === "undefined") return;

    type NativeTranslator = {
      translate: (text: string) => Promise<string>;
      destroy: () => void;
    };
    type NativeTranslatorConstructor = {
      availability: (options: { sourceLanguage: string; targetLanguage: string }) => Promise<string>;
      create: (options: { sourceLanguage: string; targetLanguage: string }) => Promise<NativeTranslator>;
    };
    const translatorApi = (
      window as Window & {
        Translator?: NativeTranslatorConstructor;
      }
    ).Translator;
    if (!translatorApi) return;

    const translators = new Map<string, NativeTranslator>();
    let cancelled = false;
    let observer: MutationObserver | null = null;
    const targetLanguage =
      language === "yue" ? "zh" :
      language === "zh" ? "zh" :
      language;
    const translateTextNodes = async () => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      let node = walker.nextNode();
      while (node) {
        const textNode = node as Text;
        const parent = textNode.parentElement;
        if (
          textNode.textContent?.trim()
          && parent
          && !parent.closest(
            "script, style, option, input, textarea, head, title, code, pre, math, kbd, samp, "
            + ".katex, .katex-display, .MathJax, .MathJax_Display, "
            + ".kundoku-text, .kakikudashi-text, .kanbun-area, ruby, rt, rp, "
            + "[data-preserve-translation]",
          )
          && !parent.dataset.nativeTranslated
        ) {
          nodes.push(textNode);
        }
        node = walker.nextNode();
      }

      for (const textNode of nodes) {
        if (cancelled) break;
        const original = textNode.textContent?.trim();
        if (
          !original
          || original.length > 4000
          || [...original].every((character) =>
            /\s|\d/.test(character)
            || "+-*/=()[]{}.,;:!?'\"＿＿".includes(character)
          )
        ) continue;
        const sourceLanguage =
          /[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF]/u.test(original)
            ? "ja"
            : "en";
        const translator = translators.get(sourceLanguage);
        if (!translator) continue;
        try {
          const protectedTokens: string[] = [];
          const protectedText = original.replace(
            /(?:https?:\/\/\S+|[\d][\d.,]*|[A-Za-z_][A-Za-z0-9_.:/%+#=@/-]*[._:/%+#=@/-][A-Za-z0-9_.:/%+#=@/-]*|[\uE000-\uF8FF])/g,
            (token) => {
              const placeholder = `\uFFF0${protectedTokens.length}\uFFF1`;
              protectedTokens.push(token);
              return placeholder;
            },
          );
          const translated = await translator.translate(protectedText);
          if (!cancelled && translated && translated !== original) {
            const restored = protectedTokens.reduce(
              (text, token, index) =>
                text.replaceAll(`\uFFF0${index}\uFFF1`, token),
              translated,
            );
            const localized =
              ["hi", "mr", "ne", "mai", "bho", "doi", "kok", "ks", "sa"].includes(language)
                ? restored.replace(/([^\s])([!?！？])/g, "$1 $2")
                : restored;
            textNode.textContent = localized;
            textNode.parentElement?.setAttribute("data-native-translated", "true");
          }
        } catch {
          // Keep the existing in-app dictionary text when browser translation fails.
        }
      }
    };

    void (async () => {
      try {
        const sourceLanguages = language === "ja" ? ["en"] : ["ja", "en"];
        for (const sourceLanguage of sourceLanguages) {
          const availability = await translatorApi.availability({
            sourceLanguage,
            targetLanguage,
          });
          if (
            !cancelled
            && ["available", "downloadable", "downloading"].includes(availability)
          ) {
            const translator = await translatorApi.create({
              sourceLanguage,
              targetLanguage,
            });
            translators.set(sourceLanguage, translator);
          }
        }
        if (cancelled || translators.size === 0) return;
        await translateTextNodes();
        if (cancelled) return;
        observer = new MutationObserver(() => {
          void translateTextNodes();
        });
        observer.observe(document.body, {
          childList: true,
          characterData: true,
          subtree: true,
        });
      } catch {
        // Browser-native translation is optional.
      }
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      translators.forEach((translator) => translator.destroy());
    };
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    if (nextLanguage === language) return;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
    window.location.reload();
  };

  const toggleLanguage = () => {
    const currentIndex = supportedLanguageOptions.findIndex((option) => option.code === language);
    const nextOption = supportedLanguageOptions[(currentIndex + 1) % supportedLanguageOptions.length];
    setLanguage(nextOption.code);
  };

  const t = (key: MessageKey, values: Record<string, string | number> = {}) => {
    const localizedMessages = additionalMessages as unknown as Partial<
      Record<Language, Partial<Record<MessageKey, string>>>
    >;
    let message: string =
      language === "ja"
        ? jaMessages[key]
        : language === "en"
          ? enMessages[key]
          : (localizedMessages[language]?.[key]
            ?? enMessages[key]
            ?? jaMessages[key]);
    for (const [name, value] of Object.entries(values)) {
      message = message.replaceAll(`{${name}}`, String(value));
    }
    if (language !== "ja") {
      if (["hi", "mr", "ne", "mai", "bho", "doi", "kok", "ks", "sa"].includes(language)) {
        message = message.replace(/([^\s])([!?！？])/g, "$1 $2");
      }
      message = message
        .replaceAll("！", s("exclamation"))
        .replaceAll("!", s("exclamation"))
        .replaceAll("？", s("question"))
        .replaceAll("?", s("question"))
        .replaceAll("。", s("period"))
        .replaceAll("、", s("comma"))
        .replaceAll("：", s("colon"))
        .replaceAll("；", s("semicolon"))
        .replaceAll("「", s("quoteOpen"))
        .replaceAll("」", s("quoteClose"))
        .replaceAll("…", s("ellipsis"))
        .replaceAll("→", s("arrowRight"))
        .replaceAll("←", s("arrowLeft"))
        .replaceAll("－", s("dash"));
    }
    return message;
  };

  const s = (key: SymbolKey) =>
    symbolSets[language]?.[key] ?? defaultSymbols[key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, s }}>
      {children}
      <div className="fixed right-4 top-4 z-50">
        <button
          type="button"
          onClick={() => {
            setLanguageMenuOpen((open) => !open);
            setLanguageSearch("");
          }}
          aria-expanded={languageMenuOpen}
          aria-haspopup="listbox"
          className="min-w-32 rounded-full border border-white/30 bg-slate-950/85 px-3 py-2 text-xs font-bold text-white shadow-lg backdrop-blur"
        >
          {supportedLanguageOptions.find((option) => option.code === language)?.label ?? "Language"}
        </button>
        {languageMenuOpen && (
          <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-white/20 bg-slate-950/95 p-2 shadow-2xl backdrop-blur">
            <input
              type="search"
              value={languageSearch}
              onChange={(event) => setLanguageSearch(event.target.value)}
              placeholder={language === "ja" ? "言語名で検索..." : "Search language..."}
              aria-label={language === "ja" ? "言語を検索" : "Search languages"}
              autoFocus
              className="mb-2 w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-white/40"
            />
            <div role="listbox" className="max-h-72 overflow-y-auto">
              {supportedLanguageOptions
                .filter((option) =>
                  `${option.label} ${option.code}`
                    .toLocaleLowerCase()
                    .includes(languageSearch.trim().toLocaleLowerCase()),
                )
                .map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={option.code === language}
                    onClick={() => {
                      setLanguage(option.code);
                      setLanguageMenuOpen(false);
                      setLanguageSearch("");
                    }}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      option.code === language
                        ? "bg-white/20 font-bold text-white"
                        : "text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
