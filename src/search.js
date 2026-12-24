import { trades } from "./trades.js";

// Other words people use for the same business.
const ALSO = {
  "1099-income": "freelancer freelance freelancing consultant consulting gig self employed independent sole proprietor side hustle",
  airbnb: "host hosting vacation rental short term vrbo holiday booking",
  "auto-repair": "mechanic garage car cars vehicle tire tyre body shop",
  "cleaning-service": "cleaner cleaners maid janitor janitorial housekeeping",
  construction: "builder building general contractor remodeling remodel renovation",
  "dental-practice": "dentist dentistry orthodontist teeth",
  "digital-marketing-agency": "advertising seo ads social media ppc",
  ecommerce: "online store shop shopify amazon etsy dropshipping seller",
  "electrical-contractor": "electrician electric wiring",
  hvac: "ac air conditioning heating cooling furnace",
  landscaping: "landscaper garden gardener gardening hardscape",
  "lawn-care": "lawns mowing mower grass",
  manufacturing: "manufacturer factory production machine shop fabrication",
  "pest-control": "exterminator termite termites bugs",
  "plumbing-contractor": "plumber plumbers pipes drain",
  "property-management": "manager hoa apartments units",
  "rental-portfolio": "landlord real estate investor tenants rentals houses",
  restaurant: "cafe pizzeria pizza bar diner bistro food truck coffee",
  roofing: "roofer roofers roofs roof",
  "small-business": "general other",
  "trucking-owner-operator": "trucker truck trucks owner operator freight hauling loads",
};
const split = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const SKIP = new Set("a an the my our your i we run own have for and of in business businesses company companies service services".split(" "));
const list = trades.map((t) => ({ t, label: split(t.label), words: [...split(t.label), ...split(ALSO[t.slug] || "")] }));

function near(a, b) { // one wrong, missing or extra letter
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
export function search(q) {
  let w = split(q); const main = w.filter((x) => !SKIP.has(x)); if (main.length) w = main;
  if (!w.length) return trades;
  const by = (hit) => list.filter((x) => w.every((k) => x.words.some((y) => hit(y, k))));
  let r = by((y, k) => y.startsWith(k)); if (!r.length) r = by((y, k) => k.length > 4 && near(y, k));
  const first = (x) => (x.label.some((y) => y.startsWith(w[0])) ? 0 : 1);
  return r.sort((a, b) => first(a) - first(b)).map((x) => x.t);
}
