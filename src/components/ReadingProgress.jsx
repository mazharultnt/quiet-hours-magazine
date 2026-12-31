import { useEffect, useRef } from "react";
import styles from "./ReadingProgress.module.css";

/**
 * লেখা কতটুকু পড়া হলো তা পাতার উপরে সরু রেখায় দেখায়।
 * targetRef = যে অংশের (লেখার body) অগ্রগতি মাপা হবে।
 * ref দিয়ে সরাসরি style বদলানো হয়, তাই স্ক্রলের সময় React আবার render করে না।
 */
export default function ReadingProgress({ targetRef }) {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const target = targetRef.current;
      const bar = barRef.current;
      if (!target || !bar) return;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6; // শেষ লাইন পড়া হলেই ১০০%
      const done = Math.min(1, Math.max(0, total > 0 ? -rect.top / total : 0));
      bar.style.transform = `scaleX(${done})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetRef]);

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={barRef} className={styles.bar} />
    </div>
  );
}
