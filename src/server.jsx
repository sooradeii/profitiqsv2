import { renderToString } from "react-dom/server";
import App, { route, allPaths } from "./App.jsx";
import { seo, tradeFaq, what } from "./seo.js";
import { faq } from "./content.js";
import { trades, TIERS } from "./trades.js";
import videos from "./data/videos.json";
export { route, allPaths, seo, tradeFaq, what, faq, trades, TIERS, videos };
export const html = (path, sheets) => { const r = route(path); return { r, body: renderToString(<App r={r} sheets={sheets} />) }; };
