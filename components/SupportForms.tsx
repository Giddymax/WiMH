"use client";

import { useState, type FormEvent } from "react";
import type { SiteContent } from "@/lib/types";

type FormKind = "donation" | "volunteer" | "partner";

const formKinds: { type: FormKind; amount?: boolean }[] = [
  { type: "donation", amount: true },
  { type: "volunteer" },
  { type: "partner" }
];

export function SupportForms({
  forms,
  text
}: {
  forms: SiteContent["supportForms"];
  text: SiteContent["formText"];
}) {
  const [status, setStatus] = useState("");

  async function submit(type: FormKind, event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus(text.supportSending);

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...Object.fromEntries(formData) })
    });

    setStatus(response.ok ? text.supportSent : text.supportError);
    if (response.ok) {
      form.reset();
    }
  }

  return (
    <div className="support-forms">
      {formKinds.map((form) => (
        <form className="form" key={form.type} onSubmit={(event) => submit(form.type, event)}>
          <h3>{forms[form.type].title}</h3>
          <p>{forms[form.type].intro}</p>
          <div className="field">
            <label htmlFor={`${form.type}-name`}>{text.nameLabel}</label>
            <input id={`${form.type}-name`} name="name" required />
          </div>
          <div className="field">
            <label htmlFor={`${form.type}-email`}>{text.emailLabel}</label>
            <input id={`${form.type}-email`} name="email" required type="email" />
          </div>
          <div className="field">
            <label htmlFor={`${form.type}-phone`}>{text.phoneLabel}</label>
            <input id={`${form.type}-phone`} name="phone" />
          </div>
          {form.amount ? (
            <div className="field">
              <label htmlFor={`${form.type}-amount`}>{text.amountLabel}</label>
              <input id={`${form.type}-amount`} name="amount" />
            </div>
          ) : null}
          <div className="field">
            <label htmlFor={`${form.type}-message`}>{text.messageLabel}</label>
            <textarea id={`${form.type}-message`} name="message" required />
          </div>
          <button className="button gold" type="submit">
            {forms[form.type].button}
          </button>
        </form>
      ))}
      {status ? <p className="toast">{status}</p> : null}
    </div>
  );
}
