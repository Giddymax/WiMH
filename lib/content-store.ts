import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { defaultContent } from "@/lib/defaults";
import { siteContentSchema } from "@/lib/schema";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { SiteContent } from "@/lib/types";

const singletonKey = "main";
let memoryContent: SiteContent | null = null;
const localContentPath = path.join(process.cwd(), ".data", "site-content.json");
const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function normalizeContent(rawContent: unknown): SiteContent {
  const incoming = rawContent && typeof rawContent === "object" ? rawContent as Partial<SiteContent> : {};
  const incomingContact = { ...defaultContent.contact, ...incoming.contact };
  const incomingFooter = incoming.footer || {
    brandName: defaultContent.footer.brandName,
    tagline: defaultContent.footer.tagline,
    quickLinks: defaultContent.footer.quickLinks,
    socials: [
      { label: "Facebook", href: incomingContact.facebook },
      { label: "Instagram", href: incomingContact.instagram },
      { label: "LinkedIn", href: incomingContact.linkedin },
      { label: "YouTube", href: incomingContact.youtube }
    ],
    adminLinks: defaultContent.footer.adminLinks
  };
  const content: SiteContent = {
    ...defaultContent,
    ...incoming,
    hero: { ...defaultContent.hero, ...incoming.hero },
    about: { ...defaultContent.about, ...incoming.about },
    impact: { ...defaultContent.impact, ...incoming.impact },
    contact: incomingContact,
    footer: { ...defaultContent.footer, ...incomingFooter },
    programmePage: { ...defaultContent.programmePage, ...incoming.programmePage },
    articlePage: { ...defaultContent.articlePage, ...incoming.articlePage },
    supportForms: { ...defaultContent.supportForms, ...incoming.supportForms },
    formText: { ...defaultContent.formText, ...incoming.formText },
    navigation: incoming.navigation || defaultContent.navigation,
    pageSections: { ...defaultContent.pageSections, ...incoming.pageSections },
    stats: incoming.stats || defaultContent.stats,
    programmes: incoming.programmes || defaultContent.programmes,
    involvement: incoming.involvement || defaultContent.involvement,
    videos: incoming.videos || defaultContent.videos,
    articles: incoming.articles || defaultContent.articles,
    testimonials: incoming.testimonials || defaultContent.testimonials,
    partners: incoming.partners || defaultContent.partners,
    gallery: incoming.gallery || defaultContent.gallery,
    team: incoming.team || defaultContent.team,
    faqs: incoming.faqs || defaultContent.faqs
  };

  return {
    ...content,
    programmes: content.programmes.map((programme) => ({
      ...programme,
      slug: programme.slug || slugify(programme.title),
      heroImage: programme.heroImage || programme.image,
      body: programme.body || programme.description,
      videoUrl: programme.videoUrl || "",
      gallery: programme.gallery || []
    }))
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    if (memoryContent) {
      return memoryContent;
    }

    try {
      const file = await readFile(localContentPath, "utf8");
      const parsed = siteContentSchema.safeParse(normalizeContent(JSON.parse(file)));
      memoryContent = parsed.success ? parsed.data : defaultContent;
      return memoryContent;
    } catch {
      return defaultContent;
    }
  }

  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", singletonKey)
    .maybeSingle();

  if (error || !data?.content) {
    return defaultContent;
  }

  const parsed = siteContentSchema.safeParse(normalizeContent(data.content));
  return parsed.success ? parsed.data : defaultContent;
}

export async function saveSiteContent(content: SiteContent) {
  const parsed = siteContentSchema.parse(normalizeContent(content));
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    memoryContent = parsed;
    await mkdir(path.dirname(localContentPath), { recursive: true });
    await writeFile(localContentPath, JSON.stringify(parsed, null, 2), "utf8");
    return { mode: "local-file" as const, content: parsed };
  }

  const { error } = await supabase.from("site_content").upsert({
    id: singletonKey,
    content: parsed,
    updated_at: new Date().toISOString()
  });

  if (error) {
    throw new Error(error.message);
  }

  return { mode: "supabase" as const, content: parsed };
}
