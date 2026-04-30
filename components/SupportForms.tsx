"use client";

import { useState, type FormEvent } from "react";

type FormKind = "donation" | "volunteer" | "partner";

const forms: { type: FormKind; title: string; intro: string; amount?: boolean }[] = [
  {
    type: "donation",
    title: "Donate",
    intro: "Tell us how you would like to support a programme.",
    amount: true
  },
  {
    type: "volunteer",
    title: "Volunteer",
    intro: "Share your availability, skills, and area of interest."
  },
  {
    type: "partner",
    title: "Partner",
    intro: "Start a conversation about grants, supplies, training, or sponsorship."
  }
];

export function SupportForms() {
  const [status, setStatus] = useState("");

  async function submit(type: FormKind, event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("Sending...");

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...Object.fromEntries(formData) })
    });

    setStatus(response.ok ? "Received. The team will follow up." : "Please check the form and try again.");
    if (response.ok) {
      form.reset();
    }
  }

  return (
    <div className="support-forms">
      {forms.map((form) => (
        <form className="form" key={form.type} onSubmit={(event) => submit(form.type, event)}>
          <h3>{form.title}</h3>
          <p>{form.intro}</p>
          <div className="field">
            <label htmlFor={`${form.type}-name`}>Name</label>
            <input id={`${form.type}-name`} name="name" required />
          </div>
          <div className="field">
            <label htmlFor={`${form.type}-email`}>Email</label>
            <input id={`${form.type}-email`} name="email" required type="email" />
          </div>
          <div className="field">
            <label htmlFor={`${form.type}-phone`}>Phone</label>
            <input id={`${form.type}-phone`} name="phone" />
          </div>
          {form.amount ? (
            <div className="field">
              <label htmlFor={`${form.type}-amount`}>Amount or pledge</label>
              <input id={`${form.type}-amount`} name="amount" />
            </div>
          ) : null}
          <div className="field">
            <label htmlFor={`${form.type}-message`}>Message</label>
            <textarea id={`${form.type}-message`} name="message" required />
          </div>
          <button className="button gold" type="submit">
            Send {form.title}
          </button>
        </form>
      ))}
      {status ? <p className="toast">{status}</p> : null}
    </div>
  );
}
