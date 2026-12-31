import { Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard.jsx";
import Hero from "../components/Hero.jsx";
import Reveal from "../components/Reveal.jsx";
import SafeImage from "../components/SafeImage.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { articles, byNewest, featuredIds } from "../data/articles.js";
import { categories } from "../data/categories.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import styles from "./Home.module.css";

export default function Home() {
  useDocumentTitle("");
  const [lead, ...side] = featuredIds.map((id) => articles.find((a) => a.id === id));
  const latest = byNewest.filter((a) => !featuredIds.includes(a.id));

  return (
    <>
      <Hero />

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Featured" title="This week's reading" />
          </Reveal>
          <div className={styles.featured}>
            <Reveal><ArticleCard article={lead} variant="lead" as="h3" /></Reveal>
            <div className={styles.side}>
              {side.map((a, i) => (
                <Reveal key={a.id} delay={(i + 1) * 100}><ArticleCard article={a} variant="row" as="h3" /></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Sections">
        <div className="container">
          <ul className={styles.cats}>
            {categories.map((c, i) => {
              const count = articles.filter((a) => a.category === c.id).length;
              return (
                <li key={c.id}>
                  <Reveal delay={i * 80}>
                    <Link to={`/category/${c.id}`} className={styles.cat}>
                      <span className={styles.catNum}>0{i + 1}</span>
                      <h3>{c.name}</h3>
                      <p>{c.blurb}</p>
                      <span className={styles.catCount}>{count} stories →</span>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="latest-title">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow="Latest" title="More from the issue" action={<Link to="/articles" className="btn btn-outline">All articles</Link>} />
          </Reveal>
          <div className={styles.grid}>
            {latest.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) * 90}><ArticleCard article={a} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className={`container ${styles.note}`}>
          <Reveal>
            <SafeImage src="/images/about.webp" alt="A writer's desk with a notebook, a pencil, a terracotta mug and a small lamp" width={1200} height={800} className={styles.noteImg} />
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">From the (imaginary) editor</p>
            <h2 className={styles.noteTitle}>We publish less, on purpose.</h2>
            <p className={styles.noteText}>Quiet Hours is not a real magazine. It is a practice project: a place to learn routing, filtering, reading layouts and accessible design, using sample stories about slow living.</p>
            <Link to="/about" className="btn btn-primary">About this project</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
