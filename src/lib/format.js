// তারিখ দেখানোর helper: "2026-12-20" -> "Dec 20, 2026"
// T00:00:00 যোগ করা হয়েছে যাতে সময় অঞ্চল (timezone) এর কারণে তারিখ এক দিন পিছিয়ে না যায়
export const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${iso}T00:00:00`));

export const initials = (name) =>
  name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
