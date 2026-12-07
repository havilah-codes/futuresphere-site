"use client";

import { useId, useState, type FormEvent } from "react";
import { contactContent, contactValidation, site } from "@/lib/content";
import { Button } from "./Button";
import styles from "./ContactForm.module.css";

type FieldName = "name" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

function validate(field: FieldName, rawValue: string): string | undefined {
  const value = rawValue.trim();
  if (field === "name") {
    return value ? undefined : contactValidation.nameRequired;
  }
  if (field === "email") {
    if (!value) return contactValidation.emailRequired;
    return EMAIL_PATTERN.test(value) ? undefined : contactValidation.emailInvalid;
  }
  return value ? undefined : contactValidation.messageRequired;
}

/** Contact section: light section with inline-validated form + info. */
export function ContactForm() {
  const idBase = useId();
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    // Re-validate a field once it has an error, so messages clear live.
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      const message = validate(field, value);
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // no page reload

    const nextErrors: Errors = {};
    (["name", "email", "message"] as const).forEach((field) => {
      const message = validate(field, values[field]);
      if (message) nextErrors[field] = message;
    });

    setErrors(nextErrors);
    setSubmitted(false);

    if (Object.keys(nextErrors).length > 0) return;

    /* TODO: wire up the real submit handler here —
       e.g. POST to a Next.js API route, Resend, Formspree or similar.
       Nothing is sent anywhere yet; this is a demo form. */

    // Matches the wireframe: reset + show success.
    setValues({ name: "", email: "", message: "" });
    setSubmitted(true);
  }

  return (
    <section className="light" id="contact">
      <div className={`w ${styles.ct}`}>
        <div>
          <h2>{contactContent.heading}</h2>
          <p className={`${styles.lead} ${styles.mute}`}>{contactContent.lead}</p>

          <form className={styles.form} noValidate onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor={`${idBase}-name`}>Name</label>
              <input
                id={`${idBase}-name`}
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={(e) => updateField("name", e.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? `${idBase}-name-error` : undefined}
              />
              <span
                className={[styles.err, errors.name ? styles.hasError : ""].filter(Boolean).join(" ")}
                id={`${idBase}-name-error`}
                role="alert"
              >
                <span className={styles.errText}>{errors.name ?? ""}</span>
              </span>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${idBase}-email`}>Email</label>
              <input
                id={`${idBase}-email`}
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? `${idBase}-email-error` : undefined}
              />
              <span
                className={[styles.err, errors.email ? styles.hasError : ""].filter(Boolean).join(" ")}
                id={`${idBase}-email-error`}
                role="alert"
              >
                <span className={styles.errText}>{errors.email ?? ""}</span>
              </span>
            </div>

            <div className={styles.field}>
              <label htmlFor={`${idBase}-message`}>Message</label>
              <textarea
                id={`${idBase}-message`}
                name="message"
                value={values.message}
                onChange={(e) => updateField("message", e.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? `${idBase}-message-error` : undefined}
              />
              <span
                className={[styles.err, errors.message ? styles.hasError : ""].filter(Boolean).join(" ")}
                id={`${idBase}-message-error`}
                role="alert"
              >
                <span className={styles.errText}>{errors.message ?? ""}</span>
              </span>
            </div>

            {submitted ? (
              <div className={styles.ok} role="status">
                <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path className={styles.checkPath} d="M4 12.5 L9.5 18 L20 6" />
                </svg>
                <span className={styles.okText}>{contactContent.successMessage}</span>
              </div>
            ) : (
              <Button type="submit" className={styles.submit}>
                {contactContent.submitLabel}
              </Button>
            )}
          </form>
        </div>

        <div className={styles.info}>
          <div className={styles.map} role="img" aria-label={contactContent.mapLabel}>
            {/* TODO: embed a real map here. */}
            {contactContent.mapLabel}
          </div>
          <div>
            <b>{contactContent.addressLabel}</b>
            <p>{site.address}</p>
          </div>
          <div>
            <b>{contactContent.callLabel}</b>
            <p>{site.phones.join(" · ")}</p>
          </div>
          <div>
            <b>{contactContent.emailLabel}</b>
            {/* TODO: replace hello@yourdomain.com with the real domain email. */}
            <p>{site.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
