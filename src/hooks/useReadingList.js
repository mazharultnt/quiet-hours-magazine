import { useSyncExternalStore } from "react";
import { readingListStore as store } from "../lib/readingListStore.js";

/** ids = সংরক্ষিত লেখার id (নতুন আগে), has(id), toggle(id), remove(id), clear() */
export default function useReadingList() {
  const ids = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  return { ids, count: ids.length, has: (id) => ids.includes(id), toggle: store.toggle, remove: store.remove, clear: store.clear };
}
