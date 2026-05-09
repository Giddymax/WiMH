/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { isOptimizableImage, MediaImage } from "@/components/MediaImage";
import { SectionHeading } from "@/components/SectionHeading";
import { SupportForms } from "@/components/SupportForms";
import { getSiteContent } from "@/lib/content-store";
import type { Article, CardItem, Involvement, Programme, SectionCopy, Stat, VideoItem } from "@/lib/types";

export const revalidate = 300;

const socialContactKeys = new Set(["facebook", "instagram", "linkedin", "youtube"]);

const contactLabel = (key: string) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

function StatCard({ stat }: { stat: Stat }) {
  return (
    <article className="stat-card">
      <MediaImage src={stat.image} alt="" />
      <span>
        <strong>{stat.value}</strong>
        {stat.label}
      </span>
    </article>
  );
}

function Card({ item }: { item: CardItem }) {
  return (
    <article className="card">
      <MediaImage src={item.image} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

function ProgrammeCard({ item }: { item: Programme }) {
  return (
    <Link className="card card-link" href={`/programmes/${item.slug}`}>
      <MediaImage src={item.image} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </Link>
  );
}

function InvolvementCard({ item }: { item: Involvement }) {
  return (
    <article className="card">
      <MediaImage src={item.image} alt={item.title} />
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <Link className="button navy" href={item.href}>
        {item.buttonText}
      </Link>
    </article>
  );
}

function VideoCard({ item }: { item: VideoItem }) {
  return (
    <article className="card">
      {item.videoUrl ? (
        <video className="video-frame" controls poster={item.poster || undefined}>
          <source src={item.videoUrl} />
        </video>
      ) : (
        <MediaImage src={item.poster} alt={item.title} />
      )}
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

function ArticleCard({ article }: { article: Article }) {
  return (
    <Link className="card card-link" href={`/articles/${article.slug}`}>
      <MediaImage src={article.image} alt={article.title} />
      <p className="meta">
        {article.type === "post" ? "Post" : "Article"} · {article.publishedAt}
      </p>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
    </Link>
  );
}

export default async function HomePage() {
  const content = await getSiteContent();
  const section = (key: string): SectionCopy => content.pageSections[key] || { eyebrow: "", title: "", copy: "" };
  const contactEntries = Object.entries(content.contact).filter(
    ([key, value]) => value && !socialContactKeys.has(key)
  );

  return (
    <>
      <Header brandName={content.footer.brandName} links={content.navigation} />
      <main>
        <section className="hero" id="home">
          {content.hero.heroVideo ? (
            <video className="hero-media" autoPlay muted loop playsInline preload="metadata">
              <source src={content.hero.heroVideo} />
            </video>
          ) : isOptimizableImage(content.hero.heroImage) ? (
            <Image
              className="hero-media"
              src={content.hero.heroImage}
              alt=""
              fill
              priority
              sizes="100vw"
            />
          ) : (
            <img
              className="hero-media"
              src={content.hero.heroImage}
              alt=""
              decoding="async"
            />
          )}
          <div className="container hero-inner">
            <div>
              <h1>{content.hero.headline}</h1>
              <p>{content.hero.subheading}</p>
              <div className="hero-actions">
                <Link className="button gold" href="#contact">
                  {content.hero.primaryCta}
                </Link>
                <Link className="button outline" href="#about">
                  {content.hero.secondaryCta}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container grid-2">
            <div>
              <SectionHeading
                eyebrow={section("about").eyebrow}
                title={section("about").title}
                copy={section("about").copy || content.about.story}
              />
              <div className="mission-box">
                <h3>Mission</h3>
                <p>{content.about.mission}</p>
              </div>
              <div className="mission-box">
                <h3>Vision</h3>
                <p>{content.about.vision}</p>
              </div>
            </div>
            <div className="editor-list">
              {content.about.values.map((value) => (
                <Card key={value.title} item={value} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="programmes">
          <div className="container">
            <SectionHeading
              eyebrow={section("programmes").eyebrow}
              title={section("programmes").title}
              copy={section("programmes").copy}
            />
            <div className="card-grid">
              {content.programmes.map((programme) => (
                <ProgrammeCard key={programme.slug} item={programme} />
              ))}
            </div>
          </div>
        </section>

        <section className="section impact" id="impact">
          <div className="container">
            <SectionHeading
              eyebrow={section("impact").eyebrow}
              title={section("impact").title}
              copy={section("impact").copy}
            />
            <div className="impact-grid">
              {content.impact.numbers.map((stat) => (
                <article className="impact-card" key={stat.label}>
                  <MediaImage src={stat.image} alt="" />
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
            <p className="quote">{content.impact.quote}</p>
          </div>
        </section>

        <section className="section" id="involved">
          <div className="container">
            <SectionHeading
              eyebrow={section("involved").eyebrow}
              title={section("involved").title}
              copy={section("involved").copy}
            />
            <div className="card-grid">
              {content.involvement.map((item) => (
                <InvolvementCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="support">
          <div className="container">
            <SectionHeading
              eyebrow={section("support").eyebrow}
              title={section("support").title}
              copy={section("support").copy}
            />
            <SupportForms forms={content.supportForms} text={content.formText} />
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="container">
            <SectionHeading
              eyebrow={section("testimonials").eyebrow}
              title={section("testimonials").title}
              copy={section("testimonials").copy}
            />
            <div className="card-grid">
              {content.testimonials.map((item) => (
                <article className="card" key={item.name}>
                  <MediaImage src={item.image} alt={item.name} />
                  <p className="quote-card">“{item.quote}”</p>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="media">
          <div className="container">
            <SectionHeading
              eyebrow={section("media").eyebrow}
              title={section("media").title}
              copy={section("media").copy}
            />
            <div className="video-grid">
              {content.videos.map((video) => (
                <VideoCard key={video.title} item={video} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="articles">
          <div className="container">
            <SectionHeading
              eyebrow={section("articles").eyebrow}
              title={section("articles").title}
              copy={section("articles").copy}
            />
            <div className="content-grid">
              {content.articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="gallery">
          <div className="container">
            <SectionHeading eyebrow={section("gallery").eyebrow} title={section("gallery").title} copy={section("gallery").copy} />
            <div className="content-grid">
              {content.gallery.map((image, index) => (
                <article className="card" key={`${image}-${index}`}>
                  <MediaImage src={image} alt={`Who Is My Helper gallery ${index + 1}`} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="team">
          <div className="container">
            <SectionHeading eyebrow={section("team").eyebrow} title={section("team").title} copy={section("team").copy} />
            <div className="card-grid">
              {content.team.map((member) => (
                <article className="card" key={member.name}>
                  <MediaImage src={member.image} alt={member.name} />
                  <h3>{member.name}</h3>
                  <p className="meta">{member.role}</p>
                  <p>{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="partners">
          <div className="container">
            <SectionHeading eyebrow={section("partners").eyebrow} title={section("partners").title} copy={section("partners").copy} />
            <div className="card-grid">
              {content.partners.map((partner) => (
                <Link className="card card-link" href={partner.url} key={partner.name}>
                  <MediaImage src={partner.logo} alt={partner.name} />
                  <h3>{partner.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="container">
            <SectionHeading eyebrow={section("faq").eyebrow} title={section("faq").title} copy={section("faq").copy} />
            <div className="editor-list">
              {content.faqs.map((faq) => (
                <article className="mission-box" key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container contact-grid">
            <div>
              <SectionHeading
                eyebrow={section("contact").eyebrow}
                title={section("contact").title}
                copy={section("contact").copy}
              />
              <div className="contact-list">
                {contactEntries.map(([key, value]) => (
                  <span key={key}>
                    {contactLabel(key)}: {value}
                  </span>
                ))}
              </div>
            </div>
            <ContactForm text={content.formText} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Image
              className="footer-logo"
              src="/logo.png"
              alt="Who Is My Helper logo"
              width={132}
              height={132}
            />
            <strong>{content.footer.brandName}</strong>
            <p>{content.footer.tagline}</p>
          </div>
          <div>
            <strong>Quick links</strong>
            {content.footer.quickLinks.map((link) => (
              <Link href={link.href} key={`${link.label}-${link.href}`}>
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <strong>Socials</strong>
            {content.footer.socials.map((social) => (
              <Link href={social.href || "#"} key={social.label}>
                {social.label}
              </Link>
            ))}
          </div>
          <div>
            <strong>Admin</strong>
            {content.footer.adminLinks.map((link) => (
              <Link href={link.href} key={`${link.label}-${link.href}`}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
