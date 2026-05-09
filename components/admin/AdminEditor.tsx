"use client";

/* eslint-disable @next/next/no-img-element */

import { useState, type ChangeEvent, type ReactNode } from "react";
import type { Article, CardItem, Faq, Involvement, LinkItem, Partner, Programme, SiteContent, SocialLink, Stat, Submission, TeamMember, Testimonial, VideoItem } from "@/lib/types";

type Props = {
  activeSection: AdminSection;
  initialContent: SiteContent;
  initialSubmissions: Submission[];
};

export type AdminSection =
  | "overview"
  | "navigation"
  | "pageText"
  | "hero"
  | "stats"
  | "about"
  | "programmes"
  | "impact"
  | "involvement"
  | "videos"
  | "articles"
  | "testimonials"
  | "partners"
  | "gallery"
  | "team"
  | "faqs"
  | "submissions"
  | "contact"
  | "footer";

type ListName =
  | "navigation"
  | "stats"
  | "programmes"
  | "values"
  | "impact"
  | "involvement"
  | "videos"
  | "articles"
  | "testimonials"
  | "partners"
  | "gallery"
  | "team"
  | "faqs"
  | "footerQuickLinks"
  | "footerSocials"
  | "footerAdminLinks";

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function readFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Upload failed"));
    reader.readAsDataURL(file);
  });
}

async function uploadToServer(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch("/api/upload", { method: "POST", body: formData });

  if (response.ok) {
    const payload = (await response.json()) as { url: string };
    return payload.url;
  }

  return readFile(file);
}

type ProgrammeMediaField = "image" | "heroImage" | "videoUrl" | `gallery.${number}`;
const fixedContactFields = ["address", "phone", "email", "facebook", "instagram", "linkedin", "youtube"];

const formatContactLabel = (key: string) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

