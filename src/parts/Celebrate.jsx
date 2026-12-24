import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pictures } from "../trades.js";

// The page after checkout. Three seconds: their workbook lands, fills itself in, and every business celebrates.
const THINGS = Object.values(pictures);
const FILE = (n) => `/hero/m/${n}.webp`;
const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

export function Celebrate({ children }) {
  const field = useRef(null), probe = useRef(null), still = useReducedMotion();
  const [b, setB] = useState(null), [run, setRun] = useState(0), [on, setOn] = useState(false);
  useLayoutEffect(() => {
    const m = () => {
      const w = field.current.clientWidth, h = field.current.clientHeight, stack = w < 760, [all, ...each] = [...probe.current.children].map((x) => x.getBoundingClientRect().width / 100);
      if (!stack) return setB({ w, h, stack, pad: 0, size: Math.min((w * 0.95) / all, h * 0.7) });
      // Phone: the words must fit above the workbook. Two lines when there is room, one line on short screens.
      const c = card({ w, h, stack }), room = h - c.lift - c.h - 12, one = Math.min((w * 0.93) / all, room / 1.1), two = Math.min((w * 0.94) / Math.max(...each), (room - 12) / 1.96), lines = two > one * 1.15;
      setB({ w, h, stack, lines, size: lines ? two : one, pad: Math.max(0, (room - (lines ? two * 1.9 : one * 1.02)) / 2) });
    };
    m(); const ro = new ResizeObserver(m); ro.observe(field.current); document.fonts?.ready.then(m); return () => ro.disconnect();
  }, []);
  // Wait for the pictures (two seconds at most), so nothing pops in half way.
  useEffect(() => {
    let live = true;
    const load = (n) => { const i = new Image(); i.src = FILE(n); return i.decode().catch(() => {}); };
    Promise.race([Promise.all(THINGS.map((t) => t[0]).map(load)), new Promise((r) => setTimeout(r, 2000))]).then(() => live && setRun(1));
    return () => { live = false; };
  }, []);
  useEffect(() => { if (!run || still) return; setOn(true); const t = setTimeout(() => setOn(false), 3600); return () => clearTimeout(t); }, [run, still]);
  const again = useCallback(() => { if (!on) setRun((n) => n + 1); }, [on]);
  const words = ["Thank", "you"];
  return (
    <section className="top thanks">
      <div className="top-field" ref={field}>
        <span ref={probe} className="wordprobe" aria-hidden="true"><span>Thank you</span>{words.map((x) => <span key={x}>{x}</span>)}</span>
        {b && run > 0 && <>
          {!still && <motion.i key={"r" + run} className="wave" initial={{ scale: 0, opacity: 1 }} animate={{ scale: 1, opacity: [1, 1, 0] }} transition={{ delay: 1.3, duration: 1.1, ease: [0.16, 1, 0.3, 1] }} style={{ width: b.w * 1.5, height: b.w * 1.5, left: b.w / 2 - b.w * 0.75, top: b.h / 2 - b.w * 0.75 }} />}
          <motion.div key={"w" + run} className={"word" + (b.lines ? " stack" : "")} aria-hidden="true" initial={still ? false : { y: b.h, scale: 0.7 }} animate={{ y: 0, scale: 1 }} transition={{ delay: 1.45, type: "spring", stiffness: 120, damping: 15 }}><span style={{ fontSize: b.size, marginTop: b.pad }}>{b.lines ? words.map((x) => <i key={x}>{x}</i>) : "Thank you"}</span></motion.div>
          <Burst key={"b" + run} b={b} still={still} on={on} />
          <Yours key={"g" + run} b={b} still={still} onClick={again} />
        </>}
      </div>
      <div className="panel">{children}</div>
    </section>
  );
}

const ROWS = [["Your order", "Paid"], ["Times you pay", "1"], ["Monthly bill", "$0"], ["Yours to keep", "Yes"]];
const card = (b) => (b.stack ? { w: Math.min(b.w * 0.86, 360), h: 34 + 4 * 38, lift: b.h * 0.15 } : { w: Math.min(b.w * 0.36, 540), h: 40 + 4 * Math.min(52, b.h * 0.085), lift: 18 });

