import { Link } from "react-router-dom";
import styles from "./ChipLinks.module.css";

/** pill আকারের link এর সারি: items = [{ to, label, count?, current? }] */
export default function ChipLinks({ items, label }) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((i) => (
        <li key={i.to}>
          <Link to={i.to} className={styles.chip} aria-current={i.current ? "page" : undefined}>
            {i.label}{i.count != null && <span className={styles.count}>{i.count}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