export function AdminEditor({ activeSection, initialContent, initialSubmissions }: Props) {
  const [content, setContent] = useState(initialContent);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [submissions] = useState(initialSubmissions);

  async function uploadImage(path: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const value = await uploadToServer(file);
    updateByPath(path, value);
    setStatus(`${file.name} uploaded. Save changes to publish it.`);
  }

  async function uploadProgrammeMedia(
    index: number,
    field: ProgrammeMediaField,
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    if (!file) return;
    const value = await uploadToServer(file);
    setContent((current) => {
      const next = structuredClone(current);
      const programme = next.programmes[index];
      if (field === "image" || field === "heroImage" || field === "videoUrl") {
        programme[field] = value;
      } else {
        const galleryIndex = Number(field.split(".")[1]);
        programme.gallery[galleryIndex] = value;
      }
      return next;
    });
    setStatus(`${file.name} uploaded. Save changes to publish it.`);
  }

  function updateByPath(path: string, value: string) {
    setContent((current) => {
      const next = structuredClone(current);
      const parts = path.split(".");
      let target: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (const part of parts.slice(0, -1)) {
        target = target[part] as Record<string, unknown>;
      }
      target[parts[parts.length - 1]] = value;
      return next;
    });
  }

  function updateList<T extends Stat | CardItem | Programme | Involvement | VideoItem | Article | Testimonial | Partner | TeamMember | Faq | SocialLink | LinkItem | string>(
    listName: ListName,
    index: number,
    value: T
  ) {
    setContent((current) => {
      const next = structuredClone(current);
      const list = getList(next, listName) as T[];
      list[index] = value;
      return next;
    });
  }

  function addItem(listName: ListName) {
    setContent((current) => {
      const next = structuredClone(current);
      switch (listName) {
        case "navigation":
          next.navigation.push({ label: "New link", href: "#" });
          break;
        case "stats":
          next.stats.push({ label: "New stat", value: "0", image: "" });
          break;
        case "impact":
          next.impact.numbers.push({ label: "New stat", value: "0", image: "" });
          break;
        case "programmes":
          next.programmes.push({
            title: "New programme",
            description: "Description",
            image: "",
            slug: `new-programme-${Date.now()}`,
            heroImage: "",
            body: "Full programme page content",
            videoUrl: "",
            gallery: []
          });
          break;
        case "values":
          next.about.values.push({ title: "New item", description: "Description", image: "" });
          break;
        case "involvement":
          next.involvement.push({
            title: "New card",
            description: "Description",
            image: "",
            buttonText: "Learn More",
            href: "#contact"
          });
          break;
        case "videos":
          next.videos.push({ title: "New video", description: "", videoUrl: "", poster: "" });
          break;
        case "articles":
          next.articles.push({
            slug: `new-story-${Date.now()}`,
            title: "New story",
            excerpt: "Summary",
            body: "Story body",
            image: "",
            publishedAt: new Date().toISOString().slice(0, 10),
            type: "article"
          });
          break;
        case "testimonials":
          next.testimonials.push({ quote: "New quote", name: "Name", role: "Role", image: "" });
          break;
        case "partners":
          next.partners.push({ name: "New partner", logo: "", url: "#" });
          break;
        case "gallery":
          next.gallery.push("");
          break;
        case "team":
          next.team.push({ name: "Team member", role: "Role", image: "", bio: "Bio" });
          break;
        case "faqs":
          next.faqs.push({ question: "Question", answer: "Answer" });
          break;
        case "footerSocials":
          next.footer.socials.push({ label: "New social", href: "#" });
          break;
        case "footerQuickLinks":
          next.footer.quickLinks.push({ label: "New link", href: "#" });
          break;
        case "footerAdminLinks":
          next.footer.adminLinks.push({ label: "New link", href: "/login" });
          break;
      }
      return next;
    });
  }

  function removeItem(listName: ListName, index: number) {
    setContent((current) => {
      const next = structuredClone(current);
      if (
        listName !== "programmes" ||
        window.confirm("Delete this programme and its public page?")
      ) {
        getList(next, listName).splice(index, 1);
      }
      return next;
    });
  }

  function addContactField() {
    setContent((current) => {
      const next = structuredClone(current);
      let index = Object.keys(next.contact).length + 1;
      let key = `customContact${index}`;

      while (Object.prototype.hasOwnProperty.call(next.contact, key)) {
        index += 1;
        key = `customContact${index}`;
      }

      next.contact[key] = "";
      return next;
    });
  }

  function removeContactField(key: string) {
    if (fixedContactFields.includes(key)) {
      setStatus("Core contact fields cannot be deleted. Clear the value instead.");
      return;
    }

    setContent((current) => {
      const next = structuredClone(current);
      delete next.contact[key];
      return next;
    });
  }

  function clearPageSection(key: string) {
    setContent((current) => {
      const next = structuredClone(current);
      next.pageSections[key] = { eyebrow: "", title: "", copy: "" };
      return next;
    });
  }

  async function save() {
    setSaving(true);
    setStatus("");
    const response = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
    setSaving(false);
    const payload = (await response.json().catch(() => null)) as { mode?: string; error?: string } | null;
    setStatus(
      response.ok
        ? `Saved successfully${payload?.mode ? ` (${payload.mode})` : ""}. Refresh the site to see it.`
        : payload?.error || "Could not save content."
    );
  }

  const overviewPanel = (
    <section className="admin-panel">
      <h2>Overview</h2>
      <p>Choose a sidebar section to manage that exact part of the website.</p>
      <div className="admin-metrics">
        <Metric label="Programmes" value={content.programmes.length} />
        <Metric label="Articles & posts" value={content.articles.length} />
        <Metric label="Gallery images" value={content.gallery.length} />
        <Metric label="Submissions" value={submissions.length} />
      </div>
    </section>
  );

  const heroPanel = (
    <section className="admin-panel">
      <h2>Hero Content</h2>
      <p>Main hero image can be uploaded from your device or pasted as a URL.</p>
      <div className="editor-grid">
        <TextField label="Headline" path="hero.headline" value={content.hero.headline} onChange={updateByPath} />
        <TextField label="Subheading" path="hero.subheading" value={content.hero.subheading} onChange={updateByPath} textarea />
        <TextField label="Primary CTA" path="hero.primaryCta" value={content.hero.primaryCta} onChange={updateByPath} />
        <TextField label="Secondary CTA" path="hero.secondaryCta" value={content.hero.secondaryCta} onChange={updateByPath} />
        <TextField label="Hero image URL" path="hero.heroImage" value={content.hero.heroImage} onChange={updateByPath} />
        <TextField label="Hero video URL" path="hero.heroVideo" value={content.hero.heroVideo} onChange={updateByPath} />
        <Upload label="Upload hero image" onChange={(event) => uploadImage("hero.heroImage", event)} />
        <Upload label="Upload hero video" accept="video/*" onChange={(event) => uploadImage("hero.heroVideo", event)} />
      </div>
    </section>
  );

  const navigationPanel = (
    <ListEditor title="Navigation Links" listName="navigation" items={content.navigation} addItem={addItem} removeItem={removeItem}>
      {(item, index) => (
        <LinkItemEditor item={item} onChange={(next) => updateList("navigation", index, next)} />
      )}
    </ListEditor>
  );

  const pageTextPanel = (
    <section className="admin-panel">
      <h2>Page Text</h2>
      <div className="editor-list">
        {Object.entries(content.pageSections).map(([key, section]) => (
          <div className="admin-panel" key={key}>
            <h3>{formatContactLabel(key)}</h3>
            <div className="editor-grid">
              <TextField label="Eyebrow" path={`pageSections.${key}.eyebrow`} value={section.eyebrow} onChange={updateByPath} />
              <TextField label="Title" path={`pageSections.${key}.title`} value={section.title} onChange={updateByPath} />
              <TextField label="Copy" path={`pageSections.${key}.copy`} value={section.copy} onChange={updateByPath} textarea />
            </div>
            <button className="button ghost" onClick={() => clearPageSection(key)} type="button">
              Delete visible text
            </button>
          </div>
        ))}
      </div>
      <div className="admin-panel">
        <h3>Programme Pages</h3>
        <div className="editor-grid">
          <TextField label="Hero eyebrow" path="programmePage.eyebrow" value={content.programmePage.eyebrow} onChange={updateByPath} />
          <TextField label="Support button" path="programmePage.supportButton" value={content.programmePage.supportButton} onChange={updateByPath} />
          <TextField label="Focus eyebrow" path="programmePage.focusEyebrow" value={content.programmePage.focusEyebrow} onChange={updateByPath} />
          <TextField label="Focus title" path="programmePage.focusTitle" value={content.programmePage.focusTitle} onChange={updateByPath} />
          <TextField label="Back button" path="programmePage.backButton" value={content.programmePage.backButton} onChange={updateByPath} />
          <TextField label="Help title" path="programmePage.helpTitle" value={content.programmePage.helpTitle} onChange={updateByPath} />
          <TextField label="Help copy" path="programmePage.helpCopy" value={content.programmePage.helpCopy} onChange={updateByPath} textarea />
          <TextField label="Contact button" path="programmePage.contactButton" value={content.programmePage.contactButton} onChange={updateByPath} />
          <TextField label="Video eyebrow" path="programmePage.videoEyebrow" value={content.programmePage.videoEyebrow} onChange={updateByPath} />
          <TextField label="Video title suffix" path="programmePage.videoTitleSuffix" value={content.programmePage.videoTitleSuffix} onChange={updateByPath} />
          <TextField label="Gallery eyebrow" path="programmePage.galleryEyebrow" value={content.programmePage.galleryEyebrow} onChange={updateByPath} />
          <TextField label="Gallery title" path="programmePage.galleryTitle" value={content.programmePage.galleryTitle} onChange={updateByPath} />
        </div>
      </div>
      <div className="admin-panel">
        <h3>Article Pages</h3>
        <div className="editor-grid">
          <TextField label="Body title" path="articlePage.bodyTitle" value={content.articlePage.bodyTitle} onChange={updateByPath} />
          <TextField label="Back button" path="articlePage.backButton" value={content.articlePage.backButton} onChange={updateByPath} />
        </div>
      </div>
      <div className="admin-panel">
        <h3>Support Forms</h3>
        <div className="editor-list">
          {Object.entries(content.supportForms).map(([key, form]) => (
            <div className="admin-panel" key={key}>
              <h3>{formatContactLabel(key)}</h3>
              <div className="editor-grid">
                <TextField label="Title" path={`supportForms.${key}.title`} value={form.title} onChange={updateByPath} />
                <TextField label="Intro" path={`supportForms.${key}.intro`} value={form.intro} onChange={updateByPath} textarea />
                <TextField label="Button" path={`supportForms.${key}.button`} value={form.button} onChange={updateByPath} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="admin-panel">
        <h3>Form Labels and Messages</h3>
        <div className="editor-grid">
          {Object.entries(content.formText).map(([key, value]) => (
            <TextField key={key} label={formatContactLabel(key)} path={`formText.${key}`} value={value} onChange={updateByPath} />
          ))}
        </div>
      </div>
    </section>
  );

  const aboutPanel = (
    <>
      <section className="admin-panel">
        <h2>About</h2>
        <TextField label="Story" path="about.story" value={content.about.story} onChange={updateByPath} textarea />
        <TextField label="Mission" path="about.mission" value={content.about.mission} onChange={updateByPath} textarea />
        <TextField label="Vision" path="about.vision" value={content.about.vision} onChange={updateByPath} textarea />
      </section>
      <ListEditor title="Values" listName="values" items={content.about.values} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <CardEditor item={item} onChange={(next) => updateList("values", index, next)} />
        )}
      </ListEditor>
    </>
  );

  const impactPanel = (
    <>
      <ListEditor title="Impact Numbers" listName="impact" items={content.impact.numbers} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <StatEditor item={item} onChange={(next) => updateList("impact", index, next)} />
        )}
      </ListEditor>
      <section className="admin-panel">
        <h2>Impact Quote</h2>
        <TextField label="Quote" path="impact.quote" value={content.impact.quote} onChange={updateByPath} textarea />
      </section>
    </>
  );

  const submissionsPanel = (
    <section className="admin-panel">
      <h2>Form Submissions</h2>
      <div className="editor-list">
        {submissions.length === 0 ? <p>No submissions yet.</p> : null}
        {submissions.map((submission) => (
          <article className="mission-box" key={submission.id}>
            <p className="meta">{submission.type} · {new Date(submission.createdAt).toLocaleString()}</p>
            <h3>{submission.name}</h3>
            <p>{submission.email} {submission.phone ? `· ${submission.phone}` : ""}</p>
            {submission.amount ? <p>Amount: {submission.amount}</p> : null}
            <p>{submission.message}</p>
          </article>
        ))}
      </div>
    </section>
  );

  const contactPanel = (
    <section className="admin-panel">
      <h2>Contact</h2>
      <div className="editor-list">
        {Object.entries(content.contact).map(([key, value]) => (
          <div className="contact-field-row" key={key}>
            <TextField label={formatContactLabel(key)} path={`contact.${key}`} value={value} onChange={updateByPath} />
            {!fixedContactFields.includes(key) ? (
              <button className="button ghost" onClick={() => removeContactField(key)} type="button">
                Delete
              </button>
            ) : null}
          </div>
        ))}
      </div>
      <button className="button navy" onClick={addContactField} type="button">
        Add contact info
      </button>
    </section>
  );

  const footerPanel = (
    <div className="editor-list">
      <section className="admin-panel">
        <h2>Footer Text</h2>
        <div className="editor-grid">
          <TextField label="Brand name" path="footer.brandName" value={content.footer.brandName} onChange={updateByPath} />
          <TextField label="Tagline" path="footer.tagline" value={content.footer.tagline} onChange={updateByPath} />
        </div>
      </section>
      <ListEditor title="Footer Quick Links" listName="footerQuickLinks" items={content.footer.quickLinks} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <LinkItemEditor item={item} onChange={(next) => updateList("footerQuickLinks", index, next)} />
        )}
      </ListEditor>
      <SocialButtonsEditor
        items={content.footer.socials}
        addItem={() => addItem("footerSocials")}
        removeItem={(index) => removeItem("footerSocials", index)}
        updateItem={(index, next) => updateList("footerSocials", index, next)}
      />
      <ListEditor title="Footer Admin Links" listName="footerAdminLinks" items={content.footer.adminLinks} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <LinkItemEditor item={item} onChange={(next) => updateList("footerAdminLinks", index, next)} />
        )}
      </ListEditor>
    </div>
  );

  const sectionPanel: Record<AdminSection, ReactNode> = {
    overview: overviewPanel,
    navigation: navigationPanel,
    pageText: pageTextPanel,
    hero: heroPanel,
    stats: (
      <ListEditor title="Stats" listName="stats" items={content.stats} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <StatEditor item={item} onChange={(next) => updateList("stats", index, next)} />
        )}
      </ListEditor>
    ),
    about: aboutPanel,
    programmes: (
      <ListEditor title="Programmes" listName="programmes" items={content.programmes} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <ProgrammeEditor
            item={item}
            onChange={(next) => updateList("programmes", index, next)}
            onUpload={(field, event) => uploadProgrammeMedia(index, field, event)}
          />
        )}
      </ListEditor>
    ),
    impact: impactPanel,
    involvement: (
      <ListEditor title="Get Involved" listName="involvement" items={content.involvement} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <InvolvementEditor item={item} onChange={(next) => updateList("involvement", index, next)} />
        )}
      </ListEditor>
    ),
    videos: (
      <ListEditor title="Videos" listName="videos" items={content.videos} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <VideoEditor item={item} onChange={(next) => updateList("videos", index, next)} />
        )}
      </ListEditor>
    ),
    articles: (
      <ListEditor title="Articles and Posts" listName="articles" items={content.articles} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <ArticleEditor item={item} onChange={(next) => updateList("articles", index, next)} />
        )}
      </ListEditor>
    ),
    testimonials: (
      <ListEditor title="Testimonials" listName="testimonials" items={content.testimonials} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <TestimonialEditor item={item} onChange={(next) => updateList("testimonials", index, next)} />
        )}
      </ListEditor>
    ),
    partners: (
      <ListEditor title="Partners" listName="partners" items={content.partners} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <PartnerEditor item={item} onChange={(next) => updateList("partners", index, next)} />
        )}
      </ListEditor>
    ),
    gallery: (
      <ListEditor title="Gallery" listName="gallery" items={content.gallery} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <GalleryEditor
            value={item}
            onChange={(next) => updateList("gallery", index, next)}
            onUpload={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              updateList("gallery", index, await uploadToServer(file));
            }}
          />
        )}
      </ListEditor>
    ),
    team: (
      <ListEditor title="Team" listName="team" items={content.team} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <TeamEditor item={item} onChange={(next) => updateList("team", index, next)} />
        )}
      </ListEditor>
    ),
    faqs: (
      <ListEditor title="FAQs" listName="faqs" items={content.faqs} addItem={addItem} removeItem={removeItem}>
        {(item, index) => (
          <FaqEditor item={item} onChange={(next) => updateList("faqs", index, next)} />
        )}
      </ListEditor>
    ),
    submissions: submissionsPanel,
    contact: contactPanel,
    footer: footerPanel
  };

  return (
    <div className="editor-list">
      {sectionPanel[activeSection]}
      {activeSection !== "submissions" ? (
        <section className="admin-panel danger">
          <h2>Publish Changes</h2>
          <button className="button gold" disabled={saving} onClick={save} type="button">
            {saving ? "Saving..." : "Save Changes"}
          </button>
          {status ? <p>{status}</p> : null}
        </section>
      ) : null}
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="admin-metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function getList(content: SiteContent, listName: ListName) {
  switch (listName) {
    case "navigation":
      return content.navigation;
    case "stats":
      return content.stats;
    case "programmes":
      return content.programmes;
    case "values":
      return content.about.values;
    case "impact":
      return content.impact.numbers;
    case "involvement":
      return content.involvement;
    case "videos":
      return content.videos;
    case "articles":
      return content.articles;
    case "testimonials":
      return content.testimonials;
    case "partners":
      return content.partners;
    case "gallery":
      return content.gallery;
    case "team":
      return content.team;
    case "faqs":
      return content.faqs;
    case "footerQuickLinks":
      return content.footer.quickLinks;
    case "footerSocials":
      return content.footer.socials;
    case "footerAdminLinks":
      return content.footer.adminLinks;
  }
}

