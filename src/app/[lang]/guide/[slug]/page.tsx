import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { ARTICLES, getArticle, guidePath } from "@/lib/articles";

// Guides are English only for now: /ta/guide/... returns 404.
export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return params.lang === "en" ? ARTICLES.map((a) => ({ slug: a.slug })) : [];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/guide/[slug]">): Promise<Metadata> {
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

export default async function Guide({ params }: PageProps<"/[lang]/guide/[slug]">) {
  const { lang, slug } = await params;
  const a = lang === "en" ? getArticle(slug) : undefined;
  if (!a) notFound();
  return <ArticlePage a={a} />;
}
