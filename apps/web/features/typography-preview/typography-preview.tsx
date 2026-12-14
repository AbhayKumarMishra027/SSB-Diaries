import { ActionLink, PageHeading } from "@ssb-diaries/ui";
import Link from "next/link";
import type { CSSProperties } from "react";
import { SceneBackdrop } from "./scene-backdrop";
import styles from "./typography-preview.module.css";

interface TypographyPreviewProps {
  display: string;
  interfaceFont: string;
}

export function TypographyPreview({
  display,
  interfaceFont,
}: TypographyPreviewProps) {
  const fonts = {
    "--preview-display": `"${display}", Georgia, serif`,
    "--preview-interface": `"${interfaceFont}", system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <main className={styles.preview} style={fonts}>
      <section
        className={styles.hero}
        data-surface="inverse"
        aria-labelledby="preview-title"
      >
        <SceneBackdrop className={styles.landscape} />
        <div className={styles.scrim} aria-hidden="true" />
        <header className={styles.header}>
          <Link className={styles.wordmark} href="/">
            SSB Diaries
          </Link>
          <nav aria-label="Preview">
            <a className={styles.navLink} href="#the-project">
              The project
            </a>
          </nav>
        </header>
        <div className={styles.content}>
          <PageHeading id="preview-title" className={styles.title}>
            <span>Every Journey</span>
            <span>Has a Story.</span>
          </PageHeading>
          <p className={styles.description}>
            A place for Indian defence aspirants to prepare, reflect, and share
            the journey.
          </p>
          <ActionLink href="#the-project">
            Explore the project <span aria-hidden="true">↓</span>
          </ActionLink>
        </div>
      </section>
      <section
        className={styles.project}
        id="the-project"
        aria-labelledby="project-title"
      >
        <h2 id="project-title">The project</h2>
        <p>
          SSB Diaries is an independent community for people preparing for
          India’s Services Selection Board.
        </p>
      </section>
    </main>
  );
}
