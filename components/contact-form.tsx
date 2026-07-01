"use client";

import { useState } from "react";
import { services } from "@/data/services";

const recipientEmail = "digitalbhanu12@gmail.com";

export function ContactForm() {
  const [mailtoLink, setMailtoLink] = useState(`mailto:${recipientEmail}`);

  function updateMailto(event: React.FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const service = String(formData.get("service") || "");
    const message = String(formData.get("message") || "");

    const subject = encodeURIComponent(`New consultation request for ${service || "Digital Bhanu"}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Service Interest: ${service}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    );

    setMailtoLink(`mailto:${recipientEmail}?subject=${subject}&body=${body}`);
  }

  return (
    <form
      action={`https://formsubmit.co/${recipientEmail}`}
      method="POST"
      onInput={updateMailto}
      className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-glow backdrop-blur-xl sm:p-8"
    >
      <input type="hidden" name="_subject" value="New consultation request from Digital Bhanu website" />
      <input type="hidden" name="_template" value="table" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" placeholder="Your full name" required />
        <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
        <Field label="Phone" name="phone" placeholder="Your phone number" required />
        <label className="grid gap-2 text-sm font-medium text-slate-200">
          Service Interest
          <select
            name="service"
            required
            className="rounded-2xl border border-white/10 bg-ink-soft px-4 py-3 text-white outline-none transition focus:border-cyan-glow"
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-200">
        Message
        <textarea
          name="message"
          rows={6}
          minLength={10}
          placeholder="Tell me about your business goals..."
          required
          className="resize-none rounded-2xl border border-white/10 bg-ink-soft px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-glow"
        />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-cyan-glow via-blue-500 to-purple-glow px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        Submit Form
      </button>
      <p className="mt-4 text-sm leading-6 text-slate-400">
        If FormSubmit does not open or send the activation email, use{" "}
        <a href={mailtoLink} className="font-semibold text-cyan-glow hover:text-white">
          send by email
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-200">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="rounded-2xl border border-white/10 bg-ink-soft px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-glow"
      />
    </label>
  );
}
