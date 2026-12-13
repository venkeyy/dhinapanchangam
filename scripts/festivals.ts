// Lists festival dates for checking against a printed Tamil calendar:
//   npx tsx scripts/festivals.ts 2027 chennai
import { DateTime } from "luxon";
import { CITIES } from "../src/engine/cities";
import { FESTIVALS } from "../src/engine/festivals";
import { observancesFor } from "../src/engine/observances";
import { computePanchang } from "../src/engine/panchang";

const [year = "2027", slug = "chennai"] = process.argv.slice(2);
const city = CITIES.find((c) => c.slug === slug)!;
const from = DateTime.fromISO(`${Number(year) - 1}-11-01`);
const to = DateTime.fromISO(`${Number(year) + 1}-02-28`);
const days: ReturnType<typeof computePanchang>[] = [];
for (let d = from; d <= to; d = d.plus({ days: 1 })) days.push(computePanchang(d.toISODate()!, city));
const ctx = { days, obs: observancesFor(days), tz: city.tz };
const t = (s: string | null | undefined) => (s ? DateTime.fromISO(s, { zone: city.tz }).plus({ seconds: 30 }).toFormat("dd LLL hh:mm a") : "…");
const tamil = (date: string) => { const p = days.find((x) => x.date === date); return p ? `${p.tamil.month.en} ${p.tamil.day}` : ""; };

console.log(`${city.name.en}, festivals in ${year}\n`);
for (const f of FESTIVALS) {
  const occ = f.find(ctx).filter((o) => o.date.startsWith(year));
  if (!occ.length) console.log(`${f.name.en.padEnd(32)} — none in ${year}`);
  for (const o of occ) {
    console.log(`${f.name.en.padEnd(32)} ${DateTime.fromISO(o.date).toFormat("ccc dd LLL")}  ${tamil(o.date).padEnd(13)} ${o.timing ? `${o.timing.label.en}: ${t(o.timing.start)}${o.timing.end ? " → " + t(o.timing.end) : ""}` : ""}`);
    for (const d of o.days ?? []) console.log(`${"".padEnd(34)}· ${d.label.en}: ${DateTime.fromISO(d.date).toFormat("ccc dd LLL")}`);
  }
}
