import { bodies } from "./bodies.js";
import { countWords, readingMinutes } from "../lib/readingTime.js";

// ৯টি কাল্পনিক লেখা (DEMO)। পূর্ণ টেক্সট আলাদা ফাইলে: bodies.js
const base = [
  {
    id: "a1", slug: "slow-sunday-breakfast", title: "The Case for a Slow Sunday Breakfast",
    excerpt: "One loaf, one pot of coffee and no plans until noon. Why the simplest meal of the week might be the most important one.",
    category: "food", authorId: "mira-hale", date: "2026-12-20",
    image: "/images/articles/breakfast.webp", imageAlt: "A round loaf of bread on a wooden board with a terracotta butter dish and cup",
    tags: ["rituals", "bread", "weekends"],
  },
  {
    id: "a2", slug: "pour-over-without-the-fuss", title: "Pour-Over, Without the Fuss",
    excerpt: "You do not need a scale, a timer and a thermometer. You need a kettle, a filter and about four minutes of attention.",
    category: "food", authorId: "mira-hale", date: "2026-12-12",
    image: "/images/articles/coffee.webp", imageAlt: "A terracotta pour-over dripper on a carafe beside a gooseneck kettle",
    tags: ["coffee", "rituals", "kitchen"],
  },
  {
    id: "a3", slug: "quiet-streets-by-bicycle", title: "Seven Quiet Streets Worth Cycling",
    excerpt: "The best streets in any town are the ones without a destination. A slow guide to finding them on two wheels.",
    category: "places", authorId: "jonas-reed", date: "2026-12-17",
    image: "/images/articles/bicycle.webp", imageAlt: "A terracotta city bicycle with a basket leaning on a plain wall",
    tags: ["cycling", "cities", "walks"],
  },
  {
    id: "a4", slug: "travel-with-half-a-plan", title: "How to Travel With Half a Plan",
    excerpt: "Book the bed and the first morning. Leave the rest empty. A case for trips with room to breathe.",
    category: "places", authorId: "jonas-reed", date: "2026-12-08",
    image: "/images/articles/map.webp", imageAlt: "A small terracotta suitcase, a folded paper map and round sunglasses",
    tags: ["travel", "planning", "weekends"],
  },
  {
    id: "a5", slug: "plants-that-forgive-you", title: "Five Plants That Forgive You",
    excerpt: "For the forgetful, the busy and the frequent travellers: houseplants that survive a missed week of water.",
    category: "home", authorId: "mira-hale", date: "2026-12-15",
    image: "/images/articles/plants.webp", imageAlt: "Three potted plants in terracotta pots on a shelf",
    tags: ["plants", "beginners", "living room"],
  },
  {
    id: "a6", slug: "reading-corner-in-an-afternoon", title: "Build a Reading Corner in One Afternoon",
    excerpt: "A chair, a lamp and a small table are enough. How to make one corner of a room feel like it belongs to books.",
    category: "home", authorId: "priya-lane", date: "2026-12-03",
    image: "/images/articles/reading.webp", imageAlt: "A terracotta armchair with a blanket, a side table with books and a floor lamp",
    tags: ["reading", "interiors", "weekends"],
  },
  {
    id: "a7", slug: "why-i-still-write-by-hand", title: "Why I Still Write by Hand",
    excerpt: "A fountain pen is slower than a keyboard, and that is the whole point. Notes on thinking at the speed of ink.",
    category: "ideas", authorId: "priya-lane", date: "2026-12-19",
    image: "/images/articles/notebook.webp", imageAlt: "A terracotta notebook with a dark fountain pen and a paper clip",
    tags: ["writing", "notebooks", "focus"],
  },
  {
    id: "a8", slug: "quiet-case-for-doing-less", title: "The Quiet Case for Doing Less",
    excerpt: "Productivity advice keeps asking for more. What happens when you protect one empty hour instead?",
    category: "ideas", authorId: "priya-lane", date: "2026-12-05",
    image: "/images/articles/clock.webp", imageAlt: "A round terracotta wall clock beside a potted plant with its shadow on the wall",
    tags: ["time", "focus", "rest"],
  },
  {
    id: "a9", slug: "small-rituals", title: "Small Rituals That Hold a Day Together",
    excerpt: "A pot of tea at four. A walk after dinner. Tiny habits that give an ordinary day its edges.",
    category: "home", authorId: "mira-hale", date: "2026-12-10",
    image: "/images/articles/tea.webp", imageAlt: "A terracotta teapot with two cups on a round tray",
    tags: ["rituals", "tea", "evenings"],
  },
];

// প্রতিটি লেখায় body যোগ করা হয় এবং পড়ার সময় (readMinutes) টেক্সট থেকে হিসাব করা হয়
export const articles = base.map((a) => {
  const body = bodies[a.slug] || [];
  const text = body.join(" ");
  return { ...a, body, words: countWords(text), readMinutes: readingMinutes(text) };
});

export const getArticleById = (id) => articles.find((a) => a.id === id);
export const getArticle = (slug) => articles.find((a) => a.slug === slug);

// নতুন থেকে পুরোনো
export const byNewest = [...articles].sort((a, b) => b.date.localeCompare(a.date));

// Home এর বড় তিনটি: a1 (বড়), a7 ও a3 (পাশে)
export const featuredIds = ["a1", "a7", "a3"];