function TextField({
  label,
  path,
  value,
  onChange,
  textarea = false
}: {
  label: string;
  path: string;
  value: string;
  onChange: (path: string, value: string) => void;
  textarea?: boolean;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(event) => onChange(path, event.target.value)} />
      ) : (
        <input value={value} onChange={(event) => onChange(path, event.target.value)} />
      )}
    </div>
  );
}

function Upload({
  label,
  accept = "image/*",
  onChange
}: {
  label: string;
  accept?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <input accept={accept} onChange={onChange} type="file" />
    </div>
  );
}

function ListEditor<T>({
  title,
  listName,
  items,
  addItem,
  removeItem,
  children
}: {
  title: string;
  listName: ListName;
  items: T[];
  addItem: (listName: ListName) => void;
  removeItem: (listName: ListName, index: number) => void;
  children: (item: T, index: number) => ReactNode;
}) {
  return (
    <section className="admin-panel" id={listName}>
      <h2>{title}</h2>
      <div className="editor-list">
        {items.map((item, index) => (
          <div className="admin-panel" key={index}>
            {children(item, index)}
            <button className="button ghost" onClick={() => removeItem(listName, index)} type="button">
              Delete
            </button>
          </div>
        ))}
      </div>
      <button className="button navy" onClick={() => addItem(listName)} type="button">
        Add {title}
      </button>
    </section>
  );
}

