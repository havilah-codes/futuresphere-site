import { insideHub } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { PhotoSlot } from "./PhotoSlot";
import styles from "./InsideHub.module.css";

/** “Inside the hub” (light): photo gallery. Clip-path wipes, staggered; inner zoom + ±16px parallax. */
export function InsideHub() {
  return (
    <section className={`light ${styles.inside}`} id="inside" style={{ paddingTop: 0 }}>
      <div className="w">
        <h2>{insideHub.heading}</h2>
        <div className={styles.gal}>
          {insideHub.photos.map((photo, index) => (
            <PhotoSlot
              key={photo.src + photo.caption}
              photo={{ src: photo.src, alt: photo.alt }}
              className={[
                styles.ph,
                photo.span === "big" ? styles.big : "",
                photo.span === "wide" ? styles.wide : "",
              ]
                .filter(Boolean)
                .join(" ")}
              sizes="(max-width: 900px) 50vw, 25vw"
              delay={staggerDelay(index, 70)}
              zoom
            />
          ))}
        </div>
      </div>
    </section>
  );
}
