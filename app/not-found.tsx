import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="section-title">Page not found</h1>
        <p className="lead">The page you are looking for is not available.</p>
        <Link className="button gold" href="/">
          Return home
        </Link>
      </div>
    </main>
  );
}
