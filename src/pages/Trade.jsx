import { pic as picture } from "../pic.js";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { pictures } from "../trades.js";
import { links } from "../links.js";
import { near, seo, tradeFaq, what } from "../seo.js";
import hooks from "../data/hooks.json";
import { PlayLink, Vsl } from "../parts/Vsl.jsx";
import { Workbook, SAYS } from "../parts/Workbook.jsx";
import { Count, Prices, Promise60, Questions, Rise, Terms } from "../parts/Blocks.jsx";

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const UP = 0.2; // the workbook is fully open here; the sheets turn over the rest of the scroll

export default function Trade({ t, sheets }) {
  const root = useRef(null), field = useRef(null), probe = useRef(null);
  const [box, setBox] = useState(null), [at, setAt] = useState(0), [up, setUp] = useState(false);
  const words = t.label.split(" ");
  const still = useReducedMotion(), one = useMotionValue(1), n = sheets.length;
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const p = still ? one : scrollYProgress;
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (still) return; setUp(v > UP * 0.6); setAt(Math.min(n - 1, Math.floor(clamp((v - UP) / (1 - UP)) * n))); });
  useLayoutEffect(() => {
    const m = () => {
      const f = field.current; if (!f) return;
      const w = f.clientWidth, h = f.clientHeight, stack = w < 760 && words.length > 1, [all, ...each] = [...probe.current.children].map((x) => x.getBoundingClientRect().width / 100);
      setBox({ w, h, stack, size: Math.min((w * 0.95) / (stack ? Math.max(...each) : all), stack ? (h * 0.42) / words.length : h * 0.62) });
    };
    m(); const ro = new ResizeObserver(m); ro.observe(field.current); document.fonts?.ready.then(m); return () => ro.disconnect();
  }, []);
  const pick = (i) => {
    if (still) return setAt(i);
    const r = root.current, top = r.getBoundingClientRect().top + scrollY, run = r.offsetHeight - innerHeight;
    window.scrollTo({ top: top + run * (UP + (1 - UP) * ((i + 0.4) / n)), behavior: "smooth" });
  };
  const go = (v) => ease(clamp((v - 0.01) / (UP - 0.01)));
  const pic = pictures[t.slug], w = box?.w || 1200, h = box?.h || 600, wide = w > 1100 && pic;
  const side = w < 760 ? 8 : w < 1100 ? 32 : 48;
  const book = wide ? Math.min(w * 0.68, 1320) : Math.min(w - side * 2, 1400);
  const left = wide ? w - side - book : (w - book) / 2;
  const start = pic ? 0.66 : 0.46;
  const y = useTransform(p, (v) => (1 - go(v)) * h * start);
  const wordY = useTransform(p, (v) => `${-115 * go(v)}%`);
  let tall = 0, from = {}, to = {};
  if (pic) {
    tall = Math.min(h * 0.74, (w * (w < 760 ? 0.84 : 0.5)) / pic[1]);
    from = { x: w / 2, y: Math.min(h - tall / 2 - h * 0.06, h * start - tall * 0.2) };
    const room = left - side; const s = wide ? Math.min(1, (room * 1.12) / (tall * pic[1]), (h * 0.7) / tall) : 0.7;
    to = wide ? { x: left / 2 + 8, y: h - (tall * s) / 2 - 24, s } : { x: w / 2, y: h * 0.55, s };
  }
  const px = useTransform(p, (v) => from.x + (to.x - from.x) * go(v) - (tall * (pic?.[1] || 1)) / 2);
  const py = useTransform(p, (v) => from.y + (to.y - from.y) * go(v) - tall / 2);
  const ps = useTransform(p, (v) => 1 + (to.s - 1) * go(v));
  const parts = [["Essential", t.essential], ["Elite", t.elite]];
  return (
    <>
      <section ref={root} className={"hero trade" + (still ? " still" : "")} style={still ? undefined : { "--n": n }}>
        <div className="stage">
          <div className="field" ref={field}>
            <span ref={probe} className="wordprobe" aria-hidden="true"><span>{t.label}</span>{words.map((x) => <span key={x}>{x}</span>)}</span>
            {box && <motion.div className={"word" + (box.stack ? " stack" : "")} aria-hidden="true" style={{ y: wordY }}><span style={{ fontSize: box.size }}>{box.stack ? words.map((x) => <i key={x}>{x}</i>) : t.label}</span></motion.div>}
            {box && pic && <motion.div className="thing" style={{ width: tall * pic[1], height: tall, x: px, y: py, scale: ps }}><img {...picture(pic[0], tall * pic[1])} alt="" /></motion.div>}
            <motion.div className="book-at" style={{ y, left: box ? left : "4%", width: box ? book : "92%" }}><Workbook sheets={sheets} at={at} onPick={pick} file={`${t.label} Elite 2026.xlsx`} /></motion.div>
          </div>
          <div className="panel">
            <h1>{seo[t.slug].h1}</h1>
            <div className="pitch"><p>{up || still ? <>{SAYS[sheets[at].kind]} Sample numbers.</> : <>The {t.label} workbook for Excel. From $97, paid once.</>}</p><div className="two"><a className="button" href="#prices">See the prices</a><PlayLink film={t.slug} /></div></div>
          </div>
        </div>
      </section>
      <Vsl film={t.slug} line={hooks[t.slug][0]} pic={pic?.[0]} cta={["See the prices", "#prices"]} note={`The ${t.label} workbook, opened and explained on screen.`} />
      <section className="inside">
        <Rise as="h2">Every sheet in the file.</Rise>
        <p className="what">{what(t)}</p>
        <div className="inside-row">
          {parts.map(([name, b]) => (
            <div key={name}>
              <Rise className="inside-num"><Count to={b.sheets.length} /><span>sheets in {name}</span></Rise>
              <ol>{b.sheets.map((s, i) => <Rise as="li" key={s} delay={Math.min(i, 8) * 0.02}>{s}</Rise>)}</ol>
              <p>{b.formulas.toLocaleString("en-US")} formulas already written, and a {b.guide}-page guide that explains each sheet.</p>
            </div>
          ))}
        </div>
      </section>
      <section className="nums">
        <Rise as="h2">Six numbers, in plain words.</Rise>
        <Terms slug={t.slug} />
        <a className="plain" href={links.numbers}>Numbers for every business</a>
      </section>
      <Prices trade={t} />
      <Promise60 />
      <section className="ask"><Rise as="h2">Before you buy.</Rise><Questions list={tradeFaq(t)} /></section>
      <nav className="near" aria-label="Similar businesses"><span>Not quite your business?</span>{near(t).map((x) => <a className="plain" key={x.slug} href={`/industries/${x.slug}`}>{x.label}</a>)}<a className="plain" href={links.industries}>All 21</a></nav>
    </>
  );
}
