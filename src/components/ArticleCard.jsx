import { Link } from "react-router-dom";
import { getAuthor } from "../data/authors.js";
import { getCategory } from "../data/categories.js";
import { formatDate } from "../lib/format.js";
import BookmarkButton from "./BookmarkButton.jsx";
import SafeImage from "./SafeImage.jsx";
import styles from "./ArticleCard.module.css";

/**
 * একটি লেখার কার্ড। variant:
 *  - "lead": বড় (Home এর প্রধান লেখা)
 *  - "grid": ছবি উপরে, লেখা নিচে (সাধারণ)
 *  - "row": ছোট ছবি বামে, লেখা ডানে (পাশের তালিকা)
 * পুরো কার্ড একটাই link, তাই ভেতরে আর কোনো link নেই।
 */
export default function ArticleCard({ article, variant = "grid", as: Heading = "h3" }) {
  const category = getCategory(article.category);
  const author = getAuthor(article.authorId);
  const big = variant === "lead";

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <Link to={`/article/${article.slug}`} className={styles.link}>
        <div className={styles.media}>
          <SafeImage src={article.image} alt={article.imageAlt} width={1200} height={800} className={styles.img} priority={big} />
        </div>
        <div className={styles.body}>
          <p className={styles.cat}>{category?.name}</p>
          <Heading className={styles.title}>{article.title}</Heading>
          <p className={styles.excerpt}>{article.excerpt}</p>
          <p className={styles.meta}>
            {author?.name} · {article.readMinutes} min read{variant === "lead" && <> · {formatDate(article.date)}</>}
          </p>
        </div>
      </Link>
      {/* বাটনটি Link এর বাইরে রাখা হয়েছে (link এর ভেতরে button বসানো ঠিক নয়) */}
      <div className={styles.save}><BookmarkButton article={article} /></div>
    </article>
  );
}
