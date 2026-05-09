/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { isOptimizableImage } from "@/components/MediaImage";
import { SectionHeading } from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/content-store";

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export const revalidate = 300;

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const content = await getSiteContent();
  const article = content.articles.find((item) => item.slug === params.slug);

  return {
    title: article ? `${article.title} | Who Is My Helper` : "Article | Who Is My Helper",
    description: article?.excerpt
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const content = await getSiteContent();
  const article = content.articles.find((item) => item.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Header brandName={content.footer.brandName} links={content.navigation} />
      <main>
        <section className="programme-hero">
          {isOptimizableImage(article.image) ? (
            <Image src={article.image} alt="" fill priority sizes="100vw" />
          ) : (
            <img src={article.image} alt="" decoding="async" />
          )}
          <div className="container programme-hero-copy">
            <p className="eyebrow">{article.type}</p>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <SectionHeading
              eyebrow={article.publishedAt}
              title={content.articlePage.bodyTitle}
              copy={article.body}
            />
            <Link className="button navy" href="/#articles">
              {content.articlePage.backButton}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
