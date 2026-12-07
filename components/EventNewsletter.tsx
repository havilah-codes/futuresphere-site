import { eventNews } from "@/lib/content";
import styles from "./EventNewsletter.module.css";

/**
 * Event-news email signup. No backend wired up — the button never submits,
 * so the page never reloads. Server component (no client JS needed).
 * TODO: connect the real subscribe handler (API route / email provider);
 * when wired up, convert this to a client component with `onSubmit`
 * `event.preventDefault()`.
 */
export function EventNewsletter() {
  return (
    <form className={styles.nw}>
      <input type="email" aria-label={eventNews.emailLabel} placeholder={eventNews.placeholder} />
      {/* TODO: POST the email to a real newsletter endpoint. */}
      <button type="button" className={styles.btn}>
        {eventNews.submitLabel}
      </button>
    </form>
  );
}
