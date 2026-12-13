import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FestivalPage from "@/components/FestivalPage";
import { DEFAULT_CITY, cityBySlug } from "@/engine/cities";
import { festivalContent, parseFestivalYear } from "@/lib/festival";
import { isLang } from "@/lib/site";

// thai-poosam date for a year in any city except Chennai: made on first visit, then kept.
export const dynamicParams = true;
export const revalidate = false;
export function generateStaticParams() {
  return [];
}

async function resolve(params: PageProps<"/[lang]/thai-poosam/[year]/[city]">["params"]) {
  const { lang, year, city: slug } = await params;
  const y = parseFestivalYear(year);
  const city = cityBySlug(slug);
  return isLang(lang) && y && city && city.slug !== DEFAULT_CITY.slug ? { lang, y, city } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/thai-poosam/[year]/[city]">): Promise<Metadata> {
  const r = await resolve(params);
  return r ? festivalContent(r.lang, "thai-poosam", r.y, r.city).metadata : {};
}

export default async function Page({ params }: PageProps<"/[lang]/thai-poosam/[year]/[city]">) {
  const r = await resolve(params);
  if (!r) notFound();
  return <FestivalPage lang={r.lang} fkey="thai-poosam" year={r.y} city={r.city} />;
}
