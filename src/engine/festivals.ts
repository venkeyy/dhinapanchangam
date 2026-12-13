// Tamil festival dates, calculated per city from the panchangam.
//
// Like observances.ts, every rule lives here so it can be checked against
// printed panchangams (Venkat's grandfather's books) and corrected in one place.
//
// Tamil month index: 0 Chithirai, 1 Vaikasi, 2 Aani, 3 Aadi, 4 Avani,
// 5 Purattasi, 6 Aippasi, 7 Karthigai, 8 Margazhi, 9 Thai, 10 Maasi, 11 Panguni.
// Tithi index 0-29: 0-14 Valarpirai Prathamai..Pournami, 15-29 Theipirai Prathamai..Amavasai.
// Natchathiram index: 2 Karthigai, 5 Thiruvathirai, 7 Poosam, 9 Magam, 10 Pooram,
// 11 Uthiram, 15 Visakam (Ashwini = 0).

import { DateTime } from "luxon";
import type { Name } from "./names";
import type { Observance } from "./observances";
import type { Element, Panchang } from "./panchang";

const n = (en: string, ta: string): Name => ({ en, ta });
const ms = (iso: string) => new Date(iso).getTime();

export type FestivalKey =
  | "pongal"
  | "thai-poosam"
  | "masi-magam"
  | "maha-shivaratri"
  | "panguni-uthiram"
  | "tamil-new-year"
  | "chithra-pournami"
  | "vaikasi-visakam"
  | "aadi-pooram"
  | "aadi-perukku"
  | "krishna-jayanthi"
  | "vinayagar-chathurthi"
  | "navaratri"
  | "deepavali"
  | "kanda-sashti"
  | "karthigai-deepam"
  | "vaikunta-ekadasi"
  | "arudra-darisanam"
  | "hanuman-jayanthi";

/** A timing shown with the date: the tithi or natchathiram span, or a moment. */
export type Timing = { label: Name; start: string | null; end?: string };
/** One occurrence: the main date, its timing, and other days of a multi-day festival. */
export type Occurrence = { date: string; timing?: Timing; days?: { label: Name; date: string }[] };

// ---------- helpers over a run of consecutive days ----------
type Span = { index: number; start: string | null; end: string };

function spans(days: Panchang[], pick: (p: Panchang) => Element[]): Span[] {
  const out: Span[] = [];
  for (const p of days)
    for (const e of pick(p)) {
      const last = out[out.length - 1];
      if (last && last.index === e.index && Math.abs(ms(last.end) - ms(e.end)) < 120_000) continue;
      out.push({ index: e.index, start: last ? last.end : null, end: e.end });
    }
  return out;
}

export type Ctx = { days: Panchang[]; obs: Observance[][]; tz: string };

