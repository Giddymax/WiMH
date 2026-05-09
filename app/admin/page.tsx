import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminEditor, type AdminSection } from "@/components/admin/AdminEditor";
import { isAdminRequest } from "@/lib/auth";
import { getSiteContent } from "@/lib/content-store";
import { listSubmissions } from "@/lib/submissions-store";

export const dynamic = "force-dynamic";

const adminSections: { id: AdminSection; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "navigation", label: "Navigation" },
  { id: "pageText", label: "Page Text" },
  { id: "hero", label: "Hero Content" },
  { id: "stats", label: "Stats Bar" },
  { id: "about", label: "About Section" },
  { id: "programmes", label: "Programmes" },
  { id: "impact", label: "Impact Numbers" },
  { id: "involvement", label: "Get Involved" },
  { id: "videos", label: "Videos" },
  { id: "articles", label: "Articles & Posts" },
  { id: "testimonials", label: "Testimonials" },
  { id: "partners", label: "Partners" },
  { id: "gallery", label: "Gallery" },
  { id: "team", label: "Team" },
  { id: "faqs", label: "FAQs" },
  { id: "submissions", label: "Submissions" },
  { id: "contact", label: "Contact Info" },
  { id: "footer", label: "Footer" }
];

const sectionIds = new Set(adminSections.map((section) => section.id));

type AdminPageProps = {
  searchParams?: Promise<{ section?: string }> | { section?: string };
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  if (!isAdminRequest()) {
    redirect("/login");
  }

  const params = await searchParams;
  const requestedSection = params?.section;
  const activeSection = sectionIds.has(requestedSection as AdminSection)
    ? (requestedSection as AdminSection)
    : "overview";
  const content = await getSiteContent();
  const submissions = await listSubmissions();

  return (
    <main className="admin-shell">
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <h2>Who Is My Helper</h2>
          <Link href="/">View Site</Link>
          {adminSections.map((section) => (
            <Link
              className={activeSection === section.id ? "active" : undefined}
              href={`/admin?section=${section.id}`}
              key={section.id}
            >
              {section.label}
            </Link>
          ))}
        </aside>
        <section className="admin-main">
          <div className="admin-top">
            <div>
              <p className="eyebrow">Dashboard</p>
              <h1>{adminSections.find((section) => section.id === activeSection)?.label}</h1>
            </div>
            <form action="/api/auth/logout" method="post">
              <button className="button ghost" type="submit">
                Logout
              </button>
            </form>
          </div>
          <AdminEditor
            activeSection={activeSection}
            initialContent={content}
            initialSubmissions={submissions}
          />
        </section>
      </div>
    </main>
  );
}
