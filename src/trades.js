import list from "./data/trades.json";
export const trades = list;
export const TIERS = [
  { key: "essential", name: "Essential", price: 97, line: "Type in your numbers and see where you stand.", fit: "You want the core numbers tracked cleanly." },
  { key: "elite", name: "Elite", price: 197, line: "Targets, forecasts, a score out of 100 and a profit leak check.", fit: "You want to know what to fix next." },
  { key: "complete", name: "Complete", price: 249, line: "Both workbooks and both guides in one purchase.", fit: "You want both and would rather not choose." },
];
export const find = (slug) => trades.find((t) => t.slug === slug);
// The cut-out picture that stands for each kind of business. Businesses without one simply show none.
export const pictures = {
  roofing: ["roof-b", 1.741], hvac: ["ac-b", 1.086], restaurant: ["pizza-a", 1.01], "dental-practice": ["smile", 1.943], ecommerce: ["shoes", 1.722], construction: ["excavator", 0.971],
  "trucking-owner-operator": ["truck", 1.064], "lawn-care": ["mower", 1.142], landscaping: ["plant", 0.848], "cleaning-service": ["spray", 0.764], "plumbing-contractor": ["wrench", 0.54], airbnb: ["key", 1.062],
  "property-management": ["apartments", 1.157], "rental-portfolio": ["rentsign", 1.927], "1099-income": ["calculator", 0.757], "auto-repair": ["car", 2.721], "digital-marketing-agency": ["megaphone", 1.124],
  "electrical-contractor": ["bulb", 0.567], "pest-control": ["roach", 0.669], "small-business": ["opensign", 1.337], manufacturing: ["robot", 1.049],
};
