import { useParams } from "react-router-dom";
import ArticleGrid from "../components/ArticleGrid.jsx";
import ListingHeader from "../components/ListingHeader.jsx";
import { authors, getAuthor } from "../data/authors.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { initials } from "../lib/format.js";
import { articlesByAuthor } from "../lib/queries.js";
import ChipLinks from "../components/ChipLinks.jsx";
import NotFound from "./NotFound.jsx";

/** /author/mira-hale: লেখকের পরিচয় (কাল্পনিক) ও তাঁর লেখাগুলো */
export default function Author() {
  const { id } = useParams();
  const author = getAuthor(id);
  useDocumentTitle(author ? author.name : "Not found");
  if (!author) return <NotFound />;

  const items = articlesByAuthor(author.id);
  const avatar = (
    <span aria-hidden="true" style={{ width: 96, height: 96, flex: "none", borderRadius: "50%", background: "var(--terracotta-deep)", color: "var(--paper)", display: "grid", placeItems: "center", fontSize: "1.9rem", fontWeight: 600, letterSpacing: "0.05em" }}>
      {initials(author.name)}
    </span>
  );

  return (
    <>
      <ListingHeader eyebrow={author.role} title={author.name} intro={author.bio} lead={avatar} />
      <section className="section" style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
        <div className="container">
          <p style={{ color: "var(--ink-soft)", marginBottom: 28 }}>{items.length} {items.length === 1 ? "article" : "articles"} by {author.name} (a made-up writer)</p>
          <ArticleGrid items={items} />
          <ChipLinks label="Other writers" items={authors.filter((a) => a.id !== author.id).map((a) => ({ to: `/author/${a.id}`, label: a.name }))} />
        </div>
      </section>
    </>
  );
}
