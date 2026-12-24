import { pic as picture } from "../pic.js";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { pictures } from "../trades.js";

// The first screen of the smaller pages: one giant word, one or more real objects in front of it.
const SIZE = Object.fromEntries(Object.values(pictures));
export function Top({ word, things = [], card, children }) {
  const split = things.length === 1 || !!card;
  const ref = useRef(null), probe = useRef(null), still = useReducedMotion();
  const [b, setB] = useState(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(p, [0, 1], still ? [0, 0] : [0, -140]);
  useLayoutEffect(() => {
    const m = () => { const f = ref.current; if (f) setB({ w: f.clientWidth, h: f.clientHeight, size: Math.min((f.clientWidth * (split && f.clientWidth > 760 ? 0.58 : 0.95)) / (probe.current.getBoundingClientRect().width / 100), f.clientHeight * (split && f.clientWidth <= 760 ? 0.55 : split ? 0.95 : 0.78)) }); };
    m(); const ro = new ResizeObserver(m); ro.observe(ref.current); document.fonts?.ready.then(m); return () => ro.disconnect();
  }, []);
  return (
    <section className="top">
      <div className={"top-field" + (split ? " split" : "")} ref={ref}>
        <span ref={probe} className="wordprobe" aria-hidden="true">{word}</span>
        {b && <motion.div className="word" aria-hidden="true" style={{ y }}><span style={{ fontSize: b.size }}>{word}</span></motion.div>}
        {b && card && <motion.div className="top-card" initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{card}</motion.div>}
        {b && things.map((n, i) => <Thing key={n} n={n} i={i} total={things.length} b={b} p={p} still={still} />)}
      </div>
      <div className="panel">{children}</div>
    </section>
  );
}
function Thing({ n, i, total, b, p, still }) {
  const r = SIZE[n], phone = b.w < 760;
  const slot = (b.w * 0.94) / total;
  const one = total === 1, pile = phone && total > 1; // on a phone they overlap, so each one stays big
  const h = one ? Math.min(b.h * (phone ? 0.56 : 0.86), (b.w * (phone ? 0.8 : 0.36)) / r) : pile ? Math.min(b.h * 0.5, (b.w * 0.46) / r) : Math.min(b.h * 0.62, (slot * 0.96) / r), w = h * r;
  const x = one ? b.w * (phone ? 0.5 : 0.79) - w / 2 : pile ? (b.w + 28 - w) * (i / (total - 1)) - 14 : b.w * 0.03 + slot * (i + 0.5) - w / 2;
  const top = one && !phone ? (b.h - h) / 2 : b.h - h - (one ? 0 : (i % 2) * 18) - 14;
  const y = useTransform(p, [0, 1], still ? [0, 0] : [0, 60 + (i % 3) * 70]);
  return <motion.div className="thing" style={{ width: w, height: h, x, top, y }}><img style={{ animationDelay: `${i * 0.06}s` }} {...picture(n, w)} alt="" /></motion.div>;
}
