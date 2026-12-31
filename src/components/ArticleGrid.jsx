import ArticleCard from "./ArticleCard.jsx";
import Reveal from "./Reveal.jsx";
import styles from "./ArticleGrid.module.css";

/** लेखার grid। খালি হলে বার্তা দেখায়। */
export default function ArticleGrid({ items, emptyText = "No articles here yet." }) {
  if (!items.length) return <p className={styles.empty}>{emptyText}</p>;
  return (
    <div className={styles.grid}>
      {items.map((a, i) => (
        <Reveal key={a.id} delay={(i % 3) * 80}><ArticleCard article={a} as="h2" /></Reveal>
      ))}
    </div>
  );
}
