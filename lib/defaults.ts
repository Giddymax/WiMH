import type { SiteContent } from "@/lib/types";

export const placeholder = (label: string) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#D5E8F0"/><stop offset=".56" stop-color="#fff"/><stop offset="1" stop-color="#C8922A"/></linearGradient></defs><rect width="1200" height="760" fill="url(#g)"/><circle cx="180" cy="160" r="110" fill="#1B3A6B" opacity=".12"/><circle cx="980" cy="590" r="170" fill="#1B3A6B" opacity=".1"/><path d="M0 650c160-110 320-130 500-75 170 52 295 20 420-75 105-80 190-102 280-72v332H0z" fill="#1B3A6B" opacity=".18"/>${label ? `<text x="600" y="390" text-anchor="middle" font-family="Arial,sans-serif" font-size="74" font-weight="800" fill="#1B3A6B">${label}</text>` : ""}</svg>`
  )}`;

export const defaultContent: SiteContent = {
  hero: {
    headline: "Supporting Lives, Empowering Futures",
    subheading:
      "Who Is My Helper is a Ghana-rooted NGO using practical care, community partnerships, and dignified giving to support vulnerable children, families, and young people.",
    primaryCta: "Donate Now",
    secondaryCta: "Explore Our Work",
    heroImage: placeholder(""),
    heroVideo: ""
  },
  stats: [
    { label: "Lives Reached", value: "1,200+", image: placeholder("Lives") },
    { label: "Children Supported", value: "350+", image: placeholder("Children") },
    { label: "Community Drives", value: "45+", image: placeholder("Outreach") },
    { label: "Active Programmes", value: "12", image: placeholder("Programmes") }
  ],
  about: {
    story:
      "Who Is My Helper works at the meeting point of compassion and action. We mobilise local volunteers, donors, and partners to provide education support, family relief, outreach, mentorship, and empowerment opportunities across Ghanaian communities.",
    mission:
      "To support vulnerable lives through education, care, empowerment, relief, and community-led action.",
    vision:
      "A Ghana where every person can find timely help, renewed hope, and a pathway to thrive.",
    values: [
      {
        title: "Compassion",
        description: "We meet people with dignity, kindness, and practical care.",
        image: placeholder("Care")
      },
      {
        title: "Partnership",
        description: "We work with families, local leaders, donors, and institutions.",
        image: placeholder("Partners")
      },
      {
        title: "Integrity",
        description: "We steward resources with transparency and accountability.",
        image: placeholder("Trust")
      }
    ]
  },
  programmes: [
    {
      title: "Education Support",
      description: "Supplies, mentoring, school fees support, and learning resources.",
      image: placeholder("Education"),
      slug: "education-support",
      heroImage: placeholder("Education"),
      body: "We support learners with school supplies, mentoring, learning materials, and family engagement so children can remain in school with confidence.",
      videoUrl: "",
      gallery: [placeholder("Learning")]
    },
    {
      title: "Health Outreach",
      description: "Wellness education, referrals, screenings, and community care drives.",
      image: placeholder("Health"),
      slug: "health-outreach",
      heroImage: placeholder("Health"),
      body: "Our health outreach activities connect communities with practical education, wellness conversations, basic screenings, and referrals when deeper care is needed.",
      videoUrl: "",
      gallery: [placeholder("Wellness")]
    },
    {
      title: "Family Relief",
      description: "Food, clothing, emergency support, and dignity packs for households.",
      image: placeholder("Relief"),
      slug: "family-relief",
      heroImage: placeholder("Relief"),
      body: "Family relief responds to urgent household needs with food, clothing, emergency support, and dignity packs delivered with respect.",
      videoUrl: "",
      gallery: [placeholder("Relief")]
    },
    {
      title: "Skills Empowerment",
      description: "Training, coaching, and livelihood pathways for youth and caregivers.",
      image: placeholder("Skills"),
      slug: "skills-empowerment",
      heroImage: placeholder("Skills"),
      body: "Skills empowerment helps young people and caregivers build confidence, practical ability, and income pathways through training and mentorship.",
      videoUrl: "",
      gallery: [placeholder("Training")]
    },
    {
      title: "Community Projects",
      description: "Local initiatives that improve wellbeing, safety, hygiene, and opportunity.",
      image: placeholder("Community"),
      slug: "community-projects",
      heroImage: placeholder("Community"),
      body: "Community projects are developed with local leaders to improve daily wellbeing, hygiene, safety, and access to opportunity.",
      videoUrl: "",
      gallery: [placeholder("Community")]
    },
    {
      title: "Child Protection",
      description: "Advocacy and family support that helps children grow in safe environments.",
      image: placeholder("Protection"),
      slug: "child-protection",
      heroImage: placeholder("Protection"),
      body: "Child protection focuses on safe environments, family support, advocacy, and early response when children need help.",
      videoUrl: "",
      gallery: [placeholder("Protection")]
    }
  ],
  impact: {
    numbers: [
      { label: "People served", value: "1,200+", image: placeholder("People") },
      { label: "Learners helped", value: "350+", image: placeholder("Learners") },
      { label: "Volunteers mobilised", value: "80+", image: placeholder("Volunteers") },
      { label: "Communities reached", value: "18", image: placeholder("Ghana") }
    ],
    quote: "Every act of help becomes a seed of courage in someone else's future."
  },
  involvement: [
    {
      title: "Donate",
      description: "Fund education, relief, and outreach work across Ghanaian communities.",
      image: placeholder("Donate"),
      buttonText: "Donate Now",
      href: "#contact"
    },
    {
      title: "Volunteer",
      description: "Share your time, skills, and compassion with people who need support.",
      image: placeholder("Volunteer"),
      buttonText: "Join Us",
      href: "#contact"
    },
    {
      title: "Partner",
      description: "Collaborate through grants, supplies, sponsorships, and expertise.",
      image: placeholder("Partner"),
      buttonText: "Partner Today",
      href: "#contact"
    }
  ],
  videos: [
    {
      title: "Welcome Message",
      description: "A short introduction to the heart behind Who Is My Helper.",
      videoUrl: "",
      poster: placeholder("Video")
    }
  ],
  articles: [
    {
      slug: "community-outreach-update",
      title: "Community Outreach Update",
      excerpt: "A field note from our latest community support activities.",
      body:
        "Our latest outreach brought together volunteers, community leaders, and families for a day of practical support and encouragement. This space is ready for full stories from the team.",
      image: placeholder("Article"),
      publishedAt: "2026-04-29",
      type: "article"
    },
    {
      slug: "volunteer-call",
      title: "Volunteer Call",
      excerpt: "We are welcoming volunteers for outreach, education support, and care drives.",
      body:
        "If you want to serve with compassion and consistency, Who Is My Helper has a place for you.",
      image: placeholder("Post"),
      publishedAt: "2026-04-29",
      type: "post"
    }
  ],
  testimonials: [
    {
      quote: "The support came with dignity. It reminded our family that we were not alone.",
      name: "Community Parent",
      role: "Family relief beneficiary",
      image: placeholder("Voice")
    },
    {
      quote: "Volunteering with Who Is My Helper feels practical, organised, and deeply human.",
      name: "Volunteer Team Member",
      role: "Outreach volunteer",
      image: placeholder("Volunteer")
    }
  ],
  partners: [
    { name: "Community Leaders", logo: placeholder("Partner"), url: "#" },
    { name: "Local Volunteers", logo: placeholder("Partner"), url: "#" },
    { name: "Donor Network", logo: placeholder("Partner"), url: "#" }
  ],
  gallery: [placeholder("Gallery"), placeholder("Outreach"), placeholder("Care")],
  team: [
    {
      name: "Administrator",
      role: "Programme Coordinator",
      image: placeholder("Team"),
      bio: "Coordinates outreach, partnerships, and community support activities."
    }
  ],
  faqs: [
    {
      question: "How can I donate?",
      answer: "Use the donation form or contact the team directly for current giving channels."
    },
    {
      question: "Can I volunteer in Ghana?",
      answer: "Yes. Share your details through the volunteer form and the team will follow up."
    },
    {
      question: "Can organisations partner with the NGO?",
      answer: "Yes. We welcome grants, supplies, training support, and programme partnerships."
    }
  ],
  contact: {
    address: "Accra, Ghana",
    phone: "+233 XX XXX XXXX",
    email: "info@whoismyhelper.org",
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    youtube: "#"
  }
};
