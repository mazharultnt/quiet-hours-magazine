import styles from "./SectionHeading.module.css";

export default function SectionHeading({ eyebrow, title, intro, action }) {
  return (
    <div className={styles.wrap}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={styles.title}>{title}</h2>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}
