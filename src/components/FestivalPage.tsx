import Link from "next/link";
import CityPicker from "@/components/CityPicker";
import JsonLd from "@/components/JsonLd";
import type { City } from "@/engine/cities";
import { FESTIVALS, type FestivalKey, type Occurrence } from "@/engine/festivals";
import { inCalendar, monthName, monthPath } from "@/lib/calendar";
import { FE_UI, festivalContent, festivalPath, festivalsListPath, longDay, tamilDateOf, timingRange } from "@/lib/festival";
import { cityOptions } from "@/lib/page-data";
import { CAL_TEXT, T, fill, type Lang } from "@/lib/site";

const chip = "rounded-full border border-stone-300 px-3 py-1 hover:bg-stone-100 dark:border-stone-600 dark:hover:bg-stone-800";

export default function FestivalPage({ lang, fkey, year, city }: { lang: Lang; fkey: FestivalKey; year: number; city: City }) {
  const { inYear, next, byDate, vars, h1, about, faq, schema } = festivalContent(lang, fkey, year, city);
  const u = (k: string, v: Record<string, string> = vars) => fill(FE_UI[k][lang], v);
  const dayHref = (date: string) => `/${lang}/panchangam/${city.slug}/${date}`;
  const ymOf = (date: string) => ({ year: Number(date.slice(0, 4)), month: Number(date.slice(5, 7)) });

  const card = (o: Occurrence, label?: string) => (
    <div key={o.date} className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950/30">
      {label && <div className="text-sm font-medium text-amber-900 dark:text-amber-200">{label}</div>}
      <Link href={dayHref(o.date)} className="block text-2xl font-bold hover:text-maroon">
        {longDay(o.date, lang)}
      </Link>
      <div className="font-medium text-maroon">{tamilDateOf(byDate, o.date, lang)}</div>
      {o.timing && (
        <div className="mt-1 text-[15px]">
          {o.timing.label[lang]}: <strong>{timingRange(o, city, lang)}</strong>
        </div>
      )}
      {o.days && (
        <div className="mt-3">
          <div className="mb-1 text-sm font-medium">{u("days")}</div>
          <ul className="space-y-1 text-[15px]">
            {o.days.map((d) => (
              <li key={d.label.en} className="flex flex-wrap justify-between gap-x-3">
                <span>{d.label[lang]}</span>
                <Link href={dayHref(d.date)} className="font-semibold underline decoration-stone-300 hover:text-maroon">
                  {longDay(d.date, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link href={dayHref(o.date)} className="underline decoration-stone-300 hover:text-maroon">
          {u("dailySheet")}
        </Link>
        {inCalendar(ymOf(o.date)) && (
          <Link href={monthPath(lang, ymOf(o.date), city.slug)} className="underline decoration-stone-300 hover:text-maroon">
            📅 {fill(CAL_TEXT.monthCalendar[lang], { month: monthName(ymOf(o.date).month, lang), year: String(ymOf(o.date).year) })}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <JsonLd data={schema} />
      <CityPicker options={cityOptions(lang)} current={city.slug} basePath={festivalPath(lang, fkey, year)} defaultSlug="chennai" label={T.city[lang]} />

      <div>
        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{h1}</h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{u("forCity")}</p>
      </div>

      {inYear.length ? (
        inYear.map((o) => card(o))
      ) : (
        <>
          <p>{u("none")}</p>
          {next && card(next, u("nextOn"))}
        </>
      )}

      <section>
        <h2 className="mb-1 text-lg font-semibold text-maroon">{u("about")}</h2>
        <p className="text-[15px] leading-relaxed">{about}</p>
      </section>

      <nav className="space-y-2 text-sm">
        <h2 className="font-semibold">{u("otherFestivals")}</h2>
        <div className="flex flex-wrap gap-2">
          {FESTIVALS.filter((f) => f.key !== fkey).map((f) => (
            <Link key={f.key} href={festivalPath(lang, f.key, year, city.slug)} className={chip}>
              {f.name[lang]}
            </Link>
          ))}
        </div>
        <Link href={festivalsListPath(lang, year)} className="inline-block pt-1 font-medium underline decoration-stone-300 hover:text-maroon">
          {u("allFestivals")} →
        </Link>
      </nav>

      <section>
        <h2 className="mb-2 text-lg font-semibold">{u("faq")}</h2>
        <div className="space-y-3">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-medium">{q}</h3>
              <p className="text-stone-700 dark:text-stone-300">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm text-stone-500">{fill(T.method[lang], { city: city.name[lang], tz: city.tz })}</p>
    </div>
  );
}
