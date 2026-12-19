import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { ARTICLES, guidePath } from "@/lib/articles";
import { pageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const TITLE = "Panchangam Guides";
const DESC = "Simple guides to the Tamil panchangam: Rahu Kalam, Nalla Neram and Gowri Panchangam, tithi and natchathiram, Tamil months and vratham days.";

export async function generateMetadata({ params }: PageProps<"/[lang]/guide">): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return { title: `${TITLE} – Learn the Tamil Panchangam | ${SITE.name.en}`, description: DESC, alternates: { canonical: guidePath() } };
}

export default async function Guides({ params }: PageProps<"/[lang]/guide">) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return (
    <div className="max-w-2xl space-y-5">
      <JsonLd
        data={pageSchema({
          lang: "en",
          path: guidePath(),
          name: TITLE,
          description: DESC,
          crumbs: [
            { name: SITE.name.en, path: "/en" },
            { name: "Guides", path: guidePath() },
          ],
        })}
      />
      <h1 className="text-2xl font-bold sm:text-3xl">{TITLE}</h1>
      <p>New to the panchangam? These guides explain the timings and terms used on this site, in plain words.</p>
      <ul className="space-y-4">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link href={guidePath(a.slug)} className="text-lg font-semibold text-maroon underline">
              {a.title}
            </Link>
            <p className="text-sm text-stone-600 dark:text-stone-400">{a.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