function StatEditor({ item, onChange }: { item: Stat; onChange: (item: Stat) => void }) {
  return (
    <div className="editor-grid">
      <InlineField label="Label" value={item.label} onChange={(label) => onChange({ ...item, label })} />
      <InlineField label="Value" value={item.value} onChange={(value) => onChange({ ...item, value })} />
      <InlineField label="Image URL" value={item.image} onChange={(image) => onChange({ ...item, image })} />
    </div>
  );
}

function CardEditor({ item, onChange }: { item: CardItem; onChange: (item: CardItem) => void }) {
  return (
    <div className="editor-grid">
      <InlineField label="Title" value={item.title} onChange={(title) => onChange({ ...item, title })} />
      <InlineField label="Image URL" value={item.image} onChange={(image) => onChange({ ...item, image })} />
      <InlineField label="Description" value={item.description} onChange={(description) => onChange({ ...item, description })} textarea />
    </div>
  );
}

function ProgrammeEditor({
  item,
  onChange,
  onUpload
}: {
  item: Programme;
  onChange: (item: Programme) => void;
  onUpload: (field: ProgrammeMediaField, event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const updateGallery = (index: number, value: string) => {
    const gallery = [...item.gallery];
    gallery[index] = value;
    onChange({ ...item, gallery });
  };

  const removeGallery = (index: number) => {
    onChange({ ...item, gallery: item.gallery.filter((_, itemIndex) => itemIndex !== index) });
  };

  return (
    <div className="editor-list">
      <div className="editor-grid">
        <InlineField
          label="Title"
          value={item.title}
          onChange={(title) =>
            onChange({ ...item, title, slug: item.slug || toSlug(title) })
          }
        />
        <InlineField
          label="Page slug"
          value={item.slug}
          onChange={(slug) => onChange({ ...item, slug: toSlug(slug) || item.slug })}
        />
        <InlineField
          label="Short description"
          value={item.description}
          onChange={(description) => onChange({ ...item, description })}
          textarea
        />
        <InlineField
          label="Full page content"
          value={item.body}
          onChange={(body) => onChange({ ...item, body })}
          textarea
        />
        <InlineField
          label="Main image URL"
          value={item.image}
          onChange={(image) => onChange({ ...item, image })}
        />
        <Upload label="Upload programme card image" onChange={(event) => onUpload("image", event)} />
        <InlineField
          label="Sub-page hero image URL"
          value={item.heroImage}
          onChange={(heroImage) => onChange({ ...item, heroImage })}
        />
        <Upload label="Upload sub-page hero image" onChange={(event) => onUpload("heroImage", event)} />
        <InlineField
          label="Video URL"
          value={item.videoUrl}
          onChange={(videoUrl) => onChange({ ...item, videoUrl })}
        />
        <Upload label="Upload video" accept="video/*" onChange={(event) => onUpload("videoUrl", event)} />
      </div>

      <div className="admin-panel">
        <h3>Gallery Images</h3>
        <div className="editor-list">
          {item.gallery.map((image, index) => (
            <div className="editor-grid" key={index}>
              <InlineField
                label={`Gallery image ${index + 1} URL`}
                value={image}
                onChange={(value) => updateGallery(index, value)}
              />
              <Upload
                label={`Upload gallery image ${index + 1}`}
                onChange={(event) => onUpload(`gallery.${index}`, event)}
              />
              <button className="button ghost" onClick={() => removeGallery(index)} type="button">
                Remove gallery image
              </button>
            </div>
          ))}
        </div>
        <button
          className="button navy"
          onClick={() => onChange({ ...item, gallery: [...item.gallery, ""] })}
          type="button"
        >
          Add gallery image
        </button>
      </div>
    </div>
  );
}

function InvolvementEditor({ item, onChange }: { item: Involvement; onChange: (item: Involvement) => void }) {
  return (
    <div className="editor-grid">
      <CardEditor item={item} onChange={(next) => onChange({ ...item, ...next })} />
      <InlineField label="Button text" value={item.buttonText} onChange={(buttonText) => onChange({ ...item, buttonText })} />
      <InlineField label="Link" value={item.href} onChange={(href) => onChange({ ...item, href })} />
    </div>
  );
}

function VideoEditor({ item, onChange }: { item: VideoItem; onChange: (item: VideoItem) => void }) {
  return (
    <div className="editor-grid">
      <InlineField label="Title" value={item.title} onChange={(title) => onChange({ ...item, title })} />
      <InlineField label="Video URL" value={item.videoUrl} onChange={(videoUrl) => onChange({ ...item, videoUrl })} />
      <InlineField label="Poster" value={item.poster} onChange={(poster) => onChange({ ...item, poster })} />
      <InlineField label="Description" value={item.description} onChange={(description) => onChange({ ...item, description })} textarea />
    </div>
  );
}

function ArticleEditor({ item, onChange }: { item: Article; onChange: (item: Article) => void }) {
  return (
    <div className="editor-grid">
      <InlineField label="Title" value={item.title} onChange={(title) => onChange({ ...item, title, slug: toSlug(title) || item.slug })} />
      <InlineField label="Date" value={item.publishedAt} onChange={(publishedAt) => onChange({ ...item, publishedAt })} />
      <InlineField label="Type" value={item.type} onChange={(type) => onChange({ ...item, type: type === "post" ? "post" : "article" })} />
      <InlineField label="Image URL" value={item.image} onChange={(image) => onChange({ ...item, image })} />
      <InlineField label="Excerpt" value={item.excerpt} onChange={(excerpt) => onChange({ ...item, excerpt })} textarea />
      <InlineField label="Body" value={item.body} onChange={(body) => onChange({ ...item, body })} textarea />
    </div>
  );
}

function InlineField({
  label,
  value,
  onChange,
  textarea = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </div>
  );
}

function Preview({ src, alt }: { src: string; alt: string }) {
  if (!src) {
    return null;
  }

  return <img className="upload-preview" src={src} alt={alt} />;
}

function TestimonialEditor({ item, onChange }: { item: Testimonial; onChange: (item: Testimonial) => void }) {
  return (
    <div className="editor-grid">
      <Preview src={item.image} alt={item.name} />
      <InlineField label="Image URL" value={item.image} onChange={(image) => onChange({ ...item, image })} />
      <InlineField label="Quote" value={item.quote} onChange={(quote) => onChange({ ...item, quote })} textarea />
      <InlineField label="Name" value={item.name} onChange={(name) => onChange({ ...item, name })} />
      <InlineField label="Role" value={item.role} onChange={(role) => onChange({ ...item, role })} />
    </div>
  );
}

function PartnerEditor({ item, onChange }: { item: Partner; onChange: (item: Partner) => void }) {
  return (
    <div className="editor-grid">
      <Preview src={item.logo} alt={item.name} />
      <InlineField label="Logo URL" value={item.logo} onChange={(logo) => onChange({ ...item, logo })} />
      <InlineField label="Name" value={item.name} onChange={(name) => onChange({ ...item, name })} />
      <InlineField label="URL" value={item.url} onChange={(url) => onChange({ ...item, url })} />
    </div>
  );
}

function GalleryEditor({
  value,
  onChange,
  onUpload
}: {
  value: string;
  onChange: (value: string) => void;
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="editor-grid">
      <Preview src={value} alt="Gallery preview" />
      <InlineField label="Image URL" value={value} onChange={onChange} />
      <Upload label="Upload image" onChange={onUpload} />
    </div>
  );
}

function TeamEditor({ item, onChange }: { item: TeamMember; onChange: (item: TeamMember) => void }) {
  return (
    <div className="editor-grid">
      <Preview src={item.image} alt={item.name} />
      <InlineField label="Image URL" value={item.image} onChange={(image) => onChange({ ...item, image })} />
      <InlineField label="Name" value={item.name} onChange={(name) => onChange({ ...item, name })} />
      <InlineField label="Role" value={item.role} onChange={(role) => onChange({ ...item, role })} />
      <InlineField label="Bio" value={item.bio} onChange={(bio) => onChange({ ...item, bio })} textarea />
    </div>
  );
}

function FaqEditor({ item, onChange }: { item: Faq; onChange: (item: Faq) => void }) {
  return (
    <div className="editor-grid">
      <InlineField label="Question" value={item.question} onChange={(question) => onChange({ ...item, question })} />
      <InlineField label="Answer" value={item.answer} onChange={(answer) => onChange({ ...item, answer })} textarea />
    </div>
  );
}

function LinkItemEditor({ item, onChange }: { item: LinkItem; onChange: (item: LinkItem) => void }) {
  return (
    <div className="editor-grid">
      <InlineField label="Label" value={item.label} onChange={(label) => onChange({ ...item, label })} />
      <InlineField label="Link" value={item.href} onChange={(href) => onChange({ ...item, href })} />
    </div>
  );
}

function SocialButtonsEditor({
  items,
  addItem,
  removeItem,
  updateItem
}: {
  items: SocialLink[];
  addItem: () => void;
  removeItem: (index: number) => void;
  updateItem: (index: number, item: SocialLink) => void;
}) {
  const [editingIndex, setEditingIndex] = useState<number | null>(items.length ? 0 : null);

  return (
    <section className="admin-panel">
      <h2>Footer Social Buttons</h2>
      <div className="editor-list">
        {items.map((item, index) => (
          <div className="admin-panel" key={`${item.label}-${index}`}>
            <div className="admin-row">
              <div>
                <strong>{item.label}</strong>
                <p>{item.href}</p>
              </div>
              <div className="button-row">
                <button className="button navy" onClick={() => setEditingIndex(editingIndex === index ? null : index)} type="button">
                  Edit
                </button>
                <button className="button ghost" onClick={() => removeItem(index)} type="button">
                  Delete
                </button>
              </div>
            </div>
            {editingIndex === index ? (
              <div className="editor-grid">
                <InlineField label="Button label" value={item.label} onChange={(label) => updateItem(index, { ...item, label })} />
                <InlineField label="Button link" value={item.href} onChange={(href) => updateItem(index, { ...item, href })} />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <button className="button navy" onClick={addItem} type="button">
        + Add Socials
      </button>
    </section>
  );
}
