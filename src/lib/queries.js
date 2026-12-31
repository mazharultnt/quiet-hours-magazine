import { articles } from "../data/articles.js";
import { authors } from "../data/authors.js";
import { slugify } from "./readingTime.js";

const newest = (list) => [...list].sort((a, b) => b.date.localeCompare(a.date));

export const articlesByCategory = (id) => newest(articles.filter((a) => a.category === id));
export const articlesByAuthor = (id) => newest(articles.filter((a) => a.authorId === id));

// tag এর URL নাম (slug): "living room" -> "living-room"
export const tagSlug = (tag) => slugify(tag);

/** সব tag, কতটি লেখায় আছে তার সংখ্যাসহ (বেশি আগে) */
export function allTags(list = articles) {
  const map = new Map();
  list.forEach((a) => a.tags.forEach((t) => {
    const slug = tagSlug(t);
    const entry = map.get(slug) || { slug, name: t, count: 0 };
    entry.count += 1;
    map.set(slug, entry);
  }));
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export const getTag = (slug) => allTags().find((t) => t.slug === slug);
export const articlesByTag = (slug) => newest(articles.filter((a) => a.tags.some((t) => tagSlug(t) === slug)));

export const authorStats = (id) => {
  const list = articlesByAuthor(id);
  return { count: list.length, minutes: list.reduce((sum, a) => sum + a.readMinutes, 0) };
};
export { authors };
