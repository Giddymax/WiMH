/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { isOptimizableImage, MediaImage } from "@/components/MediaImage";
import { SectionHeading } from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/content-store";

export const revalidate = 300;

type ProgrammePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const content = await getSiteContent();
  return content.programmes.map((programme) => ({ slug: programme.slug }));
}

export async function generateMetadata({ params }: ProgrammePageProps) {
  const content = await getSiteContent();
  const programme = content.programmes.find((item) => item.slug === params.slug);

  return {
    title: programme
      ? `${programme.title} | Who Is My Helper`
      : "Programme | Who Is My Helper",
    description: programme?.description
  };
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const content = await getSiteContent();
  const programme = content.programmes.find((item) => item.slug === params.slug);

  if (!programme) {
    notFound();
  }

  return (
    <>
      <Header brandName={content.footer.brandName} links={content.navigation} />
      <main>
        <section className="programme-hero">
          {isOptimizableImage(programme.heroImage || programme.image) ? (
            <Image
              src={programme.heroImage || programme.image}
              alt=""
              fill
              priority
              sizes="100vw"
            />
          ) : (
            <img
              src={programme.heroImage || programme.image}
              alt=""
              decoding="async"
            />
          )}
          <div className="container programme-hero-copy">
            <p className="eyebrow">{content.programmePage.eyebrow}</p>
            <h1>{programme.title}</h1>
            <p>{programme.description}</p>
            <Link className="button gold" href="/#contact">
              {content.programmePage.supportButton}
            </Link>
          </div>
        </section>

        <section className="section">
          <div className="container grid-2">
            <div>
              <SectionHeading
                eyebrow={content.programmePage.focusEyebrow}
                title={content.programmePage.focusTitle}
                copy={programme.body}
              />
              <Link className="button navy" href="/#programmes">
                {content.programmePage.backButton}
              </Link>
            </div>
            <div className="admin-panel">
              <h2>{content.programmePage.helpTitle}</h2>
              <p>{content.programmePage.helpCopy}</p>
              <Link className="button gold" href="/#contact">
                {content.programmePage.contactButton}
              </Link>
            </div>
          </div>
        </section>

        {programme.videoUrl ? (
          <section className="section">
            <div className="container">
              <SectionHeading
                eyebrow={content.programmePage.videoEyebrow}
                title={`${programme.title} ${content.programmePage.videoTitleSuffix}`}
              />
              <video
                className="video-frame"
                controls
                preload="metadata"
                poster={programme.heroImage || programme.image}
              >
                <source src={programme.videoUrl} />
              </video>
            </div>
          </section>
        ) : null}

        {programme.gallery.length > 0 ? (
          <section className="section">
            <div className="container">
              <SectionHeading
                eyebrow={content.programmePage.galleryEyebrow}
                title={content.programmePage.galleryTitle}
              />
              <div className="content-grid">
                {programme.gallery.map((image, index) => (
                  <article className="card" key={`${image}-${index}`}>
                    <MediaImage src={image} alt={`${programme.title} gallery ${index + 1}`} />
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
