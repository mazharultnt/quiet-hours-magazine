import { useState } from "react";
import { Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard.jsx";
import ListingHeader from "../components/ListingHeader.jsx";
import useReadingList from "../hooks/useReadingList.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { getArticleById } from "../data/articles.js";
import styles from "./ReadingList.module.css";

/** /reading-list: bookmark করা লেখা। এই browser এর localStorage এ থাকে, কোনো account লাগে না */
export default function ReadingList() {
  useDocumentTitle("Reading list");
  const { ids, count, remove, clear } = useReadingList();
  const [confirming, setConfirming] = useState(false);
  const items = ids.map(getArticleById).filter(Boolean);
  const totalMinutes = items.reduce((sum, a) => sum + a.readMinutes, 0);

  return (
    <>
      <ListingHeader
        eyebrow="Saved for later"
        title="Reading list"
        intro="Stories you saved to read when you have a quiet moment. They are kept in this browser only."
      />
      <section className="section" style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
        <div className="container">
          {count === 0 ? (
            <div className={styles.empty}>
              <h2>Your list is empty</h2>
              <p>Tap the bookmark on any story to keep it here for later.</p>
              <Link to="/articles" className="btn btn-primary">Browse articles</Link>
            </div>
          ) : (
            <>
              <div className={styles.bar}>
                <p role="status" aria-live="polite" className={styles.count}>
                  {count} saved {count === 1 ? "story" : "stories"} · about {totalMinutes} min of reading
                </p>
                {confirming ? (
                  <span className={styles.confirm}>
                    Remove all?
                    <button type="button" className={styles.danger} onClick={() => { clear(); setConfirming(false); }}>Yes, clear</button>
                    <button type="button" className={styles.link} onClick={() => setConfirming(false)}>Cancel</button>
                  </span>
                ) : (
                  <button type="button" className={styles.link} onClick={() => setConfirming(true)}>Clear all</button>
                )}
              </div>
              <ul className={styles.list}>
                {items.map((a) => (
                  <li key={a.id} className={styles.item}>
                    <ArticleCard article={a} variant="row" as="h2" />
                    <button type="button" className={styles.remove} onClick={() => remove(a.id)} aria-label={`Remove from reading list: ${a.title}`}>Remove</button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
