import { Link } from "react-router-dom";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", maxWidth: 560 }}>
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 3.6rem)", margin: "10px 0 16px" }}>This page has gone quiet.</h1>
        <p style={{ color: "var(--ink-soft)", marginBottom: 24 }}>We could not find what you were looking for.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  );
}
