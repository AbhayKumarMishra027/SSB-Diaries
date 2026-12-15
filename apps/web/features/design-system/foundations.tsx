import { Badge } from "@ssb-diaries/ui/primitives";
import styles from "./showcase.module.css";

const palette = [
  ["Sandstone", "#EDE5D7"],
  ["Charcoal", "#302F29"],
  ["Bronze", "#8B7653"],
  ["Olive", "#656C52"],
  ["Stone", "#B8AA95"],
] as const;

export function Foundations() {
  return (
    <section
      id="foundations"
      className={styles.section}
      aria-labelledby="foundations-title"
    >
      <header>
        <h2 id="foundations-title">Foundations</h2>
        <p>Editorial typography, grounded colours and service accents.</p>
      </header>
      <div className={styles.palette}>
        {palette.map(([label, color]) => (
          <div key={color}>
            <span style={{ backgroundColor: color }} aria-hidden="true" />
            <strong>{label}</strong>
            <code>{color}</code>
          </div>
        ))}
      </div>
      <div className={styles.foundationGrid}>
        <div className={styles.typeSpecimen}>
          <span>Display · Cormorant Garamond</span>
          <p>Prepare with purpose.</p>
          <span>Interface · Inter</span>
          <p>Plan your next session and record what you learned.</p>
        </div>
        <div className={styles.accentSpecimen}>
          <h3>Service accents</h3>
          <div>
            <Badge service="army">Army</Badge>
            <code>#52634A</code>
          </div>
          <div>
            <Badge service="air">Air Force</Badge>
            <code>#527B96</code>
          </div>
          <div>
            <Badge service="navy">Navy</Badge>
            <code>#193A59</code>
          </div>
        </div>
      </div>
    </section>
  );
}
