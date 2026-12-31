import { articles } from "../data/articles.js";

/**
 * সম্পর্কিত লেখা: একই category হলে ২ পয়েন্ট, প্রতিটি মিলে যাওয়া tag এ ১ পয়েন্ট।
 * পয়েন্ট সমান হলে নতুন লেখা আগে। নিজের লেখা বাদ।
 */
export function relatedArticles(article, count = 3) {
  return articles
    .filter((a) => a.id !== article.id)
    .map((a) => ({
      a,
      score: (a.category === article.category ? 2 : 0) + a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .sort((x, y) => y.score - x.score || y.a.date.localeCompare(x.a.date))
    .slice(0, count)
    .map((x) => x.a);
}
