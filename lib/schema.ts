import { z } from "zod";

const imageString = z.string().min(0);

const statSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  image: imageString
});

const cardSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: imageString
});

const programmeSchema = cardSchema.extend({
  slug: z.string().min(1),
  heroImage: imageString,
  body: z.string().min(1),
  videoUrl: z.string().min(0),
  gallery: z.array(imageString)
});

const socialLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(0)
});

const linkItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1)
});

const sectionCopySchema = z.object({
  eyebrow: z.string().min(0),
  title: z.string().min(0),
  copy: z.string().min(0)
});

const supportFormCopySchema = z.object({
  title: z.string().min(0),
  intro: z.string().min(0),
  button: z.string().min(0)
});

export const siteContentSchema = z.object({
  hero: z.object({
    headline: z.string().min(1).max(80),
    subheading: z.string().min(1),
    primaryCta: z.string().min(1),
    secondaryCta: z.string().min(1),
    heroImage: imageString,
    heroVideo: z.string().min(0)
  }),
  stats: z.array(statSchema).min(1),
  about: z.object({
    story: z.string().min(1),
    mission: z.string().min(1),
    vision: z.string().min(1),
    values: z.array(cardSchema)
  }),
  programmes: z.array(programmeSchema),
  impact: z.object({
    numbers: z.array(statSchema),
    quote: z.string().min(1)
  }),
  involvement: z.array(
    cardSchema.extend({
      buttonText: z.string().min(1),
      href: z.string().min(1)
    })
  ),
  videos: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(0),
      videoUrl: z.string().min(0),
      poster: imageString
    })
  ),
  articles: z.array(
    z.object({
      slug: z.string().min(1),
      title: z.string().min(1),
      excerpt: z.string().min(1),
      body: z.string().min(1),
      image: imageString,
      publishedAt: z.string().min(1),
      type: z.enum(["article", "post"])
    })
  ),
  testimonials: z.array(
    z.object({
      quote: z.string().min(1),
      name: z.string().min(1),
      role: z.string().min(1),
      image: imageString
    })
  ),
  partners: z.array(
    z.object({
      name: z.string().min(1),
      logo: imageString,
      url: z.string().min(0)
    })
  ),
  gallery: z.array(imageString),
  team: z.array(
    z.object({
      name: z.string().min(1),
      role: z.string().min(1),
      image: imageString,
      bio: z.string().min(1)
    })
  ),
  faqs: z.array(
    z.object({
      question: z.string().min(1),
      answer: z.string().min(1)
    })
  ),
  navigation: z.array(linkItemSchema),
  pageSections: z.record(sectionCopySchema),
  contact: z.object({
    address: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().email(),
    facebook: z.string().min(0),
    instagram: z.string().min(0),
    linkedin: z.string().min(0),
    youtube: z.string().min(0)
  }).catchall(z.string().min(0)),
  footer: z.object({
    brandName: z.string().min(0),
    tagline: z.string().min(0),
    quickLinks: z.array(linkItemSchema),
    socials: z.array(socialLinkSchema),
    adminLinks: z.array(linkItemSchema)
  }),
  programmePage: z.object({
    eyebrow: z.string().min(0),
    supportButton: z.string().min(0),
    focusEyebrow: z.string().min(0),
    focusTitle: z.string().min(0),
    backButton: z.string().min(0),
    helpTitle: z.string().min(0),
    helpCopy: z.string().min(0),
    contactButton: z.string().min(0),
    videoEyebrow: z.string().min(0),
    videoTitleSuffix: z.string().min(0),
    galleryEyebrow: z.string().min(0),
    galleryTitle: z.string().min(0)
  }),
  articlePage: z.object({
    bodyTitle: z.string().min(0),
    backButton: z.string().min(0)
  }),
  supportForms: z.object({
    donation: supportFormCopySchema,
    volunteer: supportFormCopySchema,
    partner: supportFormCopySchema
  }),
  formText: z.object({
    nameLabel: z.string().min(0),
    emailLabel: z.string().min(0),
    phoneLabel: z.string().min(0),
    amountLabel: z.string().min(0),
    subjectLabel: z.string().min(0),
    messageLabel: z.string().min(0),
    contactSubmit: z.string().min(0),
    sending: z.string().min(0),
    supportSending: z.string().min(0),
    supportSent: z.string().min(0),
    supportError: z.string().min(0),
    fallbackError: z.string().min(0)
  })
});
