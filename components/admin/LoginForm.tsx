"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: formData.get("username"),
        password: formData.get("password")
      })
    });

    setLoading(false);

    if (!response.ok) {
      setError("Incorrect username or password.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="username">Username</label>
        <input autoComplete="username" id="username" name="username" required />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input autoComplete="current-password" id="password" name="password" required type="password" />
      </div>
      <button className="button gold" disabled={loading} type="submit">
        {loading ? "Signing in..." : "Sign in"}
      </button>
      {error ? <p>{error}</p> : null}
    </form>
  );
}
