import { GOWRI_DAY, GOWRI_NIGHT, KULIGAI, RAHU, YAMA } from "@/engine/panchang";
import { GOWRI } from "@/engine/names";

// Long-form guide articles (English only for now; Tamil versions to follow).
// Text supports inline links written as [label](/en/path).

export type Block = {
  h?: string; // section heading (h2)
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][]; note?: string };
};

export type Article = {
  slug: string;
  title: string; // h1
  metaTitle: string;
  desc: string;
  intro: string;
  blocks: Block[];
  faq: { q: string; a: string }[];
};

export const GUIDE_UPDATED = "19 December 2026";
export const guidePath = (slug?: string) => (slug ? `/en/guide/${slug}` : "/en/guide");

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Slot n (1–8) of a 6:00–18:00 day, e.g. "16:30 – 18:00". */
function slotTime(n: number) {
  const f = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const start = 360 + (n - 1) * 90;
  return `${f(start)} – ${f(start + 90)}`;
}

const kalamRows = WEEKDAYS.map((d, i) => [d, slotTime(RAHU[i]), slotTime(YAMA[i]), slotTime(KULIGAI[i])]);
const gowriName = (k: keyof typeof GOWRI) => `${GOWRI[k].en}${GOWRI[k].good ? "" : " ✗"}`;
const gowriRows = (table: typeof GOWRI_DAY) => WEEKDAYS.map((d, i) => [d, ...table[i].map(gowriName)]);

