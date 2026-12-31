import { useEffect, useRef, useState } from "react";

/** স্ক্রল করে সামনে এলে ধীরে নিচ থেকে উঠে আসে (IntersectionObserver) */
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  // পুরোনো browser এ observer না থাকলে সরাসরি দেখাও
  const [shown, setShown] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={{
      opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(24px)",
      transition: `opacity 0.8s var(--ease) ${delay}ms, transform 0.8s var(--ease) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}
