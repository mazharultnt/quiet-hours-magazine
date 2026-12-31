import { Link } from "react-router-dom";
import SafeImage from "./SafeImage.jsx";
import styles from "./Hero.module.css";

/**
 * Hero: ছবি crop হয় না (16:9 ঠিক রাখা), বড় পর্দায় লেখা ছবির খালি বাম পাশে বসে,
 * মোবাইলে ছবির নিচে। Entrance animation শুধু CSS দিয়ে।
 */
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.frame}>
        <SafeImage src="/images/hero.webp" alt="A terracotta cup of coffee, an open notebook and a dried flower in a vase on a paper-colored table" width={1600} height={900} priority className={styles.img} />
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.a1}`}>The winter issue · Demo</p>
          <h1 id="hero-title" className={styles.a2}>Slow weekends, <em>well told.</em></h1>
          <p className={`${styles.lead} ${styles.a3}`}>Stories about bread, quiet streets, small rooms and the lost art of doing less. A made-up magazine for a real practice project.</p>
          <div className={`${styles.actions} ${styles.a4}`}>
            <Link to="/articles" className="btn btn-primary">Read the stories</Link>
            <Link to="/about" className="btn btn-outline">About the magazine</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