export const ARTICLES: Article[] = [
  {
    slug: "rahu-kalam",
    title: "Rahu Kalam, Yamagandam and Kuligai Explained",
    metaTitle: "Rahu Kalam, Yamagandam & Kuligai Timings Explained",
    desc: "Rahu Kalam, Yamagandam and Kuligai explained: what they mean, how they are calculated and the timings for every weekday.",
    intro:
      "Rahu Kalam is probably the most checked timing in any Tamil home. Before a journey, a purchase or a new start, many families first ask: “Is it Rahu Kalam now?” This guide explains what Rahu Kalam, Yamagandam and Kuligai are, how they are worked out, and how to use them sensibly.",
    blocks: [
      {
        h: "What are they?",
        p: [
          "Rahu Kalam (ராகு காலம்), Yamagandam (எமகண்டம்) and Kuligai (குளிகை) are three periods of about one and a half hours that come every day. Each is linked to a shadow planet or a son of Saturn in traditional astrology: Rahu, Yama (Yamagandam) and Gulika (Kuligai).",
          "Traditionally, Rahu Kalam and Yamagandam are avoided for starting anything important, such as a new job, a business, a house-warming, a wedding ritual or a long journey. Kuligai is treated differently: it is believed that whatever is done in Kuligai tends to repeat. So it is avoided for things you would not want to happen again (like a funeral or repaying a loan by borrowing), while some families consider it fine, even good, for things they want to repeat.",
        ],
      },
      {
        h: "How are they calculated?",
        p: [
          "The daytime, from sunrise to sunset, is divided into eight equal parts. Each weekday has a fixed part for Rahu Kalam, Yamagandam and Kuligai. For example, on Monday Rahu Kalam is the 2nd part of the day, and on Sunday it is the 8th (last) part.",
          "Because the parts depend on sunrise and sunset, their length changes through the year. In Chennai the daytime is between about 11 and 13 hours, so each part is roughly 82 to 98 minutes. In London, where summer days last over 16 hours and winter days under 8, a Rahu Kalam can be more than 2 hours long in June and just under one hour in December.",
          "This is why the fixed timings printed on some charts (like “Monday 7:30 – 9:00”) are only an approximation. Dhina Panchangam calculates the actual sunrise and sunset for your city and date, so the timings on our [Rahu Kalam today](/en/rahu-kalam-today/chennai) page are exact for where you are.",
        ],
      },
      {
        h: "Timings for each weekday",
        p: ["The table below shows the usual timings when sunrise is at 6:00 and sunset at 18:00. Your real timings will shift a little with your local sunrise and sunset."],
        table: {
          head: ["Day", "Rahu Kalam", "Yamagandam", "Kuligai"],
          rows: kalamRows,
          note: "Approximate, for a 6:00 sunrise and 18:00 sunset. Check today's exact timings for your city.",
        },
      },
      {
        h: "An easy way to remember Rahu Kalam",
        p: [
          "Notice that Rahu Kalam moves through the day in a set pattern: Monday early morning (7:30), Saturday (9:00), Friday (10:30), Wednesday (12:00), Thursday (13:30), Tuesday (15:00) and Sunday evening (16:30). Kuligai is even simpler: it starts at the last part on Sunday and moves one part earlier each day, so on Saturday it is the very first part after sunrise.",
        ],
      },
      {
        h: "Do they apply at night?",
        p: [
          "In the common Tamil practice, Rahu Kalam, Yamagandam and Kuligai are counted only for the daytime. Some traditions also divide the night into eight parts with a different order, but most printed Tamil panchangams and calendars show only the daytime periods, and that is what we show too.",
        ],
      },
      {
        h: "How to use these timings",
        list: [
          "Plan important beginnings (signing, travel, pooja, joining a job) outside Rahu Kalam and Yamagandam.",
          "If something urgent must be done, many elders advise simply praying before starting rather than worrying.",
          "Combine with [Nalla Neram](/en/nalla-neram-today/chennai): a good Gowri slot that does not overlap Rahu Kalam or Yamagandam is the time most families choose.",
          "For big events like weddings or griha pravesam, families usually consult a priest or astrologer for a full muhurtham, which considers much more than these three periods.",
        ],
      },
      {
        h: "Why our timings may differ from another website",
        p: [
          "Small differences of a few minutes come from how sunrise is defined (the top edge of the Sun or its centre, and whether atmospheric bending is included). We use the common modern definition: the moment the top edge of the Sun appears on the horizon, with standard refraction. If you see a big difference, please [contact us](/en/contact) with the city and date.",
        ],
      },
    ],
    faq: [
      {
        q: "What time is Rahu Kalam today?",
        a: "Rahu Kalam depends on your city's sunrise and sunset. Open the Rahu Kalam Today page on Dhina Panchangam and choose your city for the exact timing.",
      },
      {
        q: "Is Rahu Kalam the same every Monday?",
        a: "It is always the second of the eight parts of the daytime on Monday, but the clock time shifts slightly through the year as sunrise and sunset change. With a 6:00 sunrise it is about 7:30 to 9:00.",
      },
      {
        q: "What is the difference between Rahu Kalam and Yamagandam?",
        a: "Both are periods of about 1.5 hours avoided for new beginnings. They fall in different parts of the day and are linked to different planets: Rahu and Yama.",
      },
      {
        q: "Is Kuligai good or bad?",
        a: "Kuligai is believed to make actions repeat. It is avoided for things you would not want repeated, and some families use it for things they would like to happen again.",
      },
    ],
  },

  {
    slug: "nalla-neram",
    title: "Nalla Neram and Gowri Panchangam: A Simple Guide",
    metaTitle: "Nalla Neram & Gowri Panchangam Explained",
    desc: "Nalla Neram and Gowri Panchangam explained: the 8 good and bad periods, day and night tables for every weekday and how to pick a good time.",
    intro:
      "“Nalla neram” (நல்ல நேரம்) simply means “good time”. When Tamil families talk about checking the nalla neram before leaving home or starting something new, they usually mean the good periods of the Gowri Panchangam. Here is how it works.",
    blocks: [
      {
        h: "What is Gowri Panchangam?",
        p: [
          "Gowri Panchangam (கௌரி பஞ்சாங்கம்), also called Gowri Nalla Neram, is a simple system used widely in Tamil Nadu. The daytime (sunrise to sunset) is divided into eight equal parts, and the night (sunset to next sunrise) into another eight. Each part gets one of eight names, in an order that depends on the weekday.",
          "Five of the names are good and three are not. The good ones together make up the day's nalla neram.",
        ],
      },
      {
        h: "The eight Gowri periods",
        table: {
          head: ["Name", "Tamil", "Meaning", "Good?"],
          rows: [
            ["Amirtham", "அமிர்தம்", "Nectar – very auspicious", "Good"],
            ["Uthi", "உத்தி", "Progress, success", "Good"],
            ["Laabam", "லாபம்", "Profit, gain", "Good"],
            ["Dhanam", "தனம்", "Wealth", "Good"],
            ["Sugam", "சுகம்", "Comfort, well-being", "Good"],
            ["Rogam", "ரோகம்", "Illness", "Avoid"],
            ["Soram", "சோரம்", "Loss, theft", "Avoid"],
            ["Visham", "விஷம்", "Poison", "Avoid"],
          ],
        },
      },
      {
        h: "Daytime order for each weekday",
        p: ["Read each row from left to right: the first column after the day is the first part after sunrise. Names marked ✗ are the periods to avoid."],
        table: { head: ["Day", "1", "2", "3", "4", "5", "6", "7", "8"], rows: gowriRows(GOWRI_DAY) },
      },
      {
        h: "Night-time order for each weekday",
        p: ["The night starts at sunset. The order is different from the daytime order of the same weekday."],
        table: {
          head: ["Night of", "1", "2", "3", "4", "5", "6", "7", "8"],
          rows: gowriRows(GOWRI_NIGHT),
          note: "Published calendars disagree on the last night slot of Saturday (Rogam or Soram). We follow the reading that includes all eight names once.",
        },
      },
      {
        h: "How long is each period?",
        p: [
          "Like Rahu Kalam, each period is one-eighth of the daytime or night-time, so the length depends on your city and the season. With a 12-hour day each period is 1.5 hours. Our [Nalla Neram today](/en/nalla-neram-today/chennai) page works out the exact start and end times from your city's sunrise and sunset, and joins back-to-back good periods into single windows so they are easy to read.",
        ],
      },
      {
        h: "How to choose a good time",
        list: [
          "Pick a good Gowri period (Amirtham, Uthi, Laabam, Dhanam or Sugam).",
          "Check that it does not overlap [Rahu Kalam or Yamagandam](/en/guide/rahu-kalam). Many families skip any good period that overlaps them.",
          "For things like travel, buying, paying a first instalment or starting work, this is usually enough.",
          "For a wedding, house-warming or other major event, a full muhurtham from your priest or astrologer considers the tithi, natchathiram, lagnam and more.",
        ],
      },
      {
        h: "Nalla Neram and Horai",
        p: [
          "Some people also use Horai, the planetary hours, where each hour of the day is ruled by one of seven planets. For example, Guru (Jupiter) and Sukra (Venus) horai are considered good for most beginnings. Horai is a separate system from Gowri Panchangam; you can see both on our [Horai today](/en/horai-today/chennai) page.",
        ],
      },
    ],
    faq: [
      {
        q: "What is nalla neram today?",
        a: "Nalla neram changes every day with the weekday and your city's sunrise and sunset. Open the Nalla Neram Today page on Dhina Panchangam and select your city.",
      },
      {
        q: "Which Gowri period is the best?",
        a: "Amirtham is considered the most auspicious. Uthi, Laabam, Dhanam and Sugam are also good.",
      },
      {
        q: "Is Gowri Panchangam the same as the daily panchangam?",
        a: "No. The daily panchangam gives tithi, vaaram, natchathiram, yogam and karanam. Gowri Panchangam is a separate system that divides the day and night into eight good and bad periods.",
      },
    ],
  },

  {
    slug: "panchangam",
    title: "How to Read a Tamil Panchangam",
    metaTitle: "How to Read a Tamil Panchangam – Simple Guide",
    desc: "Learn to read a Tamil panchangam: tithi, vaaram, natchathiram, yogam and karanam explained simply, with an example.",
    intro:
      "The word panchangam (பஞ்சாங்கம்) means “five limbs”. A daily panchangam tells you the five key facts about the day: tithi, vaaram, natchathiram, yogam and karanam. Once you know what each one means, reading a panchangam takes less than a minute.",
    blocks: [
      {
        h: "1. Tithi (திதி) – the lunar day",
        p: [
          "A tithi is based on the distance between the Moon and the Sun. Every time the Moon moves 12 degrees further ahead of the Sun, a new tithi begins. There are 30 tithis in a lunar month: 15 in the waxing fortnight, Valarpirai (வளர்பிறை), ending with Pournami, the full moon, and 15 in the waning fortnight, Theipirai (தேய்பிறை), ending with Amavasai, the new moon.",
          "The tithis are Prathamai, Dvitiyai, Tritiyai, Chaturthi, Panchami, Sashti, Saptami, Ashtami, Navami, Dasami, Ekadasi, Dvadasi, Trayodasi, Chaturdasi and then Pournami or Amavasai.",
          "A tithi does not follow the clock: it can start at any time and lasts from about 19 to 26 hours. That is why a panchangam shows the tithi with its ending time, for example “Sashti till 14:32, then Saptami”. Most vrathams, such as [Ekadasi, Pradosham and Sashti](/en/guide/vratham-days), depend on the tithi.",
        ],
      },
      {
        h: "2. Vaaram (வாரம்) – the weekday",
        p: [
          "Vaaram is the weekday: Gnayiru (Sunday), Thingal (Monday), Sevvai (Tuesday), Budhan (Wednesday), Viyazhan (Thursday), Velli (Friday) and Sani (Saturday). In the panchangam the day begins at sunrise, not midnight, so the hours after midnight still belong to the previous day until the sun rises. The weekday also decides [Rahu Kalam](/en/guide/rahu-kalam) and the [Gowri Nalla Neram](/en/guide/nalla-neram) order.",
        ],
      },
      {
        h: "3. Natchathiram (நட்சத்திரம்) – the Moon's star",
        p: [
          "The sky is divided into 27 natchathirams (also spelt nakshatra or star), each 13° 20′ wide. The day's natchathiram is the one the Moon is passing through. The Moon spends about a day in each natchathiram.",
          "Your birth star (janma natchathiram) is the natchathiram on the day you were born. It matters for naming ceremonies, marriage matching and choosing auspicious days. The 27 natchathirams begin with Aswini, Bharani and Karthigai, and end with Uthiradam, Thiruvonam, Avittam, Sadhayam, Poorattadhi, Uthirattadhi and Revathi. Festivals such as Thai Poosam, Panguni Uthiram and Karthigai Deepam are fixed by natchathiram.",
        ],
      },
      {
        h: "4. Yogam (யோகம்) – the combined position",
        p: [
          "Yogam is found by adding the positions of the Sun and the Moon. Like natchathirams, there are 27 yogams, each covering 13° 20′ of the total. Some, such as Siddhi and Amirtha, are considered auspicious, while a few, such as Vyatipata and Vaidhriti, are avoided for new beginnings.",
          "Tamil calendars also often show a separate “Amirtha / Siddha / Marana yogam” for the day, which comes from the weekday and natchathiram together. That is a different thing from the 27 yogams.",
        ],
      },
      {
        h: "5. Karanam (கரணம்) – half a tithi",
        p: [
          "A karanam is half a tithi, so there are two karanams in each tithi and about two each day. There are 11 karanams: seven (Bava, Balava, Kaulava, Taitila, Garaja, Vanija and Vishti) repeat through the month, and four (Shakuni, Chatushpada, Naga and Kimstughna) come only once, around Amavasai. Vishti, also called Bhadra, is avoided for auspicious work.",
        ],
      },
      {
        h: "Other details you will often see",
        list: [
          "Sunrise and sunset: the day's timings are measured from these, and they change by city.",
          "Tamil month and date: for example “Margazhi 4”. Tamil months follow the Sun. See [Tamil months explained](/en/guide/tamil-months).",
          "Tamil year name: the 60-year cycle, for example Parabhava (2026–27).",
          "Rahu Kalam, Yamagandam, Kuligai and Nalla Neram: the good and bad periods of the day.",
          "Chandrashtamam (in many printed calendars): the days when the Moon is in the 8th sign from your birth sign, which many people avoid for important work.",
        ],
      },
      {
        h: "How to read today's panchangam: an example",
        p: [
          "Say the panchangam shows: Margazhi 4, Saturday, Valarpirai Dasami till 10:15 then Ekadasi, Bharani natchathiram till 18:40, Siddhi yogam, Garaja karanam. This means it is the 4th day of the Tamil month Margazhi, a Saturday, in the waxing fortnight. The 10th tithi ends at 10:15 and Ekadasi begins, so many people would fast for Ekadasi on the next day, when Ekadasi is running at sunrise. The Moon is in Bharani until the evening, and the yogam is a good one.",
          "You can see all of this for your own city on our [Panchangam today](/en/panchangam-today/chennai) page, and for any date on the [Tamil calendar](/en/tamil-calendar).",
        ],
      },
      {
        h: "Thirukanitha and Vakya panchangams",
        p: [
          "There are two main traditions of calculation in Tamil Nadu. Vakya panchangam uses traditional verse-based formulas. Thirukanitha (drik) panchangam uses modern astronomical positions. Dhina Panchangam is a thirukanitha panchangam: we calculate the actual positions of the Sun and Moon using the Swiss Ephemeris with the Lahiri ayanamsa. Timings can differ from a vakya panchangam by a few minutes to a few hours, and occasionally a festival date can differ by a day.",
        ],
      },
    ],
    faq: [
      {
        q: "What are the five parts of a panchangam?",
        a: "Tithi (lunar day), vaaram (weekday), natchathiram (the Moon's star), yogam and karanam (half of a tithi).",
      },
      {
        q: "Why does the panchangam day start at sunrise?",
        a: "In the Hindu calendar a day runs from one sunrise to the next. The tithi and natchathiram running at sunrise are usually taken as the ones for that day.",
      },
      {
        q: "What is the difference between Valarpirai and Theipirai?",
        a: "Valarpirai is the waxing fortnight from Amavasai to Pournami. Theipirai is the waning fortnight from Pournami to Amavasai.",
      },
    ],
  },

  {
    slug: "tamil-months",
    title: "The 12 Tamil Months and Their Festivals",
    metaTitle: "12 Tamil Months: Dates & Festivals Explained",
    desc: "The 12 Tamil months from Chithirai to Panguni: when each month starts, why it follows the Sun and the main festivals of each month.",
    intro:
      "The Tamil calendar is a solar calendar: each Tamil month begins when the Sun moves into a new zodiac sign. That is why Tamil months always start around the middle of an English month, and why Pongal falls on 14 or 15 January almost every year.",
    blocks: [
      {
        h: "How a Tamil month begins",
        p: [
          "The moment the Sun enters a new rasi (sign) is called a sankranti (in Tamil, often “matha pirappu”, the birth of the month). If the sankranti happens before sunset, that day is the first day of the new Tamil month. If it happens after sunset, the month starts the next day. Tamil months have 29 to 32 days, because the Sun moves faster in some parts of the year than in others.",
          "Because the rule uses local sunset, the first day of a month can sometimes differ by a day between India and cities abroad. For example, in 2026 Aippasi 1 was 17 October in London but 18 October in Chennai.",
        ],
      },
      {
        h: "The 12 Tamil months",
        table: {
          head: ["Tamil month", "Tamil", "Sun in", "Usually starts"],
          rows: [
            ["Chithirai", "சித்திரை", "Mesham (Aries)", "14 April"],
            ["Vaikasi", "வைகாசி", "Rishabam (Taurus)", "15 May"],
            ["Aani", "ஆனி", "Midhunam (Gemini)", "15 June"],
            ["Aadi", "ஆடி", "Kadagam (Cancer)", "17 July"],
            ["Aavani", "ஆவணி", "Simmam (Leo)", "17 August"],
            ["Purattasi", "புரட்டாசி", "Kanni (Virgo)", "17 September"],
            ["Aippasi", "ஐப்பசி", "Thulam (Libra)", "17–18 October"],
            ["Karthigai", "கார்த்திகை", "Viruchigam (Scorpio)", "16–17 November"],
            ["Margazhi", "மார்கழி", "Dhanusu (Sagittarius)", "16 December"],
            ["Thai", "தை", "Magaram (Capricorn)", "14–15 January"],
            ["Maasi", "மாசி", "Kumbam (Aquarius)", "13 February"],
            ["Panguni", "பங்குனி", "Meenam (Pisces)", "14–15 March"],
          ],
          note: "Dates can move by a day from year to year. See the exact dates in our Tamil calendar.",
        },
      },
      {
        h: "Festivals month by month",
        p: [
          "Most Tamil festivals are fixed by a Tamil month together with a tithi or natchathiram. The list below shows where each one usually falls. Our [festival list](/en/festivals/2027) gives the exact dates for your city.",
        ],
        list: [
          "Chithirai: [Tamil New Year](/en/tamil-new-year/2027) (Chithirai 1) and [Chithra Pournami](/en/chithra-pournami/2027).",
          "Vaikasi: [Vaikasi Visakam](/en/vaikasi-visakam/2027), the birthday of Lord Murugan.",
          "Aani: Aani Thirumanjanam at Chidambaram.",
          "Aadi: a month for Amman worship, with [Aadi Perukku](/en/aadi-perukku/2027) (Aadi 18), [Aadi Pooram](/en/aadi-pooram/2027), Aadi Amavasai and Aadi Kiruthigai.",
          "Aavani: [Vinayagar Chathurthi](/en/vinayagar-chathurthi/2027) and often [Krishna Jayanthi](/en/krishna-jayanthi/2027).",
          "Purattasi: Purattasi Saturdays for Lord Venkatesa, Mahalaya Amavasai and the start of [Navaratri](/en/navaratri/2027).",
          "Aippasi: usually [Deepavali](/en/deepavali/2027) and [Kanda Sashti](/en/kanda-sashti/2027).",
          "Karthigai: [Karthigai Deepam](/en/karthigai-deepam/2027) and the start of the Sabarimala season.",
          "Margazhi: the holiest month for devotion, with [Vaikunta Ekadasi](/en/vaikunta-ekadasi/2027), [Arudra Darisanam](/en/arudra-darisanam/2027) and [Hanuman Jayanthi](/en/hanuman-jayanthi/2027).",
          "Thai: [Pongal](/en/pongal/2027) (Thai 1), [Thai Poosam](/en/thai-poosam/2027) and Thai Amavasai.",
          "Maasi: [Masi Magam](/en/masi-magam/2027) and usually [Maha Shivaratri](/en/maha-shivaratri/2027).",
          "Panguni: [Panguni Uthiram](/en/panguni-uthiram/2027), the day of divine weddings.",
        ],
      },
      {
        h: "Months considered auspicious or not",
        p: [
          "Many families avoid weddings and house-warmings in Aadi, Purattasi and Margazhi, which are seen as months for prayer rather than celebration, while Thai, Vaikasi and Aavani are popular wedding months. Customs vary between families and communities, so check with your elders or priest.",
        ],
      },
      {
        h: "The Tamil year",
        p: [
          "The Tamil year begins on Chithirai 1, Tamil New Year (Puthandu), in mid-April. Years are named in a cycle of 60, from Prabhava to Akshaya. The year from April 2026 to April 2027 is Parabhava.",
        ],
      },
    ],
    faq: [
      {
        q: "Which is the first Tamil month?",
        a: "Chithirai is the first Tamil month. It begins around 14 April with Tamil New Year.",
      },
      {
        q: "Why does Pongal fall on 14 or 15 January?",
        a: "Pongal is Thai 1, the day the Sun enters Magaram (Capricorn). Because the Tamil calendar follows the Sun, this lands on 14 or 15 January almost every year.",
      },
      {
        q: "Why do Tamil months have different lengths?",
        a: "Each month lasts as long as the Sun takes to cross one zodiac sign. The Earth's orbit is not a perfect circle, so this takes 29 to 32 days depending on the season.",
      },
    ],
  },

  {
    slug: "vratham-days",
    title: "Amavasai, Pournami, Ekadasi and Other Vratham Days Explained",
    metaTitle: "Amavasai, Pournami, Ekadasi & Vratham Days Explained",
    desc: "Amavasai, Pournami, Ekadasi, Pradosham, Sashti, Kiruthigai and Sankatahara Chaturthi explained: meaning, rituals and how dates are fixed.",
    intro:
      "Every month has a set of special days, called vrathams, when many Tamil families fast, visit the temple or pray at home. Most follow the Moon, so their English dates change every month. Here is what each one is and how its date is fixed.",
    blocks: [
      {
        h: "Amavasai (அமாவாசை) – new moon",
        p: [
          "Amavasai is the new moon, the last tithi of the waning fortnight. It is the day for remembering ancestors with tharpanam (offering water and sesame). Three Amavasais are especially important: Thai Amavasai, Aadi Amavasai and Mahalaya Amavasai in Purattasi.",
          "The day is usually the one on which Amavasai is running at sunrise. See all dates: [Amavasai 2027](/en/amavasai/2027).",
        ],
      },
      {
        h: "Pournami (பௌர்ணமி) – full moon",
        p: [
          "Pournami is the full moon. Many people fast, perform Satyanarayana pooja or walk around Thiruvannamalai hill (girivalam). Chithra Pournami and Karthigai Pournami (Karthigai Deepam) are the biggest. See all dates: [Pournami 2027](/en/pournami/2027).",
        ],
      },
      {
        h: "Ekadasi (ஏகாதசி) – Vishnu's day",
        p: [
          "Ekadasi is the 11th tithi of each fortnight, so it comes twice a month. Devotees of Lord Vishnu fast from grains and break the fast the next morning, on Dvadasi. Vaikunta Ekadasi in Margazhi is the most important of the year. See all dates: [Ekadasi 2027](/en/ekadasi/2027).",
        ],
      },
      {
        h: "Pradosham (பிரதோஷம்) – Shiva's twilight",
        p: [
          "Pradosham falls on the 13th tithi, Trayodasi, of each fortnight. The prayer is done in the evening twilight, the pradosha kalam, roughly the 1.5 hours after sunset, when Shiva temples perform abhishekam to Nandi. A Pradosham on a Saturday (Sani Pradosham) or Monday (Soma Pradosham) is considered especially powerful.",
          "Because the evening matters, Pradosham is kept on the day when Trayodasi is running during the pradosha kalam, which is not always the same day as Trayodasi at sunrise. See all dates: [Pradosham 2027](/en/pradosham/2027).",
        ],
      },
      {
        h: "Sashti (சஷ்டி) – Murugan's day",
        p: [
          "Sashti, the 6th tithi of the waxing fortnight, is sacred to Lord Murugan. Many devotees fast on this day. The six-day Kanda Sashti in Aippasi, ending with Soorasamharam, is the year's biggest Sashti. See all dates: [Sashti 2027](/en/sashti/2027).",
        ],
      },
      {
        h: "Kiruthigai (கிருத்திகை) – Murugan's star",
        p: [
          "Kiruthigai is not a tithi but a natchathiram: the day the Moon is in Karthigai (Krittika) star, which comes about once a month. It is another important day for Murugan devotees, and Aadi Kiruthigai draws huge crowds to Murugan temples. See all dates: [Kiruthigai 2027](/en/kiruthigai/2027).",
        ],
      },
      {
        h: "Sankatahara Chaturthi (சங்கடஹர சதுர்த்தி) – Ganesha's day",
        p: [
          "Sankatahara Chaturthi is the 4th tithi of the waning fortnight. Devotees of Lord Vinayagar fast all day and break the fast after seeing the Moon rise. So the day is chosen by whether Chaturthi is running at moonrise. See all dates: [Sankatahara Chaturthi 2027](/en/sankatahara-chaturthi/2027).",
        ],
      },
      {
        h: "Why a vratham date can differ between calendars",
        list: [
          "Different calculation traditions: thirukanitha versus vakya panchangams can put a tithi's start hours apart.",
          "Different rules: some calendars use the tithi at sunrise, others the tithi at a key time of day, such as evening for Pradosham or moonrise for Sankatahara.",
          "Your city: a tithi that starts at 5:50 am in Chennai is already running at sunrise there, but it may not have started at sunrise in Singapore or London. That is why we calculate every vratham date for your own city.",
        ],
        p: [
          "If you follow a family or temple calendar, use its date for your rituals. If our date differs, we would like to hear about it: please [contact us](/en/contact).",
        ],
      },
    ],
    faq: [
      {
        q: "How many Ekadasis are there in a year?",
        a: "Usually 24, two every lunar month. In a year with an extra lunar month there are 26.",
      },
      {
        q: "When is Pradosham observed?",
        a: "On Trayodasi, the 13th tithi, during the evening twilight after sunset. The day chosen is the one when Trayodasi is running at that time.",
      },
      {
        q: "Is Kiruthigai a tithi?",
        a: "No. Kiruthigai is the day the Moon is in Karthigai natchathiram, which happens about once every 27 days.",
      },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

/** Short "TL;DR" points shown at the top of each guide. */
export const TLDR: Record<string, string[]> = {
  "rahu-kalam": [
    "**What:** Rahu Kalam, Yamagandam and Kuligai are three periods of about 1.5 hours each day, traditionally avoided for new beginnings.",
    "**How:** the daytime (sunrise to sunset) is split into 8 equal parts; each weekday has a fixed part for each period.",
    "**Monday Rahu Kalam** is about 7:30–9:00 and **Sunday** about 16:30–18:00 when the sun rises at 6:00.",
    "**Exact times change by city and season.** Check [Rahu Kalam today](/en/rahu-kalam-today/chennai) for your city.",
  ],
  "nalla-neram": [
    "**Nalla neram** means “good time”, usually the good periods of the Gowri Panchangam.",
    "**Day and night** are each split into 8 parts named Amirtham, Uthi, Laabam, Dhanam, Sugam (good) and Rogam, Soram, Visham (avoid).",
    "**The order depends on the weekday.** Full tables for every day are below.",
    "**Best choice:** a good Gowri period that does not overlap Rahu Kalam or Yamagandam. See [Nalla Neram today](/en/nalla-neram-today/chennai).",
  ],
  "panchangam": [
    "**Panchangam = five limbs:** tithi, vaaram, natchathiram, yogam and karanam.",
    "**Tithi** is the lunar day (30 a month); **natchathiram** is the Moon's star (27 in all).",
    "**The panchangam day runs from sunrise to sunrise**, and values change at the times shown.",
    "**Dhina Panchangam** is a thirukanitha panchangam, calculated for your own city.",
  ],
  "tamil-months": [
    "**Tamil months follow the Sun:** each begins when the Sun enters a new rasi (sankranti).",
    "**12 months**, from Chithirai (mid-April) to Panguni (mid-March), each 29–32 days long.",
    "**Most festivals** are fixed by Tamil month plus a tithi or natchathiram, e.g. Thai Poosam.",
    "**Exact dates for your city:** see our [festival list](/en/festivals/2027).",
  ],
  "vratham-days": [
    "**Amavasai and Pournami:** new moon and full moon, once a month each.",
    "**Ekadasi** (Vishnu) and **Pradosham** (Shiva) come twice a month; **Sashti** and **Kiruthigai** (Murugan) once a month.",
    "**Sankatahara Chaturthi** (Vinayagar) is fixed by the tithi at moonrise; **Pradosham** by the tithi at evening twilight.",
    "**Dates can differ between calendars and cities**, so we calculate each one for your city.",
  ],
};
