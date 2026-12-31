import { Link } from "react-router-dom";
import { categories } from "../data/categories.js";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.logo}>Quiet <em>Hours</em></p>
          <p className={styles.note}>A fictional magazine built as a front-end practice project. All articles, authors and comments are sample content.</p>
        </div>
        <nav aria-label="Sections">
          <p className="eyebrow">Sections</p>
          <ul>
            {categories.map((c) => <li key={c.id}><Link to={`/category/${c.id}`}>{c.name}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <p className="eyebrow">Magazine</p>
          <ul>
            <li><Link to="/articles">All articles</Link></li>
            <li><Link to="/reading-list">Reading list</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
      <p className={styles.bottom}>© 2026 Quiet Hours (Demo). Built with React + Vite. Not a real publication.</p>
    </footer>
  );
}
