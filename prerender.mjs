// Turns every page into its own HTML file, so search engines and link previews see the full text.
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const { html, allPaths } = await import(pathToFileURL(path.resolve("dist-server/server.js")));
const shell = fs.readFileSync("dist/index.html", "utf8"), SITE = "https://www.profitiqs.com";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const p of [...allPaths, "/thank-you", "/404"]) {
  const file = (s) => JSON.parse(fs.readFileSync(`public/data/${s}.json`, "utf8"));
  let sheets; { const slug = p === "/" ? "trucking-owner-operator" : p.match(/^\/(?:industries|products)\/(.+?)(?:-(?:essential|elite|complete))?$/)?.[1]; if (slug) sheets = file(slug); }
  const { r, body } = html(p, sheets);
  const ld = r.tier ? { "@context": "https://schema.org", "@type": "Product", name: `${r.trade.name} ${r.tier.name}`, description: r.desc, brand: { "@type": "Brand", name: "ProfitIQS" }, offers: { "@type": "Offer", price: r.tier.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: SITE + p } }
    : p === "/" ? { "@context": "https://schema.org", "@type": "Organization", name: "ProfitIQS", alternateName: ["Profit IQS", "ProfitIQS.com"], founder: { "@type": "Person", name: "Sabari B" }, url: SITE, logo: SITE + "/logo.webp", email: "support@profitiqs.com" } : null;
  const head = `<title>${esc(r.title)}</title><meta name="description" content="${esc(r.desc)}" />` + (r.missing ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${SITE + p}" /><meta property="og:title" content="${esc(r.title)}" /><meta property="og:description" content="${esc(r.desc)}" /><meta property="og:url" content="${SITE + p}" /><meta property="og:type" content="website" /><meta property="og:image" content="${SITE}/share.png" /><meta name="twitter:card" content="summary_large_image" />`)
    + (ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : "");
  const out = shell.replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, () => head).replace('<div id="root"></div>', () => `<div id="root" data-path="${r.path}">${body}</div>` + (sheets ? `<script type="application/json" id="sheets">${JSON.stringify(sheets).replace(/</g, "\\u003c")}</script>` : ""));
  const f = p === "/" ? "dist/index.html" : `dist${p}.html`; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, out);
}
fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${allPaths.map((p) => `<url><loc>${SITE + p}</loc></url>`).join("")}</urlset>\n`);
fs.writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.rmSync("dist-server", { recursive: true });
console.log(allPaths.length + 2, "pages written");
