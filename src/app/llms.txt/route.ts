import { CITIES } from "@/engine/cities";
import { FESTIVALS } from "@/engine/festivals";
import { ARTICLES, guidePath } from "@/lib/articles";
import { FESTIVAL_YEARS, festivalPath, festivalsListPath } from "@/lib/festival";
import { SITE } from "@/lib/site";
import { VRATHAM_KEYS, VRATHAM_SLUG, VRATHAM_YEARS, vrathamPath } from "@/lib/vratham";

// /llms.txt: a short plain-text map of the site for AI tools (llmstxt.org format).
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const fy = FESTIVAL_YEARS[0];
  const vy = VRATHAM_YEARS[VRATHAM_YEARS.length - 1];
  const cities = CITIES.map((c) => c.name.en).join("; ");
  const text = `# ${SITE.name.en} (${SITE.name.ta})

> Free bilingual (Tamil and English) daily Tamil panchangam for ${CITIES.length} cities worldwide. Every timing — tithi, natchathiram, yogam, karanam, nalla neram (Gowri panchangam), rahu kalam, yamagandam, kuligai, horai, sunrise and sunset — is calculated for the city's own sunrise and sunset using the Swiss Ephemeris (thirukanitha, Lahiri ayanamsa).

Pages exist in English (/en/...) and Tamil (/ta/...). Replace "chennai" in a URL with any city slug (e.g. london, singapore, new-york). Cities: ${cities}.

## Daily tools
- [Panchangam today](${u("/en/panchangam-today/chennai")}): full Tamil panchangam for today
- [Nalla Neram today](${u("/en/nalla-neram-today/chennai")}): good times and Gowri panchangam
- [Rahu Kalam today](${u("/en/rahu-kalam-today/chennai")}): rahu kalam, yamagandam, kuligai
- [Horai today](${u("/en/horai-today/chennai")}): planetary hours
- Tomorrow: use -tomorrow instead of -today, e.g. ${u("/en/nalla-neram-tomorrow/chennai")}
- Any date 1950–2100: ${u("/en/panchangam/chennai/2027-01-15")}

## Guides
${ARTICLES.map((a) => `- [${a.title}](${u(guidePath(a.slug))}): ${a.desc}`).join("\n")}

## Calendar and festivals
- [Tamil monthly calendar](${u("/en/tamil-calendar")}): month view with daily panchangam and vratham days
- [Tamil festivals ${fy}](${u(festivalsListPath("en", fy))}): all festival dates
${FESTIVALS.map((f) => `- [${f.name.en} ${fy}](${u(festivalPath("en", f.key, fy))})`).join("\n")}

## Vratham dates ${vy}
${VRATHAM_KEYS.map((k) => `- [${VRATHAM_SLUG[k].split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")} ${vy}](${u(vrathamPath("en", k, vy))})`).join("\n")}

## Optional
- [Contact](${u("/en/contact")})
- [Privacy](${u("/en/privacy")})
- [Source code (AGPL-3.0)](${SITE.repo})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
