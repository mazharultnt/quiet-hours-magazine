import styles from "./ListingHeader.module.css";

/** category / author / tag পেজের উপরের অংশ: eyebrow, বড় শিরোনাম, বর্ণনা ও ঐচ্ছিক অতিরিক্ত অংশ */
export default function ListingHeader({ eyebrow, title, intro, lead, children }) {
  return (
    <header className={styles.head}>
      <div className={`container ${styles.inner}`}>
        {lead}
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          {intro && <p className={styles.intro}>{intro}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}
