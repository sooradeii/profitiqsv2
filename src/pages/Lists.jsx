import { useMemo, useState } from "react";
import { trades, TIERS } from "../trades.js";
import { search } from "../search.js";
import { AskForOne, Finder, Glass } from "../parts/Find.jsx";
import { Top } from "../parts/Top.jsx";
import { Prices, Promise60, Rise, TradeList } from "../parts/Blocks.jsx";

export function Industries() {
  return (
    <>
      <Top word="Industries" things={["truck", "plant", "mower", "excavator", "key"]}><h1>A workbook built for your business.</h1><div className="first"><Finder up /><p>Each one tracks what that business really tracks: loads, jobs, rooms, plates or patients.</p></div></Top>
      <div id="list"><TradeList heading={<h2>Which one is yours?</h2>} /></div>
      <Promise60 />
    </>
  );
}

const COPY = {
  products: ["Products", ["roof-b", "pizza-a", "wrench", "shoes", "spray"], "Every workbook, every price.", "21 businesses, three editions each. Pay once, no subscription."],
  essential: ["$97", ["wrench"], "Essential: the core numbers.", "One workbook to enter your numbers and see where you stand."],
  elite: ["$197", ["truck"], "Elite: what to fix next.", "Adds targets, forecasts, a score out of 100 and a profit leak check."],
  complete: ["$249", ["excavator"], "Complete: both workbooks.", "Essential and Elite for one business, $45 less than buying them one by one."],
};
export function Products({ kind }) {
  const [word, things, title, text] = COPY[kind];
  const [q, setQ] = useState(""), [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...new Set(trades.map((t) => t.cat))], []);
  const hits = search(q).filter((t) => cat === "All" || t.cat === cat);
  return (
    <>
      <Top word={word} things={things}><h1>{title}</h1><div className="pitch"><p>{text}</p><a className="button" href="#list">See the list</a></div></Top>
      <section className="shelf" id="list">
        <div className="shelf-top">
          <label className="big-find"><Glass /><input type="search" value={q} onChange={(e) => { setQ(e.target.value); setCat("All"); }} placeholder="What business do you run?" aria-label="What business do you run?" /></label>
          <label className="pick"><span>Type</span><select value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
        </div>
        <div className="shelf-row shelf-head" aria-hidden="true"><span>Business</span>{TIERS.map((x) => <span key={x.key} className={kind === x.key ? "on" : ""}>{x.name}</span>)}</div>
        {hits.map((t) => (
          <Rise className="shelf-row" key={t.slug}>
            <a className="shelf-name" href={`/industries/${t.slug}`}><b>{t.label}</b><span>{t.line}</span></a>
            {TIERS.map((x) => <a key={x.key} className={"shelf-price" + (kind === x.key ? " on" : "")} href={`/products/${t.slug}-${x.key}`} aria-label={`${t.label} ${x.name}, $${x.price}`}><small>{x.name}</small>${x.price}</a>)}
          </Rise>
        ))}
        {!hits.length && (search(q).length ? <p className="none">Not in this type. Set Type to All.</p> : <AskForOne q={q} />)}
      </section>
      <Promise60 />
    </>
  );
}

export function Compare() {
  const [slug, setSlug] = useState("trucking-owner-operator"), t = trades.find((x) => x.slug === slug);
  const row = (name, a, b, c) => <tr><th scope="row">{name}</th><td>{a}</td><td>{b}</td><td>{c}</td></tr>;
  const n = (x) => x.toLocaleString("en-US");
  return (
    <>
      <section className="cmp">
        <div className="cmp-top"><h1>Essential or Elite?</h1><label className="pick"><span>Business</span><select value={slug} onChange={(e) => setSlug(e.target.value)}>{trades.map((x) => <option key={x.slug} value={x.slug}>{x.label}</option>)}</select></label></div>
        <table>
          <thead><tr><th><span className="hide">What you compare</span></th>{TIERS.map((x) => <th key={x.key} scope="col">{x.name}<b>${x.price}</b></th>)}</tr></thead>
          <tbody>
            {row("Sheets", t.essential.sheets.length, t.elite.sheets.length, "Both files")}
            {row("Formulas already written", n(t.essential.formulas), n(t.elite.formulas), "Both files")}
            {row("Guide", `${t.essential.guide} pages`, `${t.elite.guide} pages`, "Both guides")}
            {row("Best for", ...TIERS.map((x) => x.fit))}
            <tr className="cmp-buy"><th><span className="hide">Buy</span></th>{TIERS.map((x) => <td key={x.key}><a className="button" href={t[x.key].buy}>Buy {x.name}</a><a className="plain" href={`/products/${t.slug}-${x.key}`}>What is inside</a></td>)}</tr>
          </tbody>
        </table>
      </section>
      <section className="inside">
        <h2>{t.label}, sheet by sheet.</h2>
        <div className="inside-row">
          {["essential", "elite"].map((k) => <div key={k}><h3>{k === "elite" ? "Elite" : "Essential"}</h3><ol>{t[k].sheets.map((s) => <li key={s}>{s}</li>)}</ol></div>)}
        </div>
      </section>
      <Promise60 />
    </>
  );
}
