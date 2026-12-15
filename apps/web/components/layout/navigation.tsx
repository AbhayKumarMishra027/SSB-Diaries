import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./navigation.module.css";

export interface NavigationItem {
  label: string;
  href: string;
}

function Links({ items }: { items: readonly NavigationItem[] }) {
  return items.map(({ label, href }) => (
    <Link key={href} href={href}>
      {label}
    </Link>
  ));
}

export function HeritageWordmark() {
  return (
    <span className={styles.wordmark}>
      SSB <i>Diaries</i>
    </span>
  );
}

export function PublicNavigation({
  items,
  trailing,
}: {
  items: readonly NavigationItem[];
  trailing?: ReactNode;
}) {
  return (
    <header className={styles.publicHeader} data-surface="inverse">
      <Link href="/" aria-label="SSB Diaries home">
        <HeritageWordmark />
      </Link>
      <nav aria-label="Public navigation">
        <Links items={items} />
      </nav>
      {trailing && <div className={styles.trailing}>{trailing}</div>}
    </header>
  );
}

export function PublicFooter({ items }: { items: readonly NavigationItem[] }) {
  return (
    <footer className={styles.publicFooter} data-surface="inverse">
      <HeritageWordmark />
      <p>
        SSB Diaries is independent and has no affiliation with the Indian Armed
        Forces or the Government of India.
      </p>
      <nav aria-label="Footer links">
        <Links items={items} />
      </nav>
    </footer>
  );
}

export function WorkspaceFrame({
  items,
  children,
}: {
  items: readonly NavigationItem[];
  children: ReactNode;
}) {
  return (
    <div className={styles.frame}>
      <aside className={styles.sidebar}>
        <strong>Design system</strong>
        <nav aria-label="Workspace sections">
          <Links items={items} />
        </nav>
      </aside>
      <div className={styles.body}>{children}</div>
      <nav className={styles.mobileNav} aria-label="Mobile workspace sections">
        <Links items={items} />
      </nav>
    </div>
  );
}

export function WorkspaceHeader({
  title,
  controls,
}: {
  title: string;
  controls?: ReactNode;
}) {
  return (
    <div className={styles.workspaceHeader}>
      <strong>{title}</strong>
      {controls}
    </div>
  );
}
