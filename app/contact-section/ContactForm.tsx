"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useInView } from "react-intersection-observer";
import Reveal from "../animations/Reveal";
import {
  checkContact,
  LIMITS,
  readContact,
  type ContactErrors,
  type ContactMessage,
} from "./contactFields";

type Status = "idle" | "sending" | "sent" | "failed";

const fields: {
  name: keyof ContactMessage;
  label: string;
  type: string;
  autoComplete: string;
  required: boolean;
}[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", required: false },
];

const labelClass = "text-[13px] font-bold uppercase tracking-wide";
// 16px text stops iPhones from zooming in when a field is tapped
const inputClass =
  "mt-2 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[16px] font-medium text-[var(--text)] outline-none transition focus:border-[var(--text)] focus:ring-1 focus:ring-[var(--text)]";

const ContactForm = ({ email }: { email: string }) => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const { ref, inView } = useInView();

  // The floating help bubble would cover the fields and the Send button, so
  // globals.css hides it while the form is on screen
  useEffect(() => {
    const page = document.documentElement;
    page.toggleAttribute("data-form-visible", inView);
    return () => page.removeAttribute("data-form-visible");
  }, [inView]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const found = checkContact(readContact(data));
    setErrors(found);

    const firstError = Object.keys(found)[0];
    if (firstError) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setErrors(result.errors || {});
        throw new Error("Not sent");
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const errorText = (name: keyof ContactMessage) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-2 text-[14px] font-semibold">
        <span aria-hidden="true">⚠ </span>
        {errors[name]}
      </p>
    ) : null;

  const errorProps = (name: keyof ContactMessage) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <Reveal className="w-full">
      <form
        ref={ref}
        onSubmit={onSubmit}
        noValidate
        aria-label="Contact form"
        className="project-card-beam w-full text-[var(--text)]"
      >
        <div className="flex flex-col gap-5 p-5 sm:p-8">
          {fields.map(({ name, label, type, autoComplete, required }) => (
            <div key={name}>
              <label htmlFor={`contact-${name}`} className={labelClass}>
                {label}
              </label>
              <input
                id={`contact-${name}`}
                name={name}
                type={type}
                autoComplete={autoComplete}
                required={required}
                maxLength={LIMITS[name]}
                className={inputClass}
                {...errorProps(name)}
              />
              {errorText(name)}
            </div>
          ))}

          <div>
            <label htmlFor="contact-message" className={labelClass}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              maxLength={LIMITS.message}
              className={`${inputClass} resize-y`}
              {...errorProps("message")}
            />
            {errorText("message")}
          </div>

          {/* Hidden from people; bots that fill it in are ignored */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex min-h-[48px] items-center justify-center self-start rounded-md border-2 border-[var(--text)] px-7 py-3 text-[14px] font-bold uppercase tracking-wide disabled:opacity-60 sm:text-[16px]"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <div role="status" className="text-[15px] font-semibold empty:hidden">
            {status === "sent"
              ? "Thank you! Your message has been sent."
              : null}
            {status === "failed" ? (
              <>
                Sorry, your message could not be sent. Please email me at{" "}
                <a
                  href={`mailto:${email}`}
                  className="underline underline-offset-2"
                  data-no-blobity
                >
                  {email}
                </a>
                .
              </>
            ) : null}
          </div>
        </div>
      </form>
    </Reveal>
  );
};

export default ContactForm;
