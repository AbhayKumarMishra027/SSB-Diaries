import { ActionLink, PageHeading } from "@ssb-diaries/ui";
import { SceneView } from "./environment/scene-view";
import styles from "./landing.module.css";

export function CinematicLanding() {
  return (
    <main className={styles.landing} id="top">
      <header className={styles.header}>
        <a href="#top" className={styles.wordmark}>
          SSB <i>Diaries</i>
        </a>
        <nav aria-label="Landing page">
          <a href="#beginning">Explore</a>
        </nav>
      </header>
      <div className={styles.opening} data-opening>
        <div className={styles.openingBody}>
          <section
            id="beginning"
            className={styles.hero}
            aria-labelledby="hero-title"
          >
            <p className={styles.chapter}>
              01 <span>The Beginning</span>
            </p>
            <PageHeading id="hero-title" className={styles.headline}>
              Every Journey <em>Has a Story.</em>
            </PageHeading>
            <p className={styles.lede}>
              An independent home for Indian defence aspirants to prepare for
              SSB, reflect on the experience, and share what they learn along
              the way.
            </p>
            <ActionLink href="#independent">
              Discover SSB Diaries <span aria-hidden="true">↘</span>
            </ActionLink>
          </section>
        </div>
        <SceneView className={styles.view} />
      </div>
      <footer id="independent" className={styles.footer}>
        <span className={styles.wordmark}>
          SSB <i>Diaries</i>
        </span>
        <p>
          An independent platform with no affiliation to the Indian Armed Forces
          or the Government of India.
        </p>
      </footer>
    </main>
  );
}
