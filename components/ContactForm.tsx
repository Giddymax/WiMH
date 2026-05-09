"use client";

import { useState, type FormEvent } from "react";
import type { SiteContent } from "@/lib/types";

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm({ text }: { text: SiteContent["formText"] }) {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData))
    });

    const payload = (await response.json()) as { message?: string; error?: string };
    setState(response.ok ? "sent" : "error");
    setMessage(payload.message || payload.error || text.fallbackError);

    if (response.ok) {
      form.reset();
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">{text.nameLabel}</label>
        <input id="name" name="name" required minLength={2} />
      </div>
      <div className="field">
        <label htmlFor="email">{text.emailLabel}</label>
        <input id="email" name="email" type="email" required />
      </div>
      <div className="field">
        <label htmlFor="subject">{text.subjectLabel}</label>
        <input id="subject" name="subject" required minLength={2} />
      </div>
      <div className="field">
        <label htmlFor="message">{text.messageLabel}</label>
        <textarea id="message" name="message" required minLength={10} />
      </div>
      <button className="button gold" disabled={state === "sending"} type="submit">
        {state === "sending" ? text.sending : text.contactSubmit}
      </button>
      {message ? <p>{message}</p> : null}
    </form>
  );
}
