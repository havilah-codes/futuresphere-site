import type { ReactNode } from "react";
import type { Photo, ProgramLink } from "@/lib/content";
import { FeatureTabs, type FeatureTab } from "./FeatureTabs";
import { PhotoSlot } from "./PhotoSlot";
import { Reveal } from "./Reveal";
import styles from "./ProgramSection.module.css";

interface ProgramSectionProps {
  /** Section id (in-page anchor target). */
  id: string;
  /** Accessible single-line title. */
  title: string;
  /** Two-line visual title. */
  titleLines: [string, string];
  description: string;
  /** “title left, description + link right” link. */
  link: ProgramLink;
  /** Feature tabs (`.fl` row rendered as tabs controlling `.pn`). */
  features: FeatureTab[];
  /** Photo for the `.ph` slot beside the panel. */
  photo?: Photo;
  /** `.pn` content shown before any feature tab is selected. */
  children?: ReactNode;
  /** Bottom-fade the panel. Wireframe removes it for office spaces. */
  panelFade?: boolean;
  /** Feature tab selected on first render; `null` shows `children`. */
  initialActiveId?: string | null;
  /** First program block in its group. */
  first?: boolean;
  /** Last program block in its group. */
  last?: boolean;
}

/**
 * Reusable program layout (all four program sections share it), matching the
 * recreated inspo.html `.feat` structure:
 *   `.ft` (title left, description + link right, full width)
 *   `.ph` photo  +  `.pn` panel / feature info  (5fr / 7fr)
 *   `.fl` feature row rendered as interactive tabs (full width)
 */
export function ProgramSection({
  id,
  title,
  titleLines,
  description,
  link,
  features,
  photo,
  children,
  panelFade = true,
  initialActiveId,
  first = false,
  last = false,
}: ProgramSectionProps) {
  const cls = ["light", styles.program, first ? styles.first : "", last ? styles.last : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={cls} id={id} aria-label={title}>
      <div className="w">
        <div className={styles.ft}>
          <Reveal as="h2" delay={0}>
            {titleLines[0]}
            <br />
            {titleLines[1]}
          </Reveal>
          <Reveal as="div" delay={60}>
            <p className={styles.mute}>{description}</p>
            <a className={styles.lk} href={link.href}>
              {link.label}
            </a>
          </Reveal>
        </div>

        <PhotoSlot
          photo={photo ?? null}
          className={[styles.ph, photo ? styles.photo : ""].filter(Boolean).join(" ")}
          delay={80}
        />

        <FeatureTabs
          tabs={features}
          initialPanel={children}
          initialActiveId={initialActiveId}
          panelFade={panelFade}
        />

        {/* `.fl` + `.pn` are rendered by FeatureTabs above. */}
      </div>
    </section>
  );
}
