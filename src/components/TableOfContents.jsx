import { useEffect, useState } from "react";
import styles from "./TableOfContents.module.css";

/**
 * সূচিপত্র: উপশিরোনামে ক্লিক করলে সেখানে স্ক্রল করে।
 * পড়ার সময় বর্তমান অংশটি highlight হয় (IntersectionObserver)।
 * বড় পর্দায় খোলা ও পাশে আটকে থাকে (sticky), মোবাইলে বন্ধ অবস্থায় শুরু হয়।
 */
export default function TableOfContents({ items }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [open, setOpen] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 1100px)").matches);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!headings.length || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-15% 0px -75% 0px" }
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary className={styles.summary}>In this article</summary>
        <ol className={styles.list}>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`${styles.link} ${active === item.id ? styles.active : ""}`}
                aria-current={active === item.id ? "location" : undefined}
                onClick={(e) => {
                  // BrowserRouter এ #link কে router এর হাতে না দিয়ে নিজে স্ক্রল করি, URL পরিষ্কার থাকে
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  setActive(item.id);
                }}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
