"use client";

import Image from "next/image";
import { Container } from "@ssb-diaries/ui/primitives";
import {
  PublicFooter,
  PublicNavigation,
  WorkspaceFrame,
  WorkspaceHeader,
} from "@/components/layout/navigation";
import { photos } from "@/features/authentic-defence/photo-manifest";
import { Foundations } from "./foundations";
import { ComponentSamples, StateSamples, WorkspaceSample } from "./samples";
import { setPreviewTheme, usePreviewTheme } from "./theme";
import type { Theme } from "./theme";
import styles from "./showcase.module.css";

const sections = [
  { label: "Foundations", href: "#foundations" },
  { label: "Components", href: "#components" },
  { label: "Workspace", href: "#workspace" },
  { label: "States", href: "#states" },
];

export function DesignSystem() {
  const theme = usePreviewTheme();
  const photo = photos["sudan-block"];

  return (
    <div className="ssb-theme" data-theme={theme}>
      <a href="#showcase-main" className={styles.skip}>
        Skip to the design system
      </a>
      <PublicNavigation
        items={[
          { label: "Foundations", href: "#foundations" },
          { label: "Workspace", href: "#workspace" },
        ]}
      />
      <WorkspaceFrame items={sections}>
        <WorkspaceHeader
          title="Design system preview"
          controls={
            <label className={styles.themeControl}>
              Theme
              <select
                value={theme}
                onChange={(event) =>
                  setPreviewTheme(event.target.value as Theme)
                }
                aria-label="Theme"
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
          }
        />
        <main id="showcase-main" tabIndex={-1}>
          <Container className={styles.content}>
            <section className={styles.hero} aria-labelledby="showcase-title">
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>SSB Diaries Design System</p>
                <h1 id="showcase-title">
                  Earth <em>&amp; Honour.</em>
                </h1>
                <p>Every Journey Has a Story.</p>
                <a className={styles.heroLink} href="#foundations">
                  Explore the foundations <span aria-hidden="true">↓</span>
                </a>
              </div>
              <figure>
                <Image
                  unoptimized
                  src={photo.variants[0].path}
                  alt="Sudan Block at the National Defence Academy"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 40rem) 100vw, 38vw"
                />
                <figcaption>
                  Sudan Block, NDA · <a href={photo.source}>{photo.author}</a> ·{" "}
                  <a href={photo.licence.url}>CC BY-SA 4.0</a>
                </figcaption>
              </figure>
            </section>
            <Foundations />
            <ComponentSamples />
            <WorkspaceSample />
            <StateSamples />
          </Container>
        </main>
      </WorkspaceFrame>
      <PublicFooter
        items={[{ label: "Back to foundations", href: "#foundations" }]}
      />
    </div>
  );
}
