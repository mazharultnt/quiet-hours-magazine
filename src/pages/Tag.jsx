import { useParams } from "react-router-dom";
import ArticleGrid from "../components/ArticleGrid.jsx";
import ChipLinks from "../components/ChipLinks.jsx";
import ListingHeader from "../components/ListingHeader.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { allTags, articlesByTag, getTag } from "../lib/queries.js";
import NotFound from "./NotFound.jsx";

/** /tag/rituals: একই tag এর সব লেখা ও অন্য tag এর তালিকা */
export default function Tag() {
  const { slug } = useParams();
  const tag = getTag(slug);
  useDocumentTitle(tag ? `#${tag.name}` : "Not found");
  if (!tag) return <NotFound />;

  const items = articlesByTag(tag.slug);
  return (
    <>
      <ListingHeader eyebrow="Topic" title={`#${tag.name}`} intro={`${items.length} ${items.length === 1 ? "article is" : "articles are"} tagged “${tag.name}”.`} />
      <section className="section" style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
        <div className="container">
          <ArticleGrid items={items} />
          <h2 style={{ fontSize: "1.3rem", marginTop: 56 }}>Browse other topics</h2>
          <ChipLinks label="All topics" items={allTags().map((t) => ({ to: `/tag/${t.slug}`, label: `#${t.name}`, count: t.count, current: t.slug === tag.slug }))} />
        </div>
      </section>
    </>
  );
}
