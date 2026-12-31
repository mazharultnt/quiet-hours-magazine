import { useMemo, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import ArticleCard from "../components/ArticleCard.jsx";
import BookmarkButton from "../components/BookmarkButton.jsx";
import CopyLinkButton from "../components/CopyLinkButton.jsx";
import ReadingProgress from "../components/ReadingProgress.jsx";
import Reveal from "../components/Reveal.jsx";
import SafeImage from "../components/SafeImage.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import TableOfContents from "../components/TableOfContents.jsx";
import { getArticle } from "../data/articles.js";
import { getAuthor } from "../data/authors.js";
import { getCategory } from "../data/categories.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { formatDate, initials } from "../lib/format.js";
import { parseBody } from "../lib/readingTime.js";
import { tagSlug } from "../lib/queries.js";
import { relatedArticles } from "../lib/related.js";
import NotFound from "./NotFound.jsx";
import styles from "./Article.module.css";

/**
 * লেখার পাতা: শিরোনাম, byline, ছবি, পূর্ণ লেখা, সূচিপত্র, reading progress,
 * link কপি, লেখকের পরিচয়, tag ও সম্পর্কিত লেখা।
 */
export default function Article() {
  const { slug } = useParams();
  const article = getArticle(slug);
  const bodyRef = useRef(null);
  useDocumentTitle(article?.title ?? "Not found");

  const blocks = useMemo(() => (article ? parseBody(article.body) : []), [article]);
  const headings = blocks.filter((b) => b.type === "h2");
  const related = useMemo(() => (article ? relatedArticles(article) : []), [article]);

  if (!article) return <NotFound />;

  const author = getAuthor(article.authorId);
  const category = getCategory(article.category);
  const firstP = blocks.find((b) => b.type === "p")?.key;

  return (
    <>
      <ReadingProgress targetRef={bodyRef} />
      <article className="section" style={{ paddingTop: "clamp(32px, 5vw, 56px)", paddingBottom: "clamp(40px, 6vw, 72px)" }}>
        <div className={`container ${styles.wrap}`}>
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link to="/articles">All articles</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/category/${article.category}`}>{category?.name}</Link>
          </nav>
          <h1 className={styles.title}>{article.title}</h1>
          <p className={styles.excerpt}>{article.excerpt}</p>
          <div className={styles.byline}>
            <span className={styles.avatar} aria-hidden="true">{initials(author.name)}</span>
            <p><strong><Link to={`/author/${author.id}`} className={styles.authorLink}>{author.name}</Link></strong><br /><span>{formatDate(article.date)} · {article.readMinutes} min read</span></p>
            <div className={styles.share}><BookmarkButton article={article} variant="full" /><CopyLinkButton /></div>
          </div>
        </div>

        <div className={`container ${styles.coverWrap}`}>
          <SafeImage src={article.image} alt={article.imageAlt} width={1200} height={800} priority className={styles.cover} />
        </div>

        <div className={`container ${styles.layout}`}>
          <aside className={styles.side}>
            <div className={styles.sticky}><TableOfContents items={headings} /></div>
          </aside>

          <div ref={bodyRef} className={styles.body}>
            {blocks.map((b) => {
              if (b.type === "h2") return <h2 key={b.key} id={b.id} className={styles.h2}>{b.text}</h2>;
              if (b.type === "quote") return <blockquote key={b.key} className={styles.quote}>{b.text}</blockquote>;
              return <p key={b.key} className={b.key === firstP ? styles.lead : undefined}>{b.text}</p>;
            })}

            <ul className={styles.tags} aria-label="Tags">
              {article.tags.map((t) => (
                <li key={t}><Link to={`/tag/${tagSlug(t)}`}>#{t}</Link></li>
              ))}
            </ul>

            <div className={styles.author}>
              <span className={styles.avatarLg} aria-hidden="true">{initials(author.name)}</span>
              <div>
                <p className={styles.authorName}><Link to={`/author/${author.id}`} className={styles.authorLink}>{author.name}</Link> <span>· {author.role}</span></p>
                <p>{author.bio}</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section section-alt" aria-label="Related articles">
        <div className="container">
          <SectionHeading eyebrow="Keep reading" title="You might also like" />
          <div className={styles.related}>
            {related.map((a, i) => (
              <Reveal key={a.id} delay={i * 90}><ArticleCard article={a} as="h3" /></Reveal>
            ))}
          </div>
          <p className={styles.back}><Link to="/articles" className="btn btn-outline">← Back to all articles</Link></p>
        </div>
      </section>
    </>
  );
}
