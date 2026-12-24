import { MotionConfig } from "framer-motion";
import { find, trades, TIERS } from "./trades.js";
import { FindDialog } from "./parts/Find.jsx";
import { Menu, Footer } from "./parts/Shell.jsx";
import Home from "./pages/Home.jsx";
import Trade from "./pages/Trade.jsx";
import Product from "./pages/Product.jsx";
import { Compare, Industries, Products } from "./pages/Lists.jsx";
import { About, Affiliates, Contact, Credits, Faq, How, Legal, Missing, Numbers, ThankYou } from "./pages/Text.jsx";

import { seo } from "./seo.js";

const site = "ProfitIQS";
const LEGAL = { "legal-information": "Legal information", "privacy-policy": "Privacy policy", terms: "Terms", "refund-policy": "Refund policy", disclaimer: "Disclaimer" };
const PLAIN = {
  "/products": [() => <Products kind="products" />, "All Excel spreadsheets and prices", "Excel spreadsheets for 21 kinds of business. Essential $97, Elite $197, Complete $249, paid once."],
  "/essential": [() => <Products kind="essential" />, "Essential Excel spreadsheets, $97", "One Excel spreadsheet with the core numbers for your business. $97, paid once."],
  "/elite": [() => <Products kind="elite" />, "Elite Excel spreadsheets, $197", "Targets, forecasts, a score out of 100 and a profit leak check in Excel. $197, paid once."],
  "/complete": [() => <Products kind="complete" />, "Essential and Elite spreadsheets together, $249", "Essential and Elite for one business in one purchase. $249, paid once."],
  "/industries": [() => <Industries />, "Excel spreadsheets by business type", "21 Excel spreadsheets, each built around how one kind of business works."],
  "/compare": [() => <Compare />, "Compare Essential and Elite spreadsheets", "Compare sheets, formulas, guides and prices for your own kind of business."],
  "/faq": [() => <Faq />, "Questions and answers", "What you get, how downloads work, refunds and support."],
  "/about": [() => <About />, "About", "ProfitIQS builds Excel workbooks for 21 kinds of business, run by Sabari B."],
  "/contact": [() => <Contact />, "Contact", "Write to support@profitiqs.com. Ready-made emails for orders, files and questions before you buy."],
  "/affiliates": [() => <Affiliates />, "Affiliates", "Promote ProfitIQS through Digistore24. Planned rates, kits and rules."],
  "/how-it-works": [() => <How />, "How it works", "How buying works: look inside, pay on Digistore24, download the files, type your numbers."],
  "/numbers": [() => <Numbers />, "Business numbers explained in plain words", "Cost per mile, RevPAR, prime cost, cap rate and more: what owners in 21 kinds of business watch and what each number means."],
  "/photo-credits": [() => <Credits />, "Photo credits", "Where the pictures on this site come from."],
};
for (const k in LEGAL) PLAIN["/" + k] = [() => <Legal page={k} />, LEGAL[k], `${LEGAL[k]} for ProfitIQS, the maker of ready-made Excel spreadsheets for 21 kinds of business.`];

// Works out what an address shows. "data" names the workbook file the page needs first.
export function route(raw) {
  const path = raw.replace(/\/+$/, "") || "/";
  if (path === "/") return { path, data: "trucking-owner-operator", title: `Excel spreadsheets for 21 kinds of business | ${site}`, desc: "Ready-made Excel spreadsheets for 21 kinds of business. See what you kept, not only what you billed. From $97, paid once.", el: (s) => <Home sheets={s} /> };
  if (path === "/thank-you") return { path, title: `Thank you | ${site}`, desc: "Your ProfitIQS order is complete.", el: () => <ThankYou />, missing: true };
  if (PLAIN[path]) { const [el, title, desc] = PLAIN[path]; return { path, title: `${title} | ${site}`, desc, el }; }
  let m = path.match(/^\/industries\/(.+)$/), t = m && find(m[1]);
  if (t) return { path, data: t.slug, trade: t, title: `${seo[t.slug].title} | ${site}`, desc: `${t.line} Ready-made Excel spreadsheet with ${t.elite.sheets.length} sheets in Elite. From $97, paid once.`, el: (s) => <Trade t={t} sheets={s} /> };
  m = path.match(/^\/products\/(.+)-(essential|elite|complete)$/); t = m && find(m[1]);
  if (t) { const x = TIERS.find((k) => k.key === m[2]); return { path, data: t.slug, trade: t, tier: x, title: `${t.label} Excel spreadsheet, ${x.name} $${x.price} | ${site}`, desc: `${t.name}, ${x.name} edition. ${x.line} $${x.price}, paid once.`, el: (s) => <Product t={t} tier={x.key} sheets={s} /> }; }
  return { path: "/404", title: `Page not found | ${site}`, desc: "", el: () => <Missing />, missing: true };
}
export const allPaths = ["/", ...Object.keys(PLAIN), ...trades.map((t) => `/industries/${t.slug}`), ...trades.flatMap((t) => TIERS.map((x) => `/products/${t.slug}-${x.key}`))];

export default function App({ r, sheets }) {
  return <MotionConfig reducedMotion="user"><a className="skip" href="#main">Skip to the page</a><Menu path={r.path} /><main id="main">{r.el(sheets)}</main><Footer /><FindDialog /></MotionConfig>;
}
