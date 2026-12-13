import type { Metadata } from "next";
import { DateTime } from "luxon";
import { cache } from "react";
import type { City } from "@/engine/cities";
import { FESTIVALS, type Ctx, type FestivalDef, type FestivalKey, type Occurrence } from "@/engine/festivals";
import { observancesFor } from "@/engine/observances";
import { computePanchang, type Panchang } from "@/engine/panchang";
import { FEST_TEXT } from "./festival-text";
import { fmtTime } from "./format";
import { faqNode, pageSchema } from "./schema";
import { LANGS, SITE, fill, type Lang } from "./site";

export const FESTIVAL_YEARS = [2027];
export const FESTIVAL_KEYS = FESTIVALS.map((f) => f.key);

/** /ta/pongal/2027 (Chennai) or /ta/pongal/2027/london */
export const festivalPath = (lang: Lang, key: FestivalKey, year: number, city?: string) =>
  `/${lang}/${key}/${year}${city && city !== "chennai" ? `/${city}` : ""}`;
export const festivalsListPath = (lang: Lang, year: number) => `/${lang}/festivals/${year}`;
export const parseFestivalYear = (y: string) => (/^\d{4}$/.test(y) && FESTIVAL_YEARS.includes(Number(y)) ? Number(y) : null);

// ---------- data ----------
// Days from November of the year before to February of the year after: enough
// for Bhogi, Margazhi festivals and the "next date" when a year has none.
const memo = new Map<string, { ctx: Ctx; byDate: Map<string, Panchang> }>();
function yearCtx(year: number, city: City) {
  const k = `${city.slug}-${year}`;
  let v = memo.get(k);
  if (!v) {
    const days: Panchang[] = [];
    for (let d = DateTime.fromISO(`${year - 1}-11-01`); d <= DateTime.fromISO(`${year + 1}-02-28`); d = d.plus({ days: 1 }))
      days.push(computePanchang(d.toISODate()!, city));
    v = { ctx: { days, obs: observancesFor(days), tz: city.tz }, byDate: new Map(days.map((p) => [p.date, p])) };
    memo.set(k, v);
  }
  return v;
}

export type FestivalResult = { def: FestivalDef; inYear: Occurrence[]; next?: Occurrence; byDate: Map<string, Panchang> };

export function festivalData(key: FestivalKey, year: number, city: City): FestivalResult {
  const def = FESTIVALS.find((f) => f.key === key)!;
  const { ctx, byDate } = yearCtx(year, city);
  const all = def.find(ctx);
  const inYear = all.filter((o) => o.date.startsWith(String(year)));
  const next = inYear.length ? undefined : all.find((o) => o.date > `${year}-12-31`);
  return { def, inYear, next, byDate };
}

