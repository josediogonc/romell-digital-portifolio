import { Container } from "@/components/ui/Container";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <Container>
        <h1 id="hero-title" className={styles.name}>
          ROMELL TABOSA
        </h1>
        <div className={styles.introduction}>
          <div className={styles.professionalInfo}>
            <p className={`${styles.title} ${styles.desktopTitle}`} aria-label="Camera Operator · Video Production · G&E">
              <span>Camera Operator ·</span>
              <span>Video Production ·</span>
              <span>G&amp;E</span>
            </p>
            <p className={`${styles.title} ${styles.mobileTitle}`}>
              <span>Camera Operator · G&amp;E</span>
              <span>Video Production</span>
            </p>
            <p className={`${styles.eyebrow} ${styles.location}`}>San Diego / LA - CA</p>
          </div>
          <a className={styles.workIndicator} href="#camera">SELECTED WORK ↓</a>
        </div>
      </Container>
    </section>
  );
}
