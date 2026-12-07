import Image from "next/image";
import { insideHub } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { Reveal } from "./Reveal";
import styles from "./InsideHub.module.css";

const readMoreLabel = insideHub.readMoreLabel;

/**
 * “Inside the hub” (light): BLOG section inside the existing `.gal` layout.
 * Hardcoded placeholders; TODO: replace with real posts / dynamic blogging.
  *   `.big` featured post (left): image, title, text, Read More.
  *   other images: image background + blog title + Read More.
 */
export function InsideHub() {
  const posts = insideHub.posts;

  return (
    <section className={`light ${styles.inside}`} id="inside" style={{ paddingTop: 0 }}>
      <div className="w">
        <h2>{insideHub.heading}</h2>
        <div className={styles.gal}>
          {posts.map((post, index) => {
            const isBig = post.span === "big";
            const cls = [
              styles.post,
              isBig ? styles.big : "",
              post.span === "wide" ? styles.wide : "",
              isBig ? styles.featured : styles.tile,
            ]
              .filter(Boolean)
              .join(" ");

            if (isBig) {
              return (
                <Reveal as="article" key={post.src + post.title} className={cls} delay={staggerDelay(index, 70)} y={16}>
                  <div className={styles.featuredImage}>
                    <Image src={post.src} alt={post.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                  </div>
                  <div className={styles.featuredBody}>
                    <h3 className={styles.title}>{post.title}</h3>
                    {post.excerpt ? <p className={styles.excerpt}>{post.excerpt}</p> : null}
                    <a className={styles.readMore} href={post.href ?? "#"}>
                      {readMoreLabel}
                    </a>
                  </div>
                </Reveal>
              );
            }

            return (
              <Reveal as="article" key={post.src + post.title} className={cls} delay={staggerDelay(index, 70)} y={16}>
                <span className={styles.tileBg} aria-hidden="true">
                  <Image src={post.src} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectFit: "cover" }} />
                </span>
                <span className={styles.tileOverlay} />
                <div className={styles.tileBody}>
                  <h3 className={styles.tileTitle}>{post.title}</h3>
                  <a className={styles.readMore} href={post.href ?? "#"}>
                    {readMoreLabel}
                  </a>
                </div>
                {/* accessible image description (image itself is decorative bg); title in DOM */}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
