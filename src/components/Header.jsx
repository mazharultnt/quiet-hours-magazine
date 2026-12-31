import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import useReadingList from "../hooks/useReadingList.js";
import { categories } from "../data/categories.js";
import styles from "./Header.module.css";

/**
 * দুই অংশ:
 * ১) Masthead: বড় পর্দায় ম্যাগাজিনের নাম (স্ক্রলে উপরে থেকে যায়)
 * ২) Bar: sticky নেভিগেশন; মোবাইলে লোগো + মেনু বাটন
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape চাপলে মেনু বন্ধ
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const { count: saved } = useReadingList();
  const close = () => setOpen(false);
  const linkClass = ({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link);

  return (
    <>
      <header className={styles.masthead}>
        <p className={styles.issue}>Issue 01 · Winter 2026 · Demo</p>
        <Link to="/" className={styles.logo}>Quiet <em>Hours</em></Link>
        <p className={styles.tagline}>A magazine for slow weekends</p>
      </header>

      <div className={`${styles.bar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.barInner}`}>
          <Link to="/" className={`${styles.smallLogo} ${scrolled ? styles.showLogo : ""}`} onClick={close}>Quiet <em>Hours</em></Link>

          <nav id="main-nav" aria-label="Main" className={`${styles.nav} ${open ? styles.open : ""}`}>
            <ul>
              {categories.map((c) => (
                <li key={c.id}>
                  <NavLink to={`/category/${c.id}`} className={linkClass} onClick={close}>{c.name}</NavLink>
                </li>
              ))}
              <li className={styles.divider} aria-hidden="true" />
              <li><NavLink to="/articles" end className={linkClass} onClick={close}>All articles</NavLink></li>
              <li>
                <NavLink to="/reading-list" className={linkClass} onClick={close}>
                  Saved{saved > 0 && <span className={styles.badge} aria-label={`, ${saved} saved`}>{saved}</span>}
                </NavLink>
              </li>
              <li><NavLink to="/about" className={linkClass} onClick={close}>About</NavLink></li>
              <li><NavLink to="/contact" className={linkClass} onClick={close}>Contact</NavLink></li>
            </ul>
          </nav>

          <button type="button" className={styles.burger} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
            <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
            <span className={styles.bars} aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
