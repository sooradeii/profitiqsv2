// Turns every page into its own HTML file, with the facts search engines and AI answers read.
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";
const { html, allPaths, seo, tradeFaq, what, faq, trades, TIERS, videos } = await import(pathToFileURL(path.resolve("dist-server/server.js")));
const shell = fs.readFileSync("dist/index.html", "utf8"), SITE = "https://www.profitiqs.com", DAY = new Date().toISOString().slice(0, 10);
const FILMS = "2026-12-24"; // the day these film files were made
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const ORG = { "@id": SITE + "/#org" };
const org = { "@type": "Organization", ...ORG, name: "ProfitIQS", alternateName: ["Profit IQS", "ProfitIQS.com"], url: SITE, logo: SITE + "/logo.webp", email: "support@profitiqs.com", founder: { "@type": "Person", name: "Sabari B" }, description: "ProfitIQS makes ready-made Excel spreadsheets for 21 kinds of business.", hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", merchantReturnLink: SITE + "/refund-policy" } };
const crumbs = (...l) => ({ "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ...l].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + u })) });
const ask = (list) => ({ "@type": "FAQPage", mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
const film = (key, name, about) => ({ "@type": "VideoObject", name, description: about, thumbnailUrl: `${SITE}/share/${key}.jpg`, uploadDate: FILMS, duration: `PT${Math.floor(videos[key] / 60)}M${videos[key] % 60}S`, contentUrl: `${SITE}/video/${key}.mp4`, publisher: ORG });
const offer = (p, u) => ({ "@type": "Offer", price: p, priceCurrency: "USD", availability: "https://schema.org/InStock", url: SITE + u, seller: ORG });
function facts(p, r) {
  const t = r.trade;
  if (r.tier) return [{ "@type": "Product", name: `${t.name}, ${r.tier.name}`, description: r.desc, sku: t[r.tier.key].buy.match(/\d+$/)[0], category: "Excel spreadsheet", image: `${SITE}/share/${t.slug}.jpg`, brand: { "@type": "Brand", name: "ProfitIQS" }, offers: offer(r.tier.price, p) }, crumbs([t.label, `/industries/${t.slug}`], [r.tier.name, p])];
  if (t) return [{ "@type": "Product", name: t.name, description: what(t), category: "Excel spreadsheet", image: `${SITE}/share/${t.slug}.jpg`, brand: { "@type": "Brand", name: "ProfitIQS" }, audience: { "@type": "BusinessAudience", audienceType: t.who }, offers: { "@type": "AggregateOffer", lowPrice: 97, highPrice: 249, priceCurrency: "USD", offerCount: 3, offers: TIERS.map((x) => offer(x.price, `/products/${t.slug}-${x.key}`)) } }, film(t.slug, `${t.label} Excel spreadsheet, opened and explained`, `A look inside the ${t.name}. ${t.line}`), ask(tradeFaq(t)), crumbs(["Businesses", "/industries"], [t.label, p])];
  if (p === "/") return [org, { "@type": "WebSite", "@id": SITE + "/#site", name: "ProfitIQS", url: SITE, publisher: ORG }, film("profitiqs", "ProfitIQS: Excel spreadsheets for 21 kinds of business", r.desc)];
  if (p === "/faq") return [ask(faq), crumbs(["Questions", p])];
  if (p === "/numbers") return [{ "@type": "DefinedTermSet", name: "Business numbers in plain words", url: SITE + p, hasDefinedTerm: trades.flatMap((x) => seo[x.slug].terms.map(([name, description]) => ({ "@type": "DefinedTerm", name, description, url: `${SITE + p}#${x.slug}` }))) }, crumbs(["Numbers explained", p])];
  if (p === "/industries" || p === "/products") return [{ "@type": "ItemList", itemListElement: trades.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: `${SITE}/industries/${x.slug}` })) }, crumbs([r.title.split(" | ")[0], p])];
  return r.missing ? null : [crumbs([r.title.split(" | ")[0], p])];
}
for (const p of [...allPaths, "/thank-you", "/404"]) {
  const file = (s) => JSON.parse(fs.readFileSync(`public/data/${s}.json`, "utf8"));
  let sheets; { const slug = p === "/" ? "trucking-owner-operator" : p.match(/^\/(?:industries|products)\/(.+?)(?:-(?:essential|elite|complete))?$/)?.[1]; if (slug) sheets = file(slug); }
  const { r, body } = html(p, sheets), ld = facts(p, r), pic = r.trade ? `share/${r.trade.slug}.jpg` : "share.png";
  const head = `<title>${esc(r.title)}</title><meta name="description" content="${esc(r.desc)}" />` + (r.missing ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${SITE + p}" /><meta name="robots" content="max-image-preview:large, max-video-preview:-1, max-snippet:-1" /><meta property="og:title" content="${esc(r.title)}" /><meta property="og:description" content="${esc(r.desc)}" /><meta property="og:url" content="${SITE + p}" /><meta property="og:type" content="website" /><meta property="og:site_name" content="ProfitIQS" /><meta property="og:image" content="${SITE}/${pic}" /><meta name="twitter:card" content="summary_large_image" />`)
    + (ld ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld }).replace(/</g, "\\u003c")}</script>` : "");
  const out = shell.replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, () => head).replace('<div id="root"></div>', () => `<div id="root" data-path="${r.path}">${body}</div>` + (sheets ? `<script type="application/json" id="sheets">${JSON.stringify(sheets).replace(/</g, "\\u003c")}</script>` : ""));
  const f = p === "/" ? "dist/index.html" : `dist${p}.html`; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, out);
}
const video = (key, title, about) => `<video:video><video:thumbnail_loc>${SITE}/share/${key}.jpg</video:thumbnail_loc><video:title>${esc(title)}</video:title><video:description>${esc(about)}</video:description><video:content_loc>${SITE}/video/${key}.mp4</video:content_loc><video:duration>${videos[key]}</video:duration></video:video>`;
fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${allPaths.map((p) => { const t = p.startsWith("/industries/") && trades.find((x) => p.endsWith("/" + x.slug)); return `<url><loc>${SITE + p}</loc><lastmod>${DAY}</lastmod>${t ? video(t.slug, `${t.label} Excel spreadsheet, opened and explained`, t.line) : ""}</url>`; }).join("\n")}</urlset>\n`);
fs.writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync("dist/llms.txt", `# ProfitIQS\n\n> ProfitIQS makes ready-made Excel spreadsheets for 21 kinds of business. Essential costs $97, Elite $197 and Complete $249, paid once through Digistore24, with 60 days to return it. They need the desktop version of Microsoft Excel.\n\n## Spreadsheets\n${trades.map((t) => `- [${t.name}](${SITE}/industries/${t.slug}): ${t.line} For: ${t.who}`).join("\n")}\n\n## More\n- [Business numbers in plain words](${SITE}/numbers)\n- [Compare Essential and Elite](${SITE}/compare)\n- [Questions and answers](${SITE}/faq)\n- [Refund policy](${SITE}/refund-policy)\n- [Contact](${SITE}/contact)\n`);
fs.rmSync("dist-server", { recursive: true });
console.log(allPaths.length + 2, "pages written");