function helpers({ days, obs, tz }: Ctx) {
  const tithi = spans(days, (p) => p.tithi);
  const nak = spans(days, (p) => p.nakshatra);
  const at = (list: Span[], t: number) => list.find((s) => t < ms(s.end));
  const sunrise = (p: Panchang) => ms(p.sun.rise);
  const midday = (p: Panchang) => (ms(p.sun.rise) + ms(p.sun.set)) / 2;
  const midnight = (p: Panchang) => DateTime.fromISO(p.date, { zone: tz }).plus({ days: 1 }).startOf("day").toMillis();
  const month = (p: Panchang) => p.tamil.monthIndex;

  const tithiTiming = (t: number, label = n("Tithi", "திதி")): Timing | undefined => {
    const s = at(tithi, t);
    return s && { label, start: s.start, end: s.end };
  };
  const nakTiming = (t: number): Timing | undefined => {
    const s = at(nak, t);
    return s && { label: n("Natchathiram", "நட்சத்திரம்"), start: s.start, end: s.end };
  };

  /** Days where `test` is true, keeping only the first of consecutive matches. */
  const firstOfRuns = (test: (p: Panchang, i: number) => boolean) =>
    days.flatMap((p, i) => (test(p, i) && !(i > 0 && test(days[i - 1], i - 1)) ? [i] : []));

  /** Tamil date (month, day). */
  const tamilDate = (m: number, d: number) => firstOfRuns((p) => month(p) === m && p.tamil.day === d);
  /** Natchathiram `k` at sunrise in Tamil month `m`. */
  const nakAtSunrise = (m: number, k: number) => firstOfRuns((p) => month(p) === m && at(nak, sunrise(p))?.index === k);
  /** Tithi `k` running at a given moment of the day, in Tamil month `m`. */
  const tithiAtTime = (m: number, k: number, when: (p: Panchang) => number) =>
    firstOfRuns((p) => month(p) === m && at(tithi, when(p))?.index === k);
  /** Days marked with this special observance name (observances.ts). */
  const special = (en: string) => days.flatMap((p, i) => (obs[i].some((o) => o.name.en === en) ? [i] : []));
  /**
   * First day from index `from` (inclusive) where tithi `k` is running at sunrise,
   * or where `k` is kshaya (starts after sunrise and ends before the next sunrise):
   * like observances.ts, a kshaya tithi belongs to the day it starts.
   */
  const tithiDay = (from: number, k: number) => {
    for (let i = Math.max(0, from); i < days.length; i++) {
      const p = days[i];
      if (p.tithi[0].index === k || p.tithi.slice(1, -1).some((e) => e.index === k)) return i;
    }
    return -1;
  };

  return { tithi, nak, at, sunrise, midday, midnight, month, tithiTiming, nakTiming, tamilDate, nakAtSunrise, tithiAtTime, special, tithiDay };
}

// ---------- the festivals ----------
export type FestivalDef = {
  key: FestivalKey;
  name: Name;
  find: (c: Ctx) => Occurrence[];
};