// The workbook they just bought. It comes up big, the cells fill in, then it settles under "Thank you".
function Yours({ b, still, onClick }) {
  const c = card(b), rest = b.h / 2 - c.h / 2 - c.lift, big = b.stack ? 1.08 : Math.min(1.7, (b.h * 0.86) / c.h);
  return (
    <motion.button className={"yours" + (still ? " still" : "")} onClick={onClick} aria-label="Celebrate again" style={{ width: c.w, height: c.h, left: b.w / 2 - c.w / 2, top: b.h / 2 - c.h / 2 }}
      initial={still ? false : { y: b.h, scale: big, rotate: -7 }}
      animate={still ? { y: rest, scale: 1, rotate: 0 } : { y: [b.h, 0, 0, rest], scale: [big, big, big * 1.05, 1], rotate: [-7, 0, 0, 0] }}
      transition={still ? { duration: 0 } : { duration: 2, times: [0, 0.2, 0.66, 1], ease: [[0.16, 1, 0.3, 1], "linear", [0.6, 0, 0.2, 1]] }}>
      <b>Your workbook.xlsx</b>
      {ROWS.map(([k, v], i) => <span key={k} style={{ "--d": `${0.4 + i * 0.22}s` }}><i>{k}</i><em>{v}</em></span>)}
    </motion.button>
  );
}

// Every business jumps out with the paper. Some land beside the workbook and stay, the rest fall off the page.
const STAY = ["truck", "roof-b", "pizza-a", "excavator", "spray", "plant", "mower", "ac-b"];
const PAPER = ["#2563eb", "#ffffff", "#1f9d57", "#ffc928", "#ff6b4a", "#93b8ff"];
const bits = [...THINGS, ...Array.from({ length: 46 }, () => [null, 1])];
function Burst({ b, still, on }) {
  const keep = b.stack ? 5 : 8, c = card(b);
  return bits.map(([n, r], i) => {
    const seat = n ? STAY.slice(0, keep).indexOf(n) : -1, stays = seat >= 0;
    if (!stays && (still || !on)) return null;
    const a = -Math.PI * (-0.06 + 1.12 * ((i * 0.618) % 1)), far = (n ? 0.5 : 0.25) + (n ? 0.5 : 0.8) * rnd(i, 1);
    const slot = b.stack ? b.w / keep : (b.w / 2 - c.w / 2 - 44) / (keep / 2);
    const tall = !n ? 9 + 13 * rnd(i, 2) : stays ? Math.min(b.h * (b.stack ? 0.13 : 0.34), (slot * (b.stack ? 0.96 : 1.16)) / r) : Math.min(b.h * 0.3, b.w * 0.2) * (0.75 + 0.4 * rnd(i, 2)) / Math.max(1, Math.sqrt(r));
    const wide = n ? tall * r : tall * (1.6 + rnd(i, 5));
    const x = Math.cos(a) * b.w * 0.5 * far, y = Math.sin(a) * b.h * 0.42 * far - b.h * 0.05, turn = (rnd(i, 3) - 0.5) * (n ? 130 : 900), d = 1.3 + rnd(i, 4) * 0.14;
    const k = Math.floor(seat / 2);
    const sx = b.stack ? -b.w / 2 + slot * (seat + 0.5) : (seat % 2 ? 1 : -1) * (c.w / 2 + 12 + slot * (k + 0.5)), sy = b.h / 2 - tall / 2 - 10;
    const end = stays ? [sx, sy, 0] : [x * 1.35, b.h * 0.5 + tall * 1.5, turn];
    const go = still ? { initial: false, animate: { x: end[0], y: end[1], scale: 1, rotate: 0 }, transition: { duration: 0 } } : {
      initial: { x: 0, y: 0, scale: 0, rotate: 0 },
      animate: { x: [0, x, x * 1.06, end[0]], y: [0, y, y + 12, end[1]], scale: [0, stays ? 1.2 : 1, stays ? 1.2 : 1, 1], rotate: [0, turn * 0.6, turn * 0.7, end[2]] },
      transition: { delay: d, duration: n ? 1.65 : 2, times: [0, 0.3, 0.42, 1], ease: [[0.12, 0.9, 0.3, 1], "linear", stays ? [0.5, 0, 0.3, 1] : [0.6, 0, 0.9, 0.6]] },
    };
    const at = { height: tall, width: wide, left: b.w / 2 - wide / 2, top: b.h / 2 - tall / 2 };
    return n ? <motion.img key={i} className={"bit" + (stays && !still ? " hop" : "")} src={FILE(n)} alt="" style={{ ...at, "--d": `${3 + (sx / b.w + 0.5) * 0.7}s` }} {...go} />
      : <motion.i key={i} className="bit" style={{ ...at, background: PAPER[i % PAPER.length] }} {...go} />;
  });
}
