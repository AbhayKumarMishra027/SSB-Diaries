"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Button, IconButton } from "./primitives";

export function Overlay({
  label,
  title,
  children,
  placement = "dialog",
}: {
  label: string;
  title: string;
  children: ReactNode;
  placement?: "dialog" | "drawer";
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  return (
    <>
      <Button variant="secondary" onClick={() => dialog.current?.showModal()}>
        {label}
      </Button>
      <dialog
        ref={dialog}
        className="ssb-dialog"
        data-placement={placement}
        aria-labelledby={id}
      >
        <h3 id={id}>{title}</h3>
        {children}
        <form method="dialog">
          <Button type="submit" variant="secondary">
            Close
          </Button>
        </form>
      </dialog>
    </>
  );
}

export function Disclosure({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <>
      <Button variant="secondary" popoverTarget={id}>
        {label}
      </Button>
      <div id={id} popover="auto" className="ssb-popover" aria-label={label}>
        {children}
      </div>
    </>
  );
}

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({
  label,
  items,
}: {
  label: string;
  items: readonly [Tab, ...Tab[]];
}) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = {
      ArrowRight: (index + 1) % items.length,
      ArrowLeft: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="ssb-tabs">
      <div role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${id}-tab-${item.id}`}
            aria-controls={`${id}-panel-${item.id}`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          tabIndex={0}
          id={`${id}-panel-${item.id}`}
          aria-labelledby={`${id}-tab-${item.id}`}
          hidden={index !== selected}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export function HelpTooltip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <span
      className="ssb-tooltip"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <IconButton
        label={label}
        variant="secondary"
        aria-describedby={id}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setVisible(false);
        }}
        onClick={() => setVisible(true)}
      >
        ?
      </IconButton>
      <span role="tooltip" id={id} hidden={!visible}>
        {children}
      </span>
    </span>
  );
}
