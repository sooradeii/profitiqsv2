import { useEffect, useMemo, useRef, useState } from "react";
import { motion, MotionConfig, useInView } from "framer-motion";
import { trades } from "./jobs.js";

const usd = (n) => "$" + n.toLocaleString("en-US");
const ease = [0.22, 1, 0.36, 1];

export default function Jobs() {
  const [trade, setTrade] = useState(0);
  const [by, setBy] = useState("billed");
  const touched = useRef(false);
  const root = useRef(null);
  const seen = useInView(root, { once: true, amount: 0.6 });
  const t = trades[trade];
  const rows = useMemo(() => [...t.rows].sort((a, b) => b[by] - a[by]), [t, by]);
  const biggest = t.rows.reduce((a, b) => (b.billed > a.billed ? b : a));

  // Shows the re-sort once by itself when it comes into view, unless the visitor got there first.
  useEffect(() => {
    if (!seen) return;
    const id = setTimeout(() => !touched.current && setBy("kept"), 1600);
    return () => clearTimeout(id);
  }, [seen]);
  const pick = (fn) => { touched.current = true; fn(); };

  return (
    <MotionConfig reducedMotion="user">
      <section className="jobs" ref={root}>
        <h2>Same month, two lists.</h2>

        <div className="controls">
          <div className="trades" role="group" aria-label="Kind of business">
            {trades.map((x, i) => (
              <button key={x.name} aria-pressed={i === trade} onClick={() => pick(() => setTrade(i))}>{x.name}</button>
            ))}
          </div>
          <div className="switch" role="group" aria-label="Sort by">
            {[["billed", "What you billed"], ["kept", "What you kept"]].map(([k, label]) => (
              <button key={k} aria-pressed={by === k} onClick={() => pick(() => setBy(k))}>
                {by === k && <motion.span className="thumb" layoutId="thumb" transition={{ duration: 0.45, ease }} />}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <ol className={`ledger by-${by}`}>
          {rows.map((r) => (
            <motion.li layout="position" key={t.name + r.name} className={r === biggest ? "biggest" : ""}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ layout: { duration: 0.9, ease }, opacity: { duration: 0.4 } }}>
              <span className="job">{r.name}</span>
              <span className="why">{r.why}</span>
              <span className="billed">{usd(r.billed)}</span>
              <span className="kept">{usd(r.kept)}</span>
            </motion.li>
          ))}
        </ol>
        <p className="verdict" aria-live="polite">
          {by === "kept" ? <>The biggest {t.unit} billed {usd(biggest.billed)} and kept {usd(biggest.kept)}.</> : <>Looks like a good month. Now sort by what you kept.</>}
          <span> Sample numbers.</span>
        </p>
      </section>
    </MotionConfig>
  );
}
