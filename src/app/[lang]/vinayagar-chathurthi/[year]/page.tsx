import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FestivalPage from "@/components/FestivalPage";
import { DEFAULT_CITY } from "@/engine/cities";
import { FESTIVAL_YEARS, festivalContent, parseFestivalYear } from "@/lib/festival";
import { isLang } from "@/lib/site";

// vinayagar-chathurthi date for a year, Chennai (pre-built). Shared layout: components/FestivalPage.tsx
export const dynamicParams = false;
export function generateStaticParams() {
  return FESTIVAL_YEARS.map((y) => ({ year: String(y) }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/vinayagar-chathurthi/[year]">): Promise<Metadata> {
  const { lang, year } = await params;
  const y = parseFestivalYear(year);
  return isLang(lang) && y ? festivalContent(lang, "vinayagar-chathurthi", y, DEFAULT_CITY).metadata : {};
}

export default async function Page({ params }: PageProps<"/[lang]/vinayagar-chathurthi/[year]">) {
  const { lang, year } = await params;
  const y = parseFestivalYear(year);
  if (!isLang(lang) || !y) notFound();
  return <FestivalPage lang={lang} fkey="vinayagar-chathurthi" year={y} city={DEFAULT_CITY} />;
}
