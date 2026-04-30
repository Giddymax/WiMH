import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 520 }}>
        <p className="eyebrow">Admin</p>
        <h1 className="section-title">Sign in</h1>
        <p className="lead">Manage Who Is My Helper website content.</p>
        <LoginForm />
      </div>
    </main>
  );
}
