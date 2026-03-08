import Image from "next/image";
import styles from "./hero.module.css";

const MAIN_IMAGE =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=80";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Homepage hero">
      <div className={styles.mediaLayer}>
        <Image
          src={MAIN_IMAGE}
          alt=""
          fill
          priority
          className={styles.mediaPrimary}
          sizes="100vw"
        />
        <div className={styles.overlay} />
      </div>
    </section>
  );
}
