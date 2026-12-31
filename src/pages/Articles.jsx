import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ArticleCard from "../components/ArticleCard.jsx";
import { categories } from "../data/categories.js";
import { articles } from "../data/articles.js";
import { filterArticles, PAGE_SIZE, sortOptions } from "../lib/filterArticles.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import styles from "./Articles.module.css";

/**
 * Articles পেজ: search, category filter, sort ও "load more"।
 * সব অবস্থা URL এ থাকে (?q=coffee&category=food&sort=short&shown=12),
 * তাই link share করা যায়, refresh করলে ও back বাটনে একই অবস্থা ফেরে।
 */
export default function Articles() {
  const [params, setParams] = useSearchParams();

  const q = params.get("q") || "";
  const category = categories.some((c) => c.id === params.get("category")) ? params.get("category") : "";
  const sort = sortOptions.some((s) => s.id === params.get("sort")) ? params.get("sort") : "newest";
  const shownParam = parseInt(params.get("shown"), 10);
  const shown = Number.isFinite(shownParam) && shownParam >= PAGE_SIZE ? shownParam : PAGE_SIZE;

  const categoryName = categories.find((c) => c.id === category)?.name;
  useDocumentTitle(categoryName ? `${categoryName} articles` : "All articles");

  // URL আপডেট করার একটি সাধারণ ফাংশন। খালি/default মান URL থেকে বাদ যায়।
  // filter বদলালে "shown" রিসেট হয় (আবার প্রথম পাতা থেকে শুরু)।
  const update = (changes, { keepShown = false, replace = false } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (!value || value === "newest" && key === "sort") next.delete(key);
      else next.set(key, value);
    });
    if (!keepShown) next.delete("shown");
    setParams(next, { replace });
  };

  // search বক্স: টাইপ করার সময় local state, একটু থেমে URL এ যায় (debounce)
  const [text, setText] = useState(q);
  const [lastQ, setLastQ] = useState(q);
  if (q !== lastQ) { // URL বাইরে থেকে বদলালে (back বাটন, Clear all) বক্স মিলিয়ে নেয়
    setLastQ(q);
    setText(q);
  }
  useEffect(() => {
    if (text.trim() === q.trim()) return undefined;
    const id = setTimeout(() => {
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        if (text.trim()) next.set("q", text.trim()); else next.delete("q");
        next.delete("shown");
        return next;
      }, { replace: true });
    }, 250);
    return () => clearTimeout(id);
  }, [text, q, setParams]);

  const results = filterArticles({ q, category, sort });
  const visible = results.slice(0, shown);
  const remaining = results.length - visible.length;
  const hasFilters = Boolean(q || category || sort !== "newest");

  const clearAll = () => {
    setText("");
    setParams({});
  };

  return (
    <section className="section" style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
      <div className="container">
        <p className="eyebrow">The archive</p>
        <h1 className={styles.title}>All articles</h1>
        <p className={styles.sub}>{articles.length} sample stories. Search, filter by topic, or change the order.</p>

        <form className={styles.tools} role="search" onSubmit={(e) => { e.preventDefault(); update({ q: text.trim() }); }}>
          <div className={styles.searchWrap}>
            <label htmlFor="article-search" className="visually-hidden">Search articles</label>
            <svg className={styles.searchIcon} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              id="article-search"
              type="search"
              className={styles.search}
              placeholder="Search titles, topics, authors…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className={styles.sortWrap}>
            <label htmlFor="article-sort" className={styles.sortLabel}>Sort by</label>
            <select id="article-sort" className={styles.select} value={sort} onChange={(e) => update({ sort: e.target.value })}>
              {sortOptions.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </form>

        <div className={styles.chips} role="group" aria-label="Filter by category">
          <button type="button" className={styles.chip} aria-pressed={!category} onClick={() => update({ category: "" })}>
            All
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" className={styles.chip} aria-pressed={category === c.id} onClick={() => update({ category: c.id })}>
              {c.name}
            </button>
          ))}
        </div>

        <div className={styles.status}>
          {/* aria-live: screen reader এ ফলাফলের সংখ্যা পড়ে শোনায় */}
          <p role="status" aria-live="polite" className={styles.count}>
            {results.length === 0
              ? "No articles found"
              : `Showing ${visible.length} of ${results.length} ${results.length === 1 ? "article" : "articles"}`}
            {q && <> for “{q}”</>}
          </p>
          {hasFilters && (
            <button type="button" className={styles.clear} onClick={clearAll}>Clear all</button>
          )}
        </div>

        {results.length > 0 ? (
          <>
            <div className={styles.grid}>
              {visible.map((a) => <ArticleCard key={a.id} article={a} as="h2" />)}
            </div>
            {remaining > 0 && (
              <div className={styles.more}>
                <button type="button" className="btn btn-outline" onClick={() => update({ shown: String(shown + PAGE_SIZE) }, { keepShown: true, replace: true })}>
                  Load {Math.min(PAGE_SIZE, remaining)} more
                </button>
                <p className={styles.moreNote}>{remaining} more {remaining === 1 ? "article" : "articles"} waiting</p>
              </div>
            )}
          </>
        ) : (
          <div className={styles.empty}>
            <h2>Nothing matches that search</h2>
            <p>Try a shorter word, such as “coffee”, “plants” or “travel”, or look at everything.</p>
            <button type="button" className="btn btn-primary" onClick={clearAll}>Show all articles</button>
          </div>
        )}
      </div>
    </section>
  );
}
