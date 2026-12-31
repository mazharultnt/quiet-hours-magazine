import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

// পরের দিনগুলোতে এই পেজগুলো পূর্ণ হবে
export default function Placeholder({ title }) {
  useDocumentTitle(title);
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 640 }}>
        <p className="eyebrow">Coming soon</p>
        <h1 style={{ fontSize: "clamp(2.6rem, 7vw, 4rem)", margin: "10px 0 16px" }}>{title}</h1>
        <p style={{ color: "var(--ink-soft)", marginBottom: 24 }}>This page is being built. Check back in the next update.</p>
        <Link to="/" className="btn btn-outline">Back to home</Link>
      </div>
    </section>
  );
}
