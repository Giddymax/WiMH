export type Stat = {
  label: string;
  value: string;
  image: string;
};

export type CardItem = {
  title: string;
  description: string;
  image: string;
};

export type Programme = CardItem & {
  slug: string;
  heroImage: string;
  body: string;
  videoUrl: string;
  gallery: string[];
};

export type Involvement = CardItem & {
  buttonText: string;
  href: string;
};

export type VideoItem = {
  title: string;
  description: string;
  videoUrl: string;
  poster: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  publishedAt: string;
  type: "article" | "post";
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

export type Partner = {
  name: string;
  logo: string;
  url: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Submission = {
  id: string;
  type: "donation" | "volunteer" | "partner" | "contact";
  name: string;
  email: string;
  phone: string;
  message: string;
  amount?: string;
  createdAt: string;
};

export type SiteContent = {
  hero: {
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroVideo: string;
  };
  stats: Stat[];
  about: {
    story: string;
    mission: string;
    vision: string;
    values: CardItem[];
  };
  programmes: Programme[];
  impact: {
    numbers: Stat[];
    quote: string;
  };
  involvement: Involvement[];
  videos: VideoItem[];
  articles: Article[];
  testimonials: Testimonial[];
  partners: Partner[];
  gallery: string[];
  team: TeamMember[];
  faqs: Faq[];
  contact: Record<string, string> & {
    address: string;
    phone: string;
    email: string;
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
};

export type AdminSession = {
  ok: true;
  expiresAt: number;
};
