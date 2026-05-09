import Link from "next/link";
import { Brand } from "@/components/Brand";
import type { LinkItem } from "@/lib/types";

export function Header({
  brandName = "Who Is My Helper",
  links = []
}: {
  brandName?: string;
  links?: LinkItem[];
}) {
  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Primary navigation">
        <Brand name={brandName} />
        <div className="nav-links">
          {links.map(({ label, href }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
