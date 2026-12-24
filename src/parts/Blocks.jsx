import { pic as picture } from "../pic.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, animate } from "framer-motion";
import { trades, TIERS, pictures } from "../trades.js";
import { links } from "../links.js";
import { search } from "../search.js";
import { AskForOne, Glass, openFind } from "./Find.jsx";
import { Workbook, SAYS } from "./Workbook.jsx";
import { faq } from "../content.js";
import { seo } from "../seo.js";

const ease = [0.22, 1, 0.36, 1];
export function Rise({ children, className = "", delay = 0, as = "div" }) {
  const T = motion[as];
  return <T className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.7, delay, ease }}>{children}</T>;
}

// A number that counts up once, when it is first seen.
export function Count({ to, prefix = "" }) {
  const ref = useRef(null), seen = useInView(ref, { once: true, amount: 0.6 }), still = useReducedMotion();
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!seen || still) return;
    const c = animate(0, to, { duration: 1.1, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, to, still]);
  return <span ref={ref} className="count">{prefix}{n.toLocaleString("en-US")}</span>;
}

export const buyLink = (t, tier) => t[tier].buy;

export function Prices({ trade, focus }) {
  return (
    <section className="prices" id="prices">
      <Rise as="h2">Pay once. Keep the file.</Rise>
      <div className="price-row">
        {TIERS.map((x, i) => (
          <Rise key={x.key} className={"price" + (focus === x.key ? " on" : "")} delay={i * 0.08}>
            <h3>{x.name}</h3>
            <p className="sum">${x.price}</p>
            <p>{x.line}</p>
            {trade ? (
              <>
                <a className="button" href={buyLink(trade, x.key)}>Buy {x.name}</a>
                <a className="plain" href={`/products/${trade.slug}-${x.key}`}>What is inside</a>
              </>
            ) : <a className="button" href={links.industries}>Pick my business</a>}
          </Rise>
        ))}
      </div>
      <p className="small">Complete costs $45 less than buying both workbooks one by one. Checkout and downloads are handled by Digistore24.</p>
    </section>
  );
}

export function Promise60() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["12%", "-22%"]);
  return (
    <section className="sixty" ref={ref}>
      <motion.div className="sixty-word" style={{ x }} aria-hidden="true">60 days</motion.div>
      <div className="sixty-text">
        <h2>Not for you? Send it back.</h2>
        <p>You have 60 days to ask for your money back through Digistore24. No login, no monthly bill: the Excel file is on your computer.</p>
        <a className="plain" href={links.refund}>Read the refund policy</a>
      </div>
    </section>
  );
}

export function Questions({ only, list: given }) {
  const list = given || (only ? faq.filter((f) => only.includes(f.q)) : faq);
  return (
    <div className="faq">
      {list.map((f) => <details key={f.q}><summary>{f.q}<i /></summary><p>{f.a}</p></details>)}
    </div>
  );
}

export function Terms({ slug }) {
  return <dl>{seo[slug].terms.map(([a, d]) => <div key={a}><dt>{a}</dt><dd>{d}</dd></div>)}</dl>;
}

export function TradeList({ heading }) {
  const [q, setQ] = useState(""), [on, setOn] = useState(trades.find((t) => t.slug === "trucking-owner-operator"));
  const hits = useMemo(() => search(q), [q]);
  const pic = pictures[on.slug];
  return (
    <section className="find">
      <div className="find-top">
        {heading}
        <label className="big-find"><Glass /><input type="search" value={q} onChange={(e) => { setQ(e.target.value); const h = search(e.target.value); if (h.length && h.length < 21) setOn(h[0]); }} placeholder="What business do you run?" aria-label="What business do you run?" /></label>
      </div>
      {!hits.length ? <AskForOne q={q} /> : <div className="find-body">
        <ul>
          {hits.map((t) => (
            <li key={t.slug}>
              <a href={`/industries/${t.slug}`} onMouseEnter={() => setOn(t)} onFocus={() => setOn(t)} className={on === t ? "on" : ""}>{t.label}</a>
            </li>
          ))}
          <li className="ask-li"><button onClick={() => openFind({ ask: q.trim() || " " })}>Not here? Ask us to make it</button></li>
        </ul>
        <div className="find-card" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={on.slug} initial={{ opacity: 0, y: 50, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease }}>
              {pic && <img {...picture(pic[0], "(max-width: 760px) 70vw, 560px")} alt="" />}
              <p>{on.line}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>}
    </section>
  );
}

// Home page: open a real workbook and change the business.
export function OpenReal({ first }) {
  const [slug, setSlug] = useState("trucking-owner-operator"), [sheets, setSheets] = useState(first), [at, setAt] = useState(0);
  const t = trades.find((x) => x.slug === slug);
  const pick = (s) => { setSlug(s); fetch(`/data/${s}.json`).then((r) => r.json()).then((d) => { setSheets(d); setAt(0); }); };
  return (
    <section className="real">
      <div className="real-top">
        <Rise as="h2">Open a real one.</Rise>
        <label className="pick"><span>Business</span><select value={slug} onChange={(e) => pick(e.target.value)}>{trades.map((x) => <option key={x.slug} value={x.slug}>{x.label}</option>)}</select></label>
      </div>
      <Workbook sheets={sheets} at={at} onPick={setAt} file={`${t.label} Elite 2026.xlsx`} />
      <div className="real-foot"><p>{SAYS[sheets[at].kind]} <span>These are the sample numbers that come in the file.</span></p><a className="button" href={`/industries/${slug}`}>See the {t.label} workbook</a></div>
    </section>
  );
}
