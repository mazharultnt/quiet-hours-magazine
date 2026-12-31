// পড়ার সময়: গড়ে মিনিটে প্রায় ২০০ শব্দ ধরে হিসাব, কমপক্ষে ১ মিনিট
export const WORDS_PER_MINUTE = 200;

export const countWords = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0);

export const readingMinutes = (text) => Math.max(1, Math.ceil(countWords(text) / WORDS_PER_MINUTE));

// body ব্লক ("## ..." / "> ..." / অনুচ্ছেদ) থেকে রেন্ডার করার ব্লক বানায়।
// উপশিরোনামের id slug থেকে তৈরি হয় যাতে সূচিপত্র থেকে সেখানে যাওয়া যায়।
export const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function parseBody(lines) {
  return lines.map((line, i) => {
    if (line.startsWith("## ")) {
      const text = line.slice(3);
      return { type: "h2", text, id: slugify(text), key: i };
    }
    if (line.startsWith("> ")) return { type: "quote", text: line.slice(2), key: i };
    return { type: "p", text: line, key: i };
  });
}
