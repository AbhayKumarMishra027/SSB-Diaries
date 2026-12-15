"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  Avatar,
  Badge,
  Button,
  Choice,
  EmptyState,
  Feedback,
  Field,
  IconButton,
  Input,
  Panel,
  Select,
  Skeleton,
  Textarea,
} from "@ssb-diaries/ui/primitives";
import {
  Disclosure,
  HelpTooltip,
  Overlay,
  Tabs,
} from "@ssb-diaries/ui/interactive";
import styles from "./showcase.module.css";

export function ComponentSamples() {
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [saved, setSaved] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setSaved(Boolean(note.trim()));
  }

  return (
    <section
      id="components"
      className={styles.section}
      aria-labelledby="components-title"
    >
      <header>
        <h2 id="components-title">Components</h2>
        <p>Try the form, keyboard tabs and overlays.</p>
      </header>
      <div className={styles.samplesGrid}>
        <Panel>
          <h3 className={styles.sampleTitle}>Practice note</h3>
          <form className={styles.form} onSubmit={submit} noValidate>
            <Field id="entry-label" label="Session label">
              <Input id="entry-label" placeholder="e.g. Interview reflection" />
            </Field>
            <Field id="entry-category" label="Category">
              <Select id="entry-category" defaultValue="reflection">
                <option value="reflection">Reflection</option>
                <option value="practice">Practice</option>
                <option value="planning">Planning</option>
              </Select>
            </Field>
            <Field
              id="entry-note"
              label="What did you learn?"
              note={
                submitted && !note.trim()
                  ? "Enter a brief reflection."
                  : "The note stays in this preview."
              }
              error={submitted && !note.trim()}
            >
              <Textarea
                id="entry-note"
                aria-describedby="entry-note-note"
                aria-invalid={(submitted && !note.trim()) || undefined}
                value={note}
                onChange={(event) => {
                  setNote(event.target.value);
                  setSaved(false);
                }}
              />
            </Field>
            <Choice type="checkbox" name="review">
              Review the note after the next session
            </Choice>
            <fieldset className={styles.options}>
              <legend>Session focus</legend>
              <Choice
                type="radio"
                name="focus"
                value="individual"
                defaultChecked
              >
                Individual practice
              </Choice>
              <Choice type="radio" name="focus" value="structured">
                Structured mock
              </Choice>
            </fieldset>
            <div className={styles.actions}>
              <Button type="submit">Preview save</Button>
              <Button
                variant="quiet"
                onClick={() => {
                  setNote("");
                  setSubmitted(false);
                  setSaved(false);
                }}
              >
                Clear note
              </Button>
              <HelpTooltip label="About practice notes">
                This example holds the text in memory for the current page.
              </HelpTooltip>
            </div>
            {saved && (
              <Feedback tone="success" title="Preview saved" announce>
                Your reflection is available in the form above.
              </Feedback>
            )}
          </form>
        </Panel>
        <Panel className={styles.interactionPanel}>
          <h3 className={styles.sampleTitle}>Controls and overlays</h3>
          <div className={styles.actions}>
            <Overlay label="Open dialog" title="Review a reflection">
              <p>Read an example before adding to your private Journey Book.</p>
            </Overlay>
            <Overlay
              label="Open drawer"
              title="Session details"
              placement="drawer"
            >
              <p>
                Use this panel for secondary context while keeping the workspace
                in view.
              </p>
            </Overlay>
            <Disclosure label="Quick links">
              <strong>Go to</strong>
              <a href="#foundations">Foundations</a>
              <a href="#states">Feedback states</a>
            </Disclosure>
          </div>
          <div className={styles.actions}>
            <Button disabled>Unavailable action</Button>
            <IconButton
              variant="quiet"
              label="Focus feedback samples"
              onClick={() => document.getElementById("states")?.focus()}
            >
              ↘
            </IconButton>
            <Avatar initials="SD" />
            <Badge>Workspace example</Badge>
          </div>
          <Tabs
            label="Practice formats"
            items={[
              {
                id: "notes",
                label: "Notes",
                content: (
                  <p>Capture a short reflection from a practice session.</p>
                ),
              },
              {
                id: "planner",
                label: "Planner",
                content: (
                  <p>Choose a preparation activity for the coming week.</p>
                ),
              },
              {
                id: "review",
                label: "Review",
                content: (
                  <p>Revisit feedback and identify an area to improve.</p>
                ),
              },
            ]}
          />
        </Panel>
      </div>
    </section>
  );
}

export function WorkspaceSample() {
  return (
    <section
      id="workspace"
      className={styles.section}
      aria-labelledby="workspace-title"
    >
      <header>
        <h2 id="workspace-title">Workspace</h2>
        <p>Example layouts for daily preparation and private reflection.</p>
      </header>
      <div className={styles.samplesGrid}>
        <Panel>
          <Badge>Planner example</Badge>
          <h3 className={styles.sampleTitle}>Make time to prepare</h3>
          <ul className={styles.planner}>
            <li>
              <span>Individual practice</span>
              <strong>PPDT reflection</strong>
            </li>
            <li>
              <span>Interview preparation</span>
              <strong>Review your personal story</strong>
            </li>
            <li>
              <span>Weekly review</span>
              <strong>Choose the next focus</strong>
            </li>
          </ul>
        </Panel>
        <Panel>
          <Badge>Journey Book example</Badge>
          <h3 className={styles.sampleTitle}>Keep a written record</h3>
          <EmptyState title="No reflections in this example">
            <p>
              A private diary can hold thoughts before and after an attempt.
            </p>
          </EmptyState>
        </Panel>
      </div>
    </section>
  );
}

export function StateSamples() {
  return (
    <section
      id="states"
      tabIndex={-1}
      className={styles.section}
      aria-labelledby="states-title"
    >
      <header>
        <h2 id="states-title">Feedback states</h2>
        <p>Labels and messages convey the state alongside colour.</p>
      </header>
      <div className={styles.states}>
        <Feedback tone="success" title="Reflection saved">
          Your changes are recorded.
        </Feedback>
        <Feedback tone="error" title="Could not save">
          Check the entry and try again.
        </Feedback>
        <Feedback tone="warning" title="Source review needed">
          Check the official notice before planning an attempt.
        </Feedback>
        <Feedback tone="info" title="Session update">
          Changes to a practice session appear here.
        </Feedback>
        <EmptyState title="No opportunities saved">
          <p>Saved entries belong in the Navigator.</p>
        </EmptyState>
        <Panel>
          <div className={styles.loading} role="status">
            <span>Loading preparation history</span>
            <Skeleton width="70%" />
            <Skeleton width="94%" />
          </div>
        </Panel>
      </div>
    </section>
  );
}
