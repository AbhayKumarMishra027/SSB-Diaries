import { ActionLink } from "@ssb-diaries/ui";
import Image from "next/image";
import styles from "./chapters.module.css";

const academies = [
  ["NDA", "National Defence Academy", "Khadakwasla"],
  ["IMA", "Indian Military Academy", "Dehradun"],
  ["AFA", "Air Force Academy", "Dundigal"],
  ["OTA", "Officers Training Academy", "Chennai"],
  ["INA", "Indian Naval Academy", "Ezhimala"],
];

const services = [
  [
    "land",
    "Land",
    "Indian Army",
    "Service on the ground calls for resolve, adaptability, and trust in the people beside you.",
  ],
  [
    "sky",
    "Sky",
    "Indian Air Force",
    "Service in the air puts a premium on precision, judgement, and composure.",
  ],
  [
    "sea",
    "Sea",
    "Indian Navy",
    "Service at sea asks you to work as one crew, often far from home.",
  ],
];

export function CallingChapter() {
  return (
    <section
      id="calling"
      className={styles.calling}
      aria-labelledby="calling-title"
    >
      <header>
        <ChapterLabel number="02">The Calling</ChapterLabel>
        <h2 id="calling-title">
          Three services.
          <br />
          <em>One calling.</em>
        </h2>
      </header>
      <ol className={styles.services}>
        {services.map(([beat, domain, name, copy]) => (
          <li key={beat} data-scene-beat={beat} className={styles[beat]}>
            <span>{domain}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function NarrativeChapters() {
  return (
    <>
      <section
        id="academies"
        className={styles.academies}
        aria-labelledby="academies-title"
      >
        <header data-reveal>
          <ChapterLabel number="03">Where Leaders Are Made</ChapterLabel>
          <h2 id="academies-title">
            Know your <em>academy.</em>
          </h2>
          <p>
            Five academies, five distinct training traditions. Start with the
            names and places behind them. Interactive academy exploration is
            planned.
          </p>
        </header>
        <ul
          aria-label="Featured training academies"
          className={styles.academyList}
        >
          {academies.map(([short, name, location]) => (
            <li key={short}>
              <span className={styles.academyCode}>{short}</span>
              <span>{name}</span>
              <span className={styles.location}>{location}</span>
            </li>
          ))}
        </ul>
      </section>
      <section
        id="community"
        className={styles.stories}
        aria-labelledby="stories-title"
      >
        <div className={styles.storyPhoto}>
          <Image
            src="/images/landing/field-notes.webp"
            alt="Hands writing in an open notebook by a window"
            width={900}
            height={1125}
            unoptimized
          />
        </div>
        <div className={styles.storyCopy} data-reveal>
          <ChapterLabel number="04">Every Story Matters</ChapterLabel>
          <h2 id="stories-title">
            There’s more to the journey than <em>the result.</em>
          </h2>
          <p>
            The interview that went differently than you hoped. The small
            breakthrough nobody saw. The friend who kept you going. Those are
            part of the story too.
          </p>
          <p>
            SSB Diaries is being built for both sides of that experience. Share
            what you learn with other aspirants, or keep the parts you want to
            reflect on in a private diary.
          </p>
        </div>
      </section>
      <section
        id="prepare"
        className={styles.preparation}
        aria-labelledby="prepare-title"
      >
        <header data-reveal>
          <ChapterLabel number="05">Prepare With Purpose</ChapterLabel>
          <h2 id="prepare-title">
            Build a practice <em>you can keep.</em>
          </h2>
          <p>
            The planned Digital SSB Centre brings practice, reflection, and
            personal progress into one place so you can give each preparation
            session a purpose.
          </p>
        </header>
        <aside
          className={styles.practiceBrief}
          aria-label="Concept preview for the Digital SSB Centre"
        >
          <p className={styles.label}>Digital SSB Centre · Concept preview</p>
          <ol>
            <li>
              <strong>Practise</strong>
              <span>Work through a focused prompt or interview exercise.</span>
            </li>
            <li>
              <strong>Reflect</strong>
              <span>Write down what changed and what still needs work.</span>
            </li>
            <li>
              <strong>Track progress</strong>
              <span>Decide what you’ll practise next.</span>
            </li>
          </ol>
        </aside>
      </section>
      <section
        id="journey"
        className={styles.closing}
        data-surface="inverse"
        aria-labelledby="journey-title"
      >
        <div className={styles.closingCopy} data-reveal>
          <ChapterLabel number="06">Your Journey Begins</ChapterLabel>
          <h2 id="journey-title">
            The next step <em>is yours.</em>
          </h2>
          <p>
            Start by getting to know the places where the journey can take you.
          </p>
          <ActionLink href="#academies">
            Discover the academies <span aria-hidden="true">↗</span>
          </ActionLink>
        </div>
      </section>
    </>
  );
}

function ChapterLabel({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <p className={styles.label}>
      {number} <span>{children}</span>
    </p>
  );
}