export const FESTIVALS: FestivalDef[] = [
  {
    // Pongal: Thai 1 (the day the Sun enters Makaram, by the Tamil sunset rule).
    // Bhogi is the day before, Mattu Pongal Thai 2, Kaanum Pongal Thai 3.
    key: "pongal",
    name: n("Pongal", "பொங்கல்"),
    find: (c) => {
      const h = helpers(c);
      return h.tamilDate(9, 1).map((i) => {
        const d = (k: number) => c.days[i + k]?.date ?? DateTime.fromISO(c.days[i].date).plus({ days: k }).toISODate()!;
        return {
          date: c.days[i].date,
          timing: { label: n("Sun enters Makaram (Makara Sankranti)", "மகர சங்கராந்தி"), start: c.days[i].tamil.sankranti },
          days: [
            { label: n("Bhogi", "போகி"), date: d(-1) },
            { label: n("Thai Pongal", "தைப்பொங்கல்"), date: d(0) },
            { label: n("Mattu Pongal", "மாட்டுப் பொங்கல்"), date: d(1) },
            { label: n("Kaanum Pongal", "காணும் பொங்கல்"), date: d(2) },
          ],
        };
      });
    },
  },
  {
    // Thai Poosam: Poosam natchathiram at sunrise in Thai.
    key: "thai-poosam",
    name: n("Thai Poosam", "தைப்பூசம்"),
    find: (c) => {
      const h = helpers(c);
      return h.nakAtSunrise(9, 7).map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Masi Magam: Magam natchathiram at sunrise in Maasi.
    key: "masi-magam",
    name: n("Masi Magam", "மாசி மகம்"),
    find: (c) => {
      const h = helpers(c);
      return h.nakAtSunrise(10, 9).map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Maha Shivaratri: Theipirai Chaturdasi running at local midnight in Maasi.
    // TO CHECK: some panchangams use nishita kalam rather than exact midnight.
    key: "maha-shivaratri",
    name: n("Maha Shivaratri", "மகா சிவராத்திரி"),
    find: (c) => {
      const h = helpers(c);
      return h.tithiAtTime(10, 28, h.midnight).map((i) => ({ date: c.days[i].date, timing: h.tithiTiming(h.midnight(c.days[i]), n("Chaturdasi", "சதுர்த்தசி")) }));
    },
  },
  {
    // Panguni Uthiram: Uthiram natchathiram at sunrise in Panguni.
    key: "panguni-uthiram",
    name: n("Panguni Uthiram", "பங்குனி உத்திரம்"),
    find: (c) => {
      const h = helpers(c);
      return h.nakAtSunrise(11, 11).map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Tamil New Year (Puthandu): Chithirai 1.
    key: "tamil-new-year",
    name: n("Tamil New Year (Puthandu)", "தமிழ்ப் புத்தாண்டு"),
    find: (c) => {
      const h = helpers(c);
      return h.tamilDate(0, 1).map((i) => ({
        date: c.days[i].date,
        timing: { label: n("Sun enters Mesham (Chithirai month begins)", "சித்திரை மாதப் பிறப்பு"), start: c.days[i].tamil.sankranti },
      }));
    },
  },
  {
    // Chithra Pournami: the Pournami day in Chithirai (same rule as observances.ts).
    key: "chithra-pournami",
    name: n("Chithra Pournami", "சித்ரா பௌர்ணமி"),
    find: (c) => {
      const h = helpers(c);
      return h.special("Chithra Pournami").map((i) => ({ date: c.days[i].date, timing: h.tithiTiming(h.sunrise(c.days[i]) + 1, n("Pournami", "பௌர்ணமி")) }));
    },
  },
  {
    // Vaikasi Visakam: Visakam natchathiram at sunrise in Vaikasi.
    key: "vaikasi-visakam",
    name: n("Vaikasi Visakam", "வைகாசி விசாகம்"),
    find: (c) => {
      const h = helpers(c);
      return h.nakAtSunrise(1, 15).map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Aadi Pooram: Pooram natchathiram at sunrise in Aadi.
    key: "aadi-pooram",
    name: n("Aadi Pooram", "ஆடிப் பூரம்"),
    find: (c) => {
      const h = helpers(c);
      return h.nakAtSunrise(3, 10).map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Aadi Perukku: Aadi 18.
    key: "aadi-perukku",
    name: n("Aadi Perukku", "ஆடிப் பெருக்கு"),
    find: (c) => helpers(c).tamilDate(3, 18).map((i) => ({ date: c.days[i].date })),
  },
  {
    // Krishna Jayanthi (Gokulashtami): Theipirai Ashtami running at local midnight in Avani.
    // TO CHECK: Vaishnava (Sri Jayanthi) reckoning also looks for Rohini natchathiram.
    key: "krishna-jayanthi",
    name: n("Krishna Jayanthi (Gokulashtami)", "கிருஷ்ண ஜெயந்தி"),
    find: (c) => {
      const h = helpers(c);
      return h.tithiAtTime(4, 22, h.midnight).map((i) => ({ date: c.days[i].date, timing: h.tithiTiming(h.midnight(c.days[i]), n("Ashtami", "அஷ்டமி")) }));
    },
  },
  {
    // Vinayagar Chathurthi: Valarpirai Chathurthi running at midday (madhyahna) in Avani.
    key: "vinayagar-chathurthi",
    name: n("Vinayagar Chathurthi", "விநாயகர் சதுர்த்தி"),
    find: (c) => {
      const h = helpers(c);
      return h.tithiAtTime(4, 3, h.midday).map((i) => ({ date: c.days[i].date, timing: h.tithiTiming(h.midday(c.days[i]), n("Chathurthi", "சதுர்த்தி")) }));
    },
  },
  {
    // Navaratri: begins on the Valarpirai Prathamai day after Mahalaya Amavasai
    // (Prathamai at sunrise, or the day a kshaya Prathamai starts, which can be the
    // Mahalaya day itself, as on 30 Sep 2027). Saraswati & Ayudha Puja: the Navami
    // day after that; Vijayadasami: the Dasami day. TO CHECK against printed panchangams.
    key: "navaratri",
    name: n("Navaratri", "நவராத்திரி"),
    find: (c) => {
      const h = helpers(c);
      return h.special("Mahalaya Amavasai").flatMap((m) => {
        const start = h.tithiDay(m, 0);
        const navami = start < 0 ? -1 : h.tithiDay(start + 1, 8);
        const dasami = navami < 0 ? -1 : h.tithiDay(navami + 1, 9);
        if (start < 0 || navami < 0 || dasami < 0) return [];
        return [
          {
            date: c.days[start].date,
            days: [
              { label: n("Navaratri begins", "நவராத்திரி ஆரம்பம்"), date: c.days[start].date },
              { label: n("Saraswati & Ayudha Puja", "சரஸ்வதி, ஆயுத பூஜை"), date: c.days[navami].date },
              { label: n("Vijayadasami", "விஜயதசமி"), date: c.days[dasami].date },
            ],
          },
        ];
      });
    },
  },
  {
    // Deepavali: Naraka Chathurdasi, the first Theipirai Chaturdasi day after
    // Mahalaya Amavasai (Chaturdasi at sunrise; Tamil Nadu celebrates at dawn, in Aippasi).
    key: "deepavali",
    name: n("Deepavali", "தீபாவளி"),
    find: (c) => {
      const h = helpers(c);
      return h.special("Mahalaya Amavasai").flatMap((m) => {
        const i = h.tithiDay(m + 1, 28);
        return i < 0 ? [] : [{ date: c.days[i].date, timing: h.tithiTiming(h.sunrise(c.days[i]), n("Chaturdasi", "சதுர்த்தசி")) }];
      });
    },
  },
  {
    // Kanda Sashti: Soorasamharam is Skanda Sashti (Valarpirai Sashti in Aippasi,
    // observances.ts). The viratham begins 5 days earlier; Thirukalyanam is the next day.
    key: "kanda-sashti",
    name: n("Kanda Sashti", "கந்த சஷ்டி"),
    find: (c) => {
      const h = helpers(c);
      return h.special("Skanda Sashti").map((i) => {
        const d = (k: number) => DateTime.fromISO(c.days[i].date).plus({ days: k }).toISODate()!;
        return {
          date: c.days[i].date,
          timing: h.tithiTiming(h.sunrise(c.days[i]) + 1, n("Sashti", "சஷ்டி")),
          days: [
            { label: n("Viratham begins", "விரதம் ஆரம்பம்"), date: d(-5) },
            { label: n("Soorasamharam", "சூரசம்ஹாரம்"), date: d(0) },
            { label: n("Thirukalyanam", "திருக்கல்யாணம்"), date: d(1) },
          ],
        };
      });
    },
  },
  {
    // Karthigai Deepam: Karthigai natchathiram day in Karthigai (observances.ts).
    key: "karthigai-deepam",
    name: n("Karthigai Deepam", "கார்த்திகை தீபம்"),
    find: (c) => {
      const h = helpers(c);
      return h.special("Karthigai Deepam").map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Vaikunta Ekadasi: Valarpirai Ekadasi in Margazhi (observances.ts).
    key: "vaikunta-ekadasi",
    name: n("Vaikunta Ekadasi", "வைகுண்ட ஏகாதசி"),
    find: (c) => {
      const h = helpers(c);
      return h.special("Vaikunta Ekadasi").map((i) => ({ date: c.days[i].date, timing: h.tithiTiming(h.sunrise(c.days[i]) + 1, n("Ekadasi", "ஏகாதசி")) }));
    },
  },
  {
    // Arudra Darisanam: Thiruvathirai natchathiram at sunrise in Margazhi.
    key: "arudra-darisanam",
    name: n("Arudra Darisanam", "ஆருத்ரா தரிசனம்"),
    find: (c) => {
      const h = helpers(c);
      return h.nakAtSunrise(8, 5).map((i) => ({ date: c.days[i].date, timing: h.nakTiming(h.sunrise(c.days[i])) }));
    },
  },
  {
    // Hanuman Jayanthi (Tamil tradition): Amavasai at sunrise in Margazhi.
    // TO CHECK: many temples follow Moolam natchathiram with the Margazhi Amavasai.
    key: "hanuman-jayanthi",
    name: n("Hanuman Jayanthi", "அனுமன் ஜெயந்தி"),
    find: (c) => {
      const h = helpers(c);
      return h.tithiAtTime(8, 29, h.sunrise).map((i) => ({ date: c.days[i].date, timing: h.tithiTiming(h.sunrise(c.days[i]), n("Amavasai", "அமாவாசை")) }));
    },
  },
];

export const festivalByKey = (k: string) => FESTIVALS.find((f) => f.key === k);
