import data from "./data/seo.json";
import { find } from "./trades.js";
import { faq } from "./content.js";
export const seo = data;
// One clear paragraph that answers "what is it": people, Google and AI answers all read this first.
const who = (t) => (/^[A-Z][A-Z]/.test(t.who) ? t.who : t.who.charAt(0).toLowerCase() + t.who.slice(1)).replace(/\.$/, "");
export const what = (t) => `The ${t.name} is an Excel spreadsheet for ${who(t)}. Essential has ${t.essential.sheets.length} sheets and costs $97. Elite has ${t.elite.sheets.length} sheets and costs $197. Both together cost $249. You pay once, and you need the desktop version of Microsoft Excel.`;
export const near = (t) => data[t.slug].near.map(find);
const GENERAL = ["Do I need Excel experience?", "Does it work in Google Sheets or on a phone?", "How do I choose?", "Is there a monthly fee?", "How do I get the files?"];
export const tradeFaq = (t) => [
  ...data[t.slug].qa.map(([q, a]) => ({ q, a })),
  { q: "Who should not buy it?", a: data[t.slug].not.join(". ") + "." },
  ...GENERAL.map((q) => faq.find((f) => f.q === q)),
];
