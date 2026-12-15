"use client";

import Link from "next/link";
import { useState } from "react";
import { ActionLink, PageHeading } from "@ssb-diaries/ui";
import { PhotoCredit, DefencePhoto } from "./photography";
import { serviceOrder, services } from "./services";
import type { Service } from "./services";
import { PhotoViewport } from "./scene/photo-viewport";
import styles from "./authentic-defence.module.css";

export function AuthenticDefence() {
  const [service, setService] = useState<Service>("army");
  const active = services[service];

  return (
    <main
      className={styles.preview}
      data-surface="inverse"
      data-service={service}
    >
      <a className={styles.skip} href="#authentic-title">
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
        <Link href="/preview/defence-identity" className={styles.compare}>
          Compare defence identity <span aria-hidden="true">↗</span>
        </Link>
      </header>
      <section className={styles.hero} aria-labelledby="authentic-title">
        <PhotoViewport service={service} className={styles.stage} />
        <div className={styles.veil} aria-hidden="true" />
        <div className={styles.copy}>
          <p className={styles.kicker}>The officer’s journey</p>
          <PageHeading
            id="authentic-title"
            tabIndex={-1}
            className={styles.title}
          >
            Every Journey <em>Has a Story.</em>
          </PageHeading>
          <p className={styles.lede}>
            For Indian defence aspirants preparing for the Services Selection
            Board and reflecting on the journey to serve.
          </p>
          <ActionLink href="#authentic-services" className={styles.explore}>
            Explore the services <span aria-hidden="true">↓</span>
          </ActionLink>
        </div>
        <div
          className={styles.photoLabel}
          aria-live="polite"
          id="authentic-photo-credit"
        >
          <p>{active.hero.subject}</p>
          <p>
            <PhotoCredit photo={active.hero} />
          </p>
        </div>
      </section>
      <section
        id="authentic-services"
        className={styles.services}
        aria-label="Explore the services"
        tabIndex={-1}
      >
        {serviceOrder.map((key) => (
          <button
            type="button"
            data-view={key}
            key={key}
            aria-pressed={service === key}
            onClick={() => setService(key)}
          >
            <span className={styles.swatch} aria-hidden="true" />
            <strong>{services[key].name}</strong>
            <span className={styles.theme}>{services[key].theme}</span>
          </button>
        ))}
      </section>
      <section
        className={styles.archive}
        aria-labelledby="photo-archive-heading"
        data-surface="paper"
      >
        <header>
          <h2 id="photo-archive-heading">Through the lens</h2>
          <p>{active.name} photography</p>
        </header>
        <div className={styles.gallery}>
          {active.archive.map((photo) => (
            <figure key={photo.id}>
              <DefencePhoto
                photo={photo}
                sizes="(max-width: 41rem) 92vw, (max-width: 65rem) 45vw, 29vw"
              />
              <figcaption>
                <strong>{photo.subject}</strong>
                <span>
                  <PhotoCredit photo={photo} />
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <footer className={styles.footer}>
        <p>
          SSB Diaries is independent and has no affiliation with the Indian
          Armed Forces or the Government of India.
        </p>
        <p>
          The appearance of U.S. Department of War (DoW) visual information does
          not imply or constitute DoW endorsement.
        </p>
      </footer>
    </main>
  );
}
