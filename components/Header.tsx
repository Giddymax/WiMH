import Link from "next/link";
import { Brand } from "@/components/Brand";

const links = [
  ["About", "#about"],
  ["Programmes", "#programmes"],
  ["Impact", "#impact"],
  ["Media", "#media"],
  ["Articles", "#articles"],
  ["Contact", "#contact"]
];

export function Header() {
  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Primary navigation">
        <Brand />
        <div className="nav-links">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