// ---------- text ----------
type L = Record<Lang, string>;
export const FE_UI: Record<string, L> = {
  title: { en: "{name} {year} Date{cityPart} – {tail} | Dhina Panchangam", ta: "{name} {year} தேதி{cityPart} – {tail} | தின பஞ்சாங்கம்" },
  h1: { en: "{name} {year}{cityDash}", ta: "{name} {year}{cityDash}" },
  desc: { en: "{name} {year} in {city} is on {dates}. {about}", ta: "{city} {name} {year}: {dates}. {about}" },
  descNone: { en: "There is no {name} in {year}. The next {name} in {city} is on {next}. {about}", ta: "{year}-இல் {name} இல்லை. அடுத்த {name} ({city}): {next}. {about}" },
  forCity: { en: "Calculated for {city} ({tz}). Times are local time, rounded to the minute.", ta: "{city} ({tz}) நேரப்படி கணக்கிடப்பட்டது." },
  none: { en: "There is no {name} in {year}.", ta: "{year}-இல் {name} இல்லை." },
  nextOn: { en: "Next {name}", ta: "அடுத்த {name}" },
  days: { en: "Festival days", ta: "விழா நாட்கள்" },
  about: { en: "About {name}", ta: "{name} பற்றி" },
  faq: { en: "Frequently asked questions", ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்" },
  qWhen: { en: "When is {name} in {year}?", ta: "{year} {name} எப்போது?" },
  qTime: { en: "What are the {name} {year} timings?", ta: "{year} {name} நேரம் என்ன?" },
  aTime: { en: "{label}: {range} ({city} time).", ta: "{label}: {range} ({city} நேரம்)." },
  qWhy: { en: "Why is {name} celebrated?", ta: "{name} ஏன் கொண்டாடப்படுகிறது?" },
  dailySheet: { en: "Full panchangam for this day", ta: "இந்நாளின் முழு பஞ்சாங்கம்" },
  otherFestivals: { en: "Other festivals in {year}", ta: "{year} மற்ற பண்டிகைகள்" },
  allFestivals: { en: "All Tamil festivals {year}", ta: "{year} அனைத்து தமிழ் பண்டிகைகள்" },
  listTitle: {
    en: "Tamil Festivals {year} – Pongal, Thai Poosam, Deepavali Dates | Dhina Panchangam",
    ta: "தமிழ் பண்டிகைகள் {year} – பொங்கல், தைப்பூசம், தீபாவளி தேதிகள் | தின பஞ்சாங்கம்",
  },
  listH1: { en: "Tamil Festivals {year}", ta: "தமிழ் பண்டிகைகள் {year}" },
  listDesc: {
    en: "All Tamil festival dates in {year} for Chennai: Pongal, Thai Poosam, Maha Shivaratri, Tamil New Year, Vinayagar Chathurthi, Navaratri, Deepavali, Kanda Sashti, Karthigai Deepam and more.",
    ta: "{year} தமிழ் பண்டிகை தேதிகள் (சென்னை): பொங்கல், தைப்பூசம், மகா சிவராத்திரி, தமிழ்ப் புத்தாண்டு, விநாயகர் சதுர்த்தி, நவராத்திரி, தீபாவளி, கந்த சஷ்டி, கார்த்திகை தீபம் மற்றும் பல.",
  },
  festival: { en: "Festival", ta: "பண்டிகை" },
  date: { en: "Date", ta: "தேதி" },
  tamilDate: { en: "Tamil date", ta: "தமிழ் தேதி" },
  nav: { en: "Festivals", ta: "பண்டிகைகள்" },
};

export const longDay = (date: string, lang: Lang) =>
  DateTime.fromISO(date).setLocale(lang === "ta" ? "ta" : "en").toFormat(lang === "ta" ? "d MMMM yyyy (cccc)" : "cccc, d MMMM yyyy");

export const tamilDateOf = (byDate: Map<string, Panchang>, date: string, lang: Lang) => {
  const p = byDate.get(date);
  return p ? `${p.tamil.month[lang]} ${p.tamil.day}` : "";
};

export const timingRange = (o: Occurrence, city: City, lang: Lang) => {
  if (!o.timing) return "";
  const t = (iso: string) => fmtTime(iso, city.tz, o.date, lang);
  return o.timing.end ? `${o.timing.start ? t(o.timing.start) : "…"} – ${t(o.timing.end)}` : o.timing.start ? t(o.timing.start) : "";
};

const languages = (path: (l: Lang) => string) =>
  Object.fromEntries([...LANGS.map((l) => [l === "ta" ? "ta-IN" : "en", path(l)]), ["x-default", path("en")]]);

function festivalContentUncached(lang: Lang, key: FestivalKey, year: number, city: City) {
  const data = festivalData(key, year, city);
  const { def, inYear, next, byDate } = data;
  const name = def.name[lang];
  const cityName = city.name[lang];
  const isDefault = city.slug === "chennai";
  const about = FEST_TEXT[key].about[lang];
  const firstSentence = about.split(/(?<=\.)\s/)[0];
  const vars = {
    name,
    year: String(year),
    city: cityName,
    tz: city.tz,
    tail: FEST_TEXT[key].tail[lang],
    cityPart: isDefault ? "" : ` ${cityName}`,
    cityDash: isDefault ? "" : ` – ${cityName}`,
    about: firstSentence,
  };
  const dateText = (o: Occurrence) => `${longDay(o.date, lang)}, ${tamilDateOf(byDate, o.date, lang)}`;
  const dates = inYear.map(dateText).join(lang === "ta" ? "; " : " and ");

  const h1 = fill(FE_UI.h1[lang], vars);
  const description = inYear.length
    ? fill(FE_UI.desc[lang], { ...vars, dates })
    : fill(FE_UI.descNone[lang], { ...vars, next: next ? longDay(next.date, lang) : "—" });

  const whenA = inYear.length
    ? [
        `${dates} (${cityName}).`,
        ...inYear.flatMap((o) => (o.days ?? []).map((d) => `${d.label[lang]}: ${longDay(d.date, lang)}.`)),
      ].join(" ")
    : fill(FE_UI.descNone[lang], { ...vars, about: "", next: next ? longDay(next.date, lang) : "—" }).trim();
  const timed = inYear.find((o) => o.timing);
  const faq = [
    { q: fill(FE_UI.qWhen[lang], vars), a: whenA },
    ...(timed ? [{ q: fill(FE_UI.qTime[lang], vars), a: fill(FE_UI.aTime[lang], { ...vars, label: timed.timing!.label[lang], range: timingRange(timed, city, lang) }) }] : []),
    { q: fill(FE_UI.qWhy[lang], vars), a: about },
  ];

  const path = (l: Lang) => festivalPath(l, key, year, city.slug);
  const metadata: Metadata = {
    title: fill(FE_UI.title[lang], vars),
    description,
    alternates: { canonical: path(lang), languages: languages(path) },
    openGraph: { siteName: SITE.name[lang], locale: lang === "ta" ? "ta_IN" : "en_IN", type: "website" },
  };
  const crumbs = [
    { name: SITE.name[lang], path: `/${lang}` },
    { name: fill(FE_UI.listH1[lang], vars), path: festivalsListPath(lang, year) },
    { name: `${name} ${year}`, path: festivalPath(lang, key, year) },
    ...(isDefault ? [] : [{ name: cityName, path: path(lang) }]),
  ];
  const schema = pageSchema({ lang, path: path(lang), name: h1, description, crumbs, extra: [faqNode(path(lang), faq)] });
  return { ...data, vars, h1, about, faq, metadata, schema };
}

/** Cached per request: the page and its metadata share one calculation. */
export const festivalContent = cache(festivalContentUncached);

/** Every festival in a year (Chennai), sorted by date, for the list page. */
export function festivalList(lang: Lang, year: number, city: City) {
  const rows = FESTIVAL_KEYS.flatMap((k) => {
    const { def, inYear, byDate } = festivalData(k, year, city);
    return inYear.map((o) => ({ key: k, name: def.name[lang], date: o.date, tamil: tamilDateOf(byDate, o.date, lang) }));
  }).sort((a, b) => a.date.localeCompare(b.date));
  const vars = { year: String(year) };
  const path = (l: Lang) => festivalsListPath(l, year);
  const h1 = fill(FE_UI.listH1[lang], vars);
  const description = fill(FE_UI.listDesc[lang], vars);
  const metadata: Metadata = {
    title: fill(FE_UI.listTitle[lang], vars),
    description,
    alternates: { canonical: path(lang), languages: languages(path) },
    openGraph: { siteName: SITE.name[lang], locale: lang === "ta" ? "ta_IN" : "en_IN", type: "website" },
  };
  const schema = pageSchema({ lang, path: path(lang), name: h1, description, crumbs: [{ name: SITE.name[lang], path: `/${lang}` }, { name: h1, path: path(lang) }] });
  return { rows, h1, metadata, schema };
}
