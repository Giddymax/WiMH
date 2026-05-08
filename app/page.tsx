/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { isOptimizableImage, MediaImage } from "@/components/MediaImage";
import { SectionHeading } from "@/components/SectionHeading";
import { SupportForms } from "@/components/SupportForms";
import { getSiteContent } from "@/lib/content-store";
import type { Article, CardItem, Involvement, Programme, Stat, VideoItem } from "@/lib/types";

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
  const contactEntries = Object.entries(content.contact).filter(
    ([key, value]) => value && !socialContactKeys.has(key)
  );

  return (
    <>
      <Header />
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
                eyebrow="About"
                title="Ghana-rooted help, delivered with dignity."
                copy={content.about.story}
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
              eyebrow="Programmes"
              title="Focused programmes for practical change."
              copy="Each programme is designed to respond to real community needs while preserving dignity and hope."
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
              eyebrow="Impact"
              title="Measured in lives strengthened."
              copy="The numbers tell one part of a deeper human story."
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
              eyebrow="Get involved"
              title="There is a place for every helping hand."
              copy="Support through giving, volunteering, partnership, or sharing what you have."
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
              eyebrow="Support"
              title="Donate, volunteer, or partner with the team."
              copy="Every form goes straight to the admin dashboard so the team can follow up."
            />
            <SupportForms />
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="container">
            <SectionHeading
              eyebrow="Voices"
              title="What people say about the work."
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
              eyebrow="Media"
              title="Stories in motion."
              copy="Videos, updates, and moments from the communities we serve."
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
              eyebrow="Articles and posts"
              title="Latest stories and updates."
              copy="Field notes, announcements, and reflections from Who Is My Helper."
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
            <SectionHeading eyebrow="Gallery" title="Moments from the field." />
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
            <SectionHeading eyebrow="Team" title="People coordinating the work." />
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
            <SectionHeading eyebrow="Partners" title="Built with community." />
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
            <SectionHeading eyebrow="FAQ" title="Common questions." />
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
                eyebrow="Contact"
                title="Reach out to Who Is My Helper."
                copy="We would love to hear from donors, volunteers, partners, and community leaders."
              />
              <div className="contact-list">
                {contactEntries.map(([key, value]) => (
                  <span key={key}>
                    {contactLabel(key)}: {value}
                  </span>
                ))}
              </div>
            </div>
            <ContactForm />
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
            <strong>Who Is My Helper</strong>
            <p>Supporting Lives, Empowering Futures</p>
          </div>
          <div>
            <strong>Quick links</strong>
            <Link href="#about">About</Link>
            <Link href="#programmes">Programmes</Link>
            <Link href="#contact">Contact</Link>
          </div>
          <div>
            <strong>Socials</strong>
            <Link href={content.contact.facebook}>Facebook</Link>
            <Link href={content.contact.instagram}>Instagram</Link>
            <Link href={content.contact.linkedin}>LinkedIn</Link>
            <Link href={content.contact.youtube}>YouTube</Link>
          </div>
          <div>
            <strong>Admin</strong>
            <Link href="/login">Admin login</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
