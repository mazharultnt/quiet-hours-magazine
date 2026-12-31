import { useState } from "react";

/**
 * <img> এর wrapper: ছবি লোড না হলে ভাঙা আইকনের বদলে সুন্দর placeholder দেখায়।
 * width/height দেওয়া থাকে যাতে ছবি আসার সময় পেজ লাফিয়ে না ওঠে (layout shift নেই)।
 */
export default function SafeImage({ src, alt, width, height, className, priority = false, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={className}
        style={{ aspectRatio: `${width} / ${height}`, background: "rgba(196,80,45,0.12)", display: "grid", placeItems: "center", color: "rgba(43,29,23,0.55)", fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        Image unavailable
      </div>
    );
  }
  return (
    <img src={src} alt={alt} width={width} height={height} className={className}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async"
      onError={() => setFailed(true)} {...rest} />
  );
}
