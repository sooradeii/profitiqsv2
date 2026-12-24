import { useState } from "react";
import { TIERS, pictures } from "../trades.js";
import { Top } from "../parts/Top.jsx";
import hooks from "../data/hooks.json";
import { PlayLink, Vsl } from "../parts/Vsl.jsx";
import { Workbook, SAYS } from "../parts/Workbook.jsx";
import { Prices, Promise60, Questions, Rise } from "../parts/Blocks.jsx";

export default function Product({ t, tier, sheets }) {
  const x = TIERS.find((k) => k.key === tier), pic = pictures[t.slug], [at, setAt] = useState(0);
  const books = tier === "complete" ? ["essential", "elite"] : [tier];
  return (
    <>
      <Top word={`$${x.price}`} things={pic ? [pic[0]] : []} card={!pic && <><div className="xl-title">{t.label} {books[books.length - 1] === "elite" ? "Elite" : "Essential"} 2026.xlsx</div><ul>{t[books[books.length - 1]].sheets.slice(0, 9).map((s) => <li key={s}>{s}</li>)}</ul></>}>
        <h1>{t.label} spreadsheet, {x.name}</h1>
        <div className="pitch"><p>{x.line} Paid once, 60 days to return it.</p><div className="two"><a className="button" href={t[tier].buy}>Buy {x.name}, ${x.price}</a><PlayLink film={t.slug} /></div></div>
      </Top>
      <Vsl film={t.slug} line={hooks[t.slug][0]} pic={pic?.[0]} cta={[`Buy ${x.name}, $${x.price}`, t[tier].buy]} note={`The ${t.label} workbook, opened and explained on screen.`} />
      {tier !== "essential" && (
        <section className="real">
          <Rise as="h2">This is the file.</Rise>
          <Workbook sheets={sheets} at={at} onPick={setAt} file={`${t.label} Elite 2026.xlsx`} />
          <div className="real-foot"><p>{SAYS[sheets[at].kind]} <span>These are the sample numbers that come in the {tier === "complete" ? "Elite " : ""}file.</span></p></div>
        </section>
      )}
      <section className="inside">
        <Rise as="h2">{t.line}</Rise>
        <div className={"inside-row" + (books.length === 1 ? " one" : "")}>
          {books.map((k) => (
            <div key={k}>
              <h3>{t[k].sheets.length} sheets in {k === "elite" ? "Elite" : "Essential"}</h3>
              <ol>{t[k].sheets.map((s) => <li key={s}>{s}</li>)}</ol>
              <p>{t[k].formulas.toLocaleString("en-US")} formulas already written, and a {t[k].guide}-page guide.</p>
            </div>
          ))}
        </div>
        <p className="small">You also get a Quick Start, the licence for one business and a support contact. <a className="plain" href={`/industries/${t.slug}`}>More about the {t.label} workbook</a></p>
      </section>
      <Prices trade={t} focus={tier} />
      <Promise60 />
      <section className="ask"><h2>Before you buy.</h2><Questions only={["Do I need Excel experience?", "Does it work in Google Sheets or on a phone?", "How do I get the files?", "Is there a monthly fee?", "Where do I pay?"]} /></section>
    </>
  );
}
