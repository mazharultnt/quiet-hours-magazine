import { getArticleById } from "../data/articles.js";

/**
 * Reading list এর ছোট store, localStorage এ সংরক্ষিত।
 * React এর useSyncExternalStore এর সাথে কাজ করে, তাই Header এর সংখ্যা, কার্ডের বাটন ও
 * Reading list পেজ সবসময় একসাথে বদলায়। অন্য ট্যাবে বদলালেও এখানে মিলে যায় ("storage" event)।
 */
const KEY = "quiet-hours:reading-list";
const listeners = new Set();

// localStorage থেকে পড়ে যাচাই করা: শুধু বিদ্যমান লেখার id, কোনো পুনরাবৃত্তি নয়
function read() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw)].filter((id) => typeof id === "string" && getArticleById(id));
  } catch {
    return []; // ভাঙা ডেটা বা localStorage বন্ধ থাকলে খালি তালিকা
  }
}

let current = read();

function write(next) {
  current = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: শুধু মেমোরিতে থাকবে */ }
  listeners.forEach((l) => l());
}

export const readingListStore = {
  subscribe(listener) {
    listeners.add(listener);
    const onStorage = (e) => { if (e.key === KEY || e.key === null) { current = read(); listener(); } };
    window.addEventListener("storage", onStorage);
    return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
  },
  getSnapshot: () => current,
  getServerSnapshot: () => [],
  // নতুন সংরক্ষণ সবার আগে
  add: (id) => { if (!current.includes(id) && getArticleById(id)) write([id, ...current]); },
  remove: (id) => write(current.filter((x) => x !== id)),
  toggle: (id) => (current.includes(id) ? readingListStore.remove(id) : readingListStore.add(id)),
  clear: () => write([]),
};
