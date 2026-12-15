import { ActionLink, PageHeading } from "@ssb-diaries/ui";
import { ChapterReveals } from "./chapter-reveals";
import { CallingChapter, NarrativeChapters } from "./chapters";
import { SceneView } from "./environment/scene-view";
import styles from "./landing.module.css";

export function CinematicLanding() {
  return (
    <main className={styles.landing} id="top" data-landing>
      <a href="#beginning" className={styles.skip}>
        Skip to the story
      </a>
      <header className={styles.header}>
        <a href="#top" className={styles.wordmark}>
          SSB <i>Diaries</i>
        </a>
        <nav aria-label="Landing page">
          <a href="#calling">Explore</a>
          <a href="#academies">Academies</a>
          <a href="#community">Community</a>
          <a href="#prepare">Prepare</a>
        </nav>
      </header>
      <div className={styles.opening} data-opening>
        <div className={styles.openingBody}>
          <section
            id="beginning"
            className={styles.hero}
            aria-labelledby="hero-title"
            tabIndex={-1}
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
            <div className={styles.actions}>
              <ActionLink href="#calling">
                Follow the journey <span aria-hidden="true">↓</span>
              </ActionLink>
              <a href="#academies" className={styles.secondary}>
                Explore academies
              </a>
            </div>
          </section>
          <CallingChapter />
        </div>
        <SceneView className={styles.view} />
      </div>
      <NarrativeChapters />
      <footer id="independent" className={styles.footer}>
        <span className={styles.wordmark}>
          SSB <i>Diaries</i>
        </span>
        <p>
          An independent platform with no affiliation to the Indian Armed Forces
          or the Government of India.
        </p>
        <a href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
      <ChapterReveals />
    </main>
  );
}
