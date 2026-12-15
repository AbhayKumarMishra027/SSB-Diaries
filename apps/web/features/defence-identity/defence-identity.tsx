"use client";

import Link from "next/link";
import { useState } from "react";
import { ActionLink, PageHeading } from "@ssb-diaries/ui";
import { SceneViewport } from "./scene/scene-viewport";
import { serviceViews, views } from "./views";
import type { ServiceView } from "./views";
import styles from "./defence-identity.module.css";

export function DefenceIdentity() {
  const [service, setService] = useState<ServiceView>("army");
  const selected = views[service];

  return (
    <main
      className={styles.preview}
      data-surface="inverse"
      data-service={service}
    >
      <a className={styles.skip} href="#defence-title">
        Skip to the story
      </a>
      <header className={styles.header}>
        <Link
          href="/"
          className={styles.wordmark}
          aria-label="SSB Diaries home"
        >
          SSB <i>Diaries</i>
        </Link>
        <Link className={styles.compare} href="/preview/cinematic">
          Compare cinematic preview <span aria-hidden="true">↗</span>
        </Link>
      </header>
      <section className={styles.hero} aria-labelledby="defence-title">
        <SceneViewport className={styles.scene} service={service} />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.copy}>
          <p className={styles.kicker}>The officer’s journey</p>
          <PageHeading
            className={styles.title}
            id="defence-title"
            tabIndex={-1}
          >
            Every Journey <em>Has a Story.</em>
          </PageHeading>
          <p className={styles.lede}>
            For Indian defence aspirants preparing for the Services Selection
            Board and reflecting on the journey to serve.
          </p>
          <ActionLink href="#service-views" className={styles.explore}>
            Explore the services <span aria-hidden="true">↓</span>
          </ActionLink>
        </div>
        <div
          className={styles.caption}
          id="scene-description"
          aria-live="polite"
        >
          <span>{selected.place}</span>
          <p>{selected.description}</p>
        </div>
      </section>
      <section
        className={styles.serviceStrip}
        id="service-views"
        aria-label="Explore the services"
        tabIndex={-1}
      >
        {serviceViews.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setService(key)}
            aria-pressed={service === key}
            aria-describedby={service === key ? "scene-description" : undefined}
            data-view={key}
          >
            <span className={styles.swatch} aria-hidden="true" />
            <span className={styles.serviceName}>{views[key].name}</span>
            <span className={styles.servicePlace}>{views[key].place}</span>
            <span className={styles.arrow} aria-hidden="true">
              ↗
            </span>
          </button>
        ))}
      </section>
      <footer className={styles.footer}>
        SSB Diaries is an independent platform. It has no affiliation with the
        Indian Armed Forces or the Government of India.
      </footer>
    </main>
  );
}
