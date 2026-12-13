import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { DEFAULT_CITY } from "@/engine/cities";
import { FESTIVAL_YEARS, FE_UI, festivalList, festivalPath, longDay, parseFestivalYear } from "@/lib/festival";
import { fill, isLang } from "@/lib/site";

// All Tamil festivals of a year (Chennai), linking to each festival page.
export const dynamicParams = false;
export function generateStaticParams() {
  return FESTIVAL_YEARS.map((y) => ({ year: String(y) }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/festivals/[year]">): Promise<Metadata> {
  const { lang, year } = await params;
  const y = parseFestivalYear(year);
  return isLang(lang) && y ? festivalList(lang, y, DEFAULT_CITY).metadata : {};
}

export default async function FestivalsYear({ params }: PageProps<"/[lang]/festivals/[year]">) {
  const { lang, year } = await params;
  const y = parseFestivalYear(year);
  if (!isLang(lang) || !y) notFound();
  const { rows, h1, schema } = festivalList(lang, y, DEFAULT_CITY);
  const u = (k: string) => fill(FE_UI[k][lang], { year: String(y), city: DEFAULT_CITY.name[lang], tz: DEFAULT_CITY.tz });
  return (
    <div className="space-y-5">
      <JsonLd data={schema} />
      <div>
        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{h1}</h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{u("forCity")}</p>
      </div>
      <ul className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white dark:divide-stone-700 dark:border-stone-700 dark:bg-stone-900">
        {rows.map((r) => (
          <li key={r.key + r.date}>
            <Link href={festivalPath(lang, r.key, y)} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 hover:bg-stone-50 dark:hover:bg-stone-800">
              <span className="text-[17px] font-semibold text-maroon">{r.name}</span>
              <span className="text-[15px]">
                {longDay(r.date, lang)} <span className="text-stone-500">· {r.tamil}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
