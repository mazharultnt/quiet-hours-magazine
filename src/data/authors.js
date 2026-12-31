// সব লেখক কাল্পনিক (DEMO)। ছবির বদলে নামের আদ্যক্ষর দিয়ে avatar বানানো হয়।
export const authors = [
  { id: "mira-hale", name: "Mira Hale", role: "Food & Home editor", bio: "A made-up editor who believes breakfast should never be rushed." },
  { id: "jonas-reed", name: "Jonas Reed", role: "Places writer", bio: "A made-up writer who plans the first hour of a trip and nothing else." },
  { id: "priya-lane", name: "Priya Lane", role: "Ideas columnist", bio: "A made-up columnist who writes everything first by hand." },
];

export const getAuthor = (id) => authors.find((a) => a.id === id);
