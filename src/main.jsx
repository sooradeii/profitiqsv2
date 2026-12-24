import { createRoot, hydrateRoot } from "react-dom/client";
import "./site.css";
import "./pages.css";
import "./find.css";
import App, { route } from "./App.jsx";
const r = route(location.pathname), root = document.getElementById("root"), ready = document.getElementById("sheets");
const go = (sheets) => {
  document.title = r.title;
  const app = <App r={r} sheets={sheets} />;
  // Only take over the ready-made HTML when it was made for this very page.
  if (root.dataset.path === r.path) hydrateRoot(root, app); else createRoot(root).render(app);
};
if (ready && root.dataset.path === r.path) go(JSON.parse(ready.textContent));
else if (r.data) fetch(`/data/${r.data}.json`).then((x) => x.json()).then(go);
else go();

// Digistore24's own script for discount codes and affiliate links. On every business and product page, only on the real site, like before.
if (r.trade && /(^|\.)profitiqs\.com$/.test(location.hostname)) {
  const id = r.trade[r.tier?.key || "complete"].buy.match(/(\d+)$/)[1], s = document.createElement("script");
  s.src = "https://www.digistore24-scripts.com/service/digistore.js";
  s.onload = () => window.digistorePromocode?.({ product_id: Number(id), adjust_domain: true });
  document.body.append(s);
}
