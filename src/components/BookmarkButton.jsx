import useReadingList from "../hooks/useReadingList.js";
import styles from "./BookmarkButton.module.css";

/**
 * "Save for later" বাটন। variant: "icon" (কার্ডের উপরে ছোট গোল) | "full" (লেখার পাতায় লেখাসহ)।
 * aria-pressed দিয়ে screen reader কে জানানো হয় বর্তমানে সংরক্ষিত কিনা।
 */
export default function BookmarkButton({ article, variant = "icon" }) {
  const { has, toggle } = useReadingList();
  const saved = has(article.id);
  const label = saved ? "Remove from reading list" : "Save to reading list";

  return (
    <button
      type="button"
      className={`${styles.btn} ${styles[variant]} ${saved ? styles.saved : ""}`}
      aria-pressed={saved}
      aria-label={variant === "icon" ? `${label}: ${article.title}` : undefined}
      onClick={() => toggle(article.id)}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" stroke="currentColor" fill={saved ? "currentColor" : "none"}>
        <path d="M6.5 4h11a1 1 0 011 1v15l-6.5-4-6.5 4V5a1 1 0 011-1z" />
      </svg>
      {variant === "full" && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
