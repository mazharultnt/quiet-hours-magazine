import { useParams } from "react-router-dom";
import ArticleGrid from "../components/ArticleGrid.jsx";
import ChipLinks from "../components/ChipLinks.jsx";
import ListingHeader from "../components/ListingHeader.jsx";
import { categories, getCategory } from "../data/categories.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { allTags, articlesByCategory } from "../lib/queries.js";
import NotFound from "./NotFound.jsx";

/** /category/food: বিভাগের নাম, বর্ণনা, এই বিভাগের topic (tag) ও লেখাগুলো */
export default function Category() {
  const { id } = useParams();
  const category = getCategory(id);
  useDocumentTitle(category ? `${category.name}` : "Not found");
  if (!category) return <NotFound />;

  const items = articlesByCategory(category.id);
  const tags = allTags(items);

  return (
    <>
      <ListingHeader eyebrow="Section" title={category.name} intro={category.blurb}>
        <ChipLinks label="Topics in this section" items={tags.map((t) => ({ to: `/tag/${t.slug}`, label: `#${t.name}`, count: t.count }))} />
      </ListingHeader>
      <section className="section" style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
        <div className="container">
          <p style={{ color: "var(--ink-soft)", marginBottom: 28 }}>{items.length} {items.length === 1 ? "article" : "articles"}, newest first</p>
          <ArticleGrid items={items} />
          <h2 className="visually-hidden">Other sections</h2>
          <ChipLinks label="Other sections" items={categories.filter((c) => c.id !== category.id).map((c) => ({ to: `/category/${c.id}`, label: c.name }))} />
        </div>
      </section>
    </>
  );
}
