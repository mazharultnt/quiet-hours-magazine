// চারটি বিভাগ (category)। id টাই URL এ ব্যবহার হবে: /articles?category=food
export const categories = [
  { id: "food", name: "Food", blurb: "Bread, coffee and the meals that take their time." },
  { id: "places", name: "Places", blurb: "Quiet streets, half-planned trips, slow ways to travel." },
  { id: "home", name: "Home", blurb: "Plants, corners and small rituals for a calmer room." },
  { id: "ideas", name: "Ideas", blurb: "Notes on writing, time and doing a little less." },
];

export const getCategory = (id) => categories.find((c) => c.id === id);
