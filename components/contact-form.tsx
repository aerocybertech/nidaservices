"use client";

import { FormEvent, useState } from "react";
import { charity } from "@/lib/content";

export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const subject = String(data.get("subject") || "").trim() || "Message for NIDA CS UK";
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Add your name, email, and a message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter an email address the charity can reply to.");
      return;
    }

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      "",
      message,
    ]
      .filter((line) => line !== "")
      .join("\n");

    setError("");
    window.location.href = `mailto:${charity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="panel form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Phone <span className="hint-inline">(optional)</span></span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          <span>Subject</span>
          <input name="subject" defaultValue="General enquiry" />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" required />
      </label>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-primary" type="submit">
        Email the charity
      </button>
      <p className="hint">
        This opens your email app with the message addressed to {charity.email}.
        The website does not store what you write.
      </p>
    </form>
  );
}
