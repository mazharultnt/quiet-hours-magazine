import { articles } from "../data/articles.js";
import { getAuthor } from "../data/authors.js";
import { getCategory } from "../data/categories.js";

export const PAGE_SIZE = 6;

export const sortOptions = [
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "short", label: "Shortest read" },
  { id: "long", label: "Longest read" },
];

const sorters = {
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  short: (a, b) => a.words - b.words || b.date.localeCompare(a.date),
  long: (a, b) => b.words - a.words || b.date.localeCompare(a.date),
};

// একটি লেখার সব searchable টেক্সট এক জায়গায় (ছোট হাতের অক্ষরে)
function haystack(a) {
  return [a.title, a.excerpt, a.tags.join(" "), getAuthor(a.authorId)?.name, getCategory(a.category)?.name]
    .join(" ")
    .toLowerCase();
}

/**
 * search + category + sort প্রয়োগ করে। search এ একাধিক শব্দ থাকলে সবগুলো মিলতে হবে।
 * URL থেকে আসা অচেনা মান (যেমন ?sort=abc) নিরাপদে default এ ফিরে যায়।
 */
export function filterArticles({ q = "", category = "", sort = "newest" }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const sorter = sorters[sort] || sorters.newest;
  return articles
    .filter((a) => !category || a.category === category)
    .filter((a) => {
      if (!words.length) return true;
      const h = haystack(a);
      return words.every((w) => h.includes(w));
    })
    .sort(sorter);
}
