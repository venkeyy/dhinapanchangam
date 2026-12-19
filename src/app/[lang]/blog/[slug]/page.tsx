import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { ARTICLES, getArticle, guidePath } from "@/lib/articles";

// Guides are English only for now: /ta/blog/... returns 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ lang: "en", slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = lang === "en" ? getArticle(slug) : undefined;
  if (!a) return {};
  return {
    title: `${a.metaTitle} | Dhina Panchangam`,
    description: a.desc,
    alternates: { canonical: guidePath(a.slug) },
    openGraph: { type: "article", title: a.title, description: a.desc, url: guidePath(a.slug) },
  };
}

export default async function Guide({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const a = lang === "en" ? getArticle(slug) : undefined;
  if (!a) notFound();
  return <ArticlePage a={a} />;
}
