import { pic as picture } from "./pic.js";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Finder } from "./parts/Find.jsx";
import { PlayLink } from "./parts/Vsl.jsx";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (v, a, b) => clamp((v - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Sample jobs, in the order they are drawn (back to front) and first typed into the sheet.
// x: middle across the screen. up: middle above the floor. tall: height, as a share of the space. phone: x, y, height as a share of the width.
const jobs = [
  { job: "New roof", trade: "Roofing", img: "roof-b", ratio: 1536 / 882, billed: 18400, cost: 18090, x: 0.25, up: 0.4, tall: 0.6, phone: [0.3, 0.43, 0.32] },
  { job: "Site dig", trade: "Construction", img: "excavator", ratio: 857 / 883, billed: 6800, cost: 5900, x: 0.51, up: 0.4, tall: 0.76, phone: [0.72, 0.4, 0.52] },
  { job: "Truck load", trade: "Trucking", img: "truck", ratio: 762 / 716, billed: 3200, cost: 3140, x: 0.75, up: 0.36, tall: 0.68, phone: [0.5, 0.62, 0.36] },
  { job: "New AC", trade: "HVAC", img: "ac-b", ratio: 1047 / 964, billed: 9600, cost: 9190, x: 0.915, up: 0.31, tall: 0.5, phone: [0.85, 0.65, 0.3] },
  { job: "Planting", trade: "Landscaping", img: "plant", ratio: 806 / 951, billed: 1400, cost: 1130, x: 0.065, up: 0.3, tall: 0.58, phone: [0.13, 0.63, 0.34] },
  { job: "Lawn care", trade: "Lawn care", img: "mower", ratio: 829 / 726, billed: 180, cost: 62, x: 0.375, up: 0.24, tall: 0.44, phone: [0.32, 0.77, 0.28] },
  { job: "Office clean", trade: "Cleaning", img: "spray", ratio: 605 / 792, billed: 320, cost: 275, x: 0.625, up: 0.2, tall: 0.42, phone: [0.62, 0.79, 0.27] },
  { job: "Party pizzas", trade: "Restaurant", img: "pizza-a", ratio: 1588 / 1572, billed: 240, cost: 198, x: 0.17, up: 0.17, tall: 0.36, phone: [0.87, 0.83, 0.27] },
  { job: "Burst pipe", trade: "Plumbing", img: "wrench", ratio: 433 / 802, billed: 650, cost: 230, x: 0.83, up: 0.2, tall: 0.42, turn: 28, phone: [0.12, 0.87, 0.27] },
  { job: "Running shoes", trade: "Online shop", img: "shoes", ratio: 1445 / 839, billed: 90, cost: 86, x: 0.28, up: 0.1, tall: 0.21, phone: [0.36, 0.93, 0.15] },
  { job: "Tooth repair", trade: "Dental", img: "smile", ratio: 1892 / 974, billed: 480, cost: 385, x: 0.505, up: 0.1, tall: 0.2, phone: [0.62, 0.95, 0.14] },
  { job: "Week's rental", trade: "Airbnb", img: "key", ratio: 444 / 418, billed: 1100, cost: 640, x: 0.735, up: 0.09, tall: 0.18, phone: [0.89, 0.95, 0.13] },
].map((j) => ({ ...j, kept: j.billed - j.cost }));
const N = jobs.length;
const rank = jobs.map((j) => jobs.filter((o) => o.kept > j.kept).length);
const most = Math.max(...jobs.map((j) => j.kept));
const money = (n) => "$" + n.toLocaleString("en-US");
const FORMULA = "=B2-C2";

// What happens when, as a share of the scroll.
const T = { sheet: [0.04, 0.26], drop: 0.08, gap: 0.016, fall: 0.2, billed: [0.45, 0.54], cost: [0.54, 0.62], type: [0.64, 0.69], fill: [0.7, 0.78], sort: [0.82, 0.92] };
const sorted = (v) => ease(seg(v, ...T.sort));

function layout({ w, h }) {
  const phone = w < 760, side = phone ? 8 : w < 1100 ? 32 : 48;
  const width = Math.min(w - side * 2, 1500), left = (w - width) / 2, top = phone ? 8 : 16;
  const ribbon = !phone && h > 600 ? 34 : 0, tabs = h > 520 ? 32 : 0, title = phone ? 34 : 38, fx = 32, letters = 24;
  const head = title + ribbon + fx + letters;
  const row = Math.max(25, (h - top - head - tabs) / (N + 1));
  const gutter = phone ? 24 : 44;
  const cols = phone ? [0, 74, 74, 62] : w < 1100 ? [0, 120, 120, 170, 150] : [0, 0.15, 0.15, 0.24, 0.17].map((c) => c * (width - gutter));
  cols[0] = width - gutter - cols.reduce((a, b) => a + b, 0);
  return { phone, width, left, top, title, ribbon, fx, letters, tabs, row, gutter, cols, rows: top + head + row, pic: phone ? 30 : Math.min(64, row * 1.5), font: clamp(row * 0.5, 15, 19) };
}

function Thing({ t, i, p, box, l }) {
  const { w, h } = box;
  const u = Math.min(h * 0.98, w * 0.46);
  const tall = l.phone ? t.phone[2] * w : t.tall * u;
  const fromX = w * (l.phone ? t.phone[0] : t.x), fromY = l.phone ? h * t.phone[1] : h - t.up * u;
  const small = Math.min(l.row * 0.88, l.pic / t.ratio) / tall;
  const start = T.drop + (N - 1 - i) * T.gap, wide = tall * t.ratio;
  const go = (v) => ease(seg(v, start, start + T.fall));
  const toX = l.left + l.gutter + (l.phone ? 4 : 12) + l.pic / 2;
  const x = useTransform(p, (v) => fromX + (toX - fromX) * go(v) - wide / 2);
  const y = useTransform(p, (v) => fromY + (l.rows + l.row * (i + (rank[i] - i) * sorted(v) + 0.5) - fromY) * go(v) - tall / 2);
  const scale = useTransform(p, (v) => 1 + (small - 1) * go(v));
  return (
    <motion.div className="thing" style={{ width: wide, height: tall, x, y, scale, rotate: t.turn || 0 }}>
      <img {...picture(t.img, wide)} alt="" style={{ animationDelay: `${i * 0.05}s` }} />
    </motion.div>
  );
}

function Row({ t, i, p, l, s, grid }) {
  const y = useTransform(p, (v) => l.row * (i + (rank[i] - i) * sorted(v)));
  const show = i < s.kept;
  return (
    <motion.div className={s.done && rank[i] === 0 ? "xl-row best" : "xl-row"} style={{ y, height: l.row, gridTemplateColumns: grid }}>
      <span className="xl-job" style={{ paddingLeft: l.pic + (l.phone ? 9 : 26) }}>{i >= N - s.names && t.job}</span>
      <span className="num">{i < s.billed && money(t.billed)}</span>
      <span className="num">{i < s.cost && money(t.cost)}</span>
      <span className="num xl-kept"><i style={{ transform: `scaleX(${show ? t.kept / most : 0})` }} /><b>{show && money(t.kept)}</b></span>
      {!l.phone && <span>{i >= N - s.names && t.trade}</span>}
    </motion.div>
  );
}

function Sheet({ p, box, l }) {
  const read = (v) => ({
    names: jobs.filter((_, i) => v >= T.drop + (N - 1 - i) * T.gap + T.fall * 0.93).length, billed: Math.round(seg(v, ...T.billed) * N), cost: Math.round(seg(v, ...T.cost) * N),
    typed: Math.round(seg(v, ...T.type) * FORMULA.length), kept: Math.round(seg(v, ...T.fill) * N), sorting: v > T.sort[0], done: v > T.sort[1],
  });
  const [s, setS] = useState(() => read(p.get()));
  useMotionValueEvent(p, "change", (v) => { const n = read(v); setS((o) => (JSON.stringify(o) === JSON.stringify(n) ? o : n)); });
  const y = useTransform(p, (v) => (1 - ease(seg(v, ...T.sheet))) * (box.h + 20));
  const grid = l.cols.map((c) => c + "px").join(" ");
  const at = (c) => l.cols.slice(0, c).reduce((a, b) => a + b, 0);
  // The green box shows which cells are being filled, the way Excel does it.
  const pick = s.sorting ? null : s.typed ? { c: 3, r: 0, n: Math.max(1, s.kept) } : s.cost ? { c: 2, r: s.cost - 1, n: 1 } : s.billed ? { c: 1, r: s.billed - 1, n: 1 } : { c: 0, r: N - Math.max(1, s.names), n: 1 };
  const cell = s.sorting ? "A2" : pick.c === 3 ? "D2" : "ABC"[pick.c] + (pick.r + 2);
  const value = s.sorting ? "Sorted by Kept, most first" : pick.c === 3 ? FORMULA.slice(0, s.typed) : pick.c === 0 ? (s.names ? jobs[pick.r].job : "") : jobs[pick.r][pick.c === 1 ? "billed" : "cost"];
  return (
    <motion.div className="xl" aria-hidden="true" style={{ y, left: l.left, width: l.width, top: l.top, bottom: 0, fontSize: l.font }}>
      <div className="xl-title" style={{ height: l.title }}>Job profit.xlsx</div>
      {l.ribbon > 0 && <div className="xl-ribbon" style={{ height: l.ribbon }}><b>Home</b><span>Insert</span><span>Formulas</span><span>Data</span><span>View</span></div>}
      <div className="xl-fx" style={{ height: l.fx }}><span>{cell}</span><em>fx</em><b>{value}</b></div>
      <div className="xl-letters" style={{ height: l.letters, paddingLeft: l.gutter, gridTemplateColumns: grid }}>{l.cols.map((_, i) => <span key={i} className={pick && pick.c === i ? "on" : ""}>{"ABCDE"[i]}</span>)}</div>
      <div className="xl-body" style={{ height: l.row * (N + 1) }}>
        <div className="xl-gutter" style={{ width: l.gutter }}>{Array.from({ length: N + 1 }, (_, i) => <span key={i} style={{ height: l.row }}>{i + 1}</span>)}</div>
        <div className="xl-cells" style={{ left: l.gutter }}>
          <div className="xl-row xl-head" style={{ height: l.row, gridTemplateColumns: grid }}><span>Job</span><span className="num">Billed</span><span className="num">Costs</span><span className="num">Kept</span>{!l.phone && <span>Business</span>}</div>
          <div className="xl-rows">
            {jobs.map((t, i) => <Row key={t.img} t={t} i={i} p={p} l={l} s={s} grid={grid} />)}
            {pick && <div className="xl-pick" style={{ left: at(pick.c), width: l.cols[pick.c], top: pick.r * l.row, height: pick.n * l.row }}><i /></div>}
            {s.typed > 0 && !s.kept && <div className="xl-typing" style={{ left: at(3), width: l.cols[3], height: l.row }}>{FORMULA.slice(0, s.typed)}</div>}
          </div>
        </div>
      </div>
      {l.tabs > 0 && <div className="xl-tabs"><b>Jobs</b><span>Dashboard</span><span>Costs</span></div>}
    </motion.div>
  );
}

const LINES = [
  [0, "Ready-made for 21 kinds of business. From $97, paid once."],
  [0.16, "Every job you do gets a row in an Excel sheet."],
  [T.billed[0], "You type what you billed and what it cost."],
  [T.type[0], "The sheet works out what you kept. The formulas are already in it."],
  [T.sort[0], "The $18,400 roof kept $310. A $1,100 rental kept $460. Sample numbers."],
];

export default function Hero() {
  const root = useRef(null), field = useRef(null), probe = useRef(null);
  const [box, setBox] = useState(null);
  const [line, setLine] = useState(0);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const done = useMotionValue(1);
  const p = still ? done : scrollYProgress;
  useMotionValueEvent(scrollYProgress, "change", (v) => setLine(LINES.filter(([a]) => v >= a).length - 1 || 0));
  useLayoutEffect(() => {
    const m = () => {
      if (!field.current) return;
      const w = field.current.clientWidth, h = field.current.clientHeight;
      const r = probe.current.getBoundingClientRect().width / 100 || 2.6;
      setBox({ w, h, size: Math.min((w * 0.94) / r, h * (w < 760 ? 0.5 : 0.8)) });
    };
    m();
    const ro = new ResizeObserver(m); ro.observe(field.current);
    document.fonts?.ready.then(m);
    return () => ro.disconnect();
  }, []);
  const wordY = useTransform(p, (v) => `${-110 * ease(seg(v, 0.08, 0.3))}%`);
  const l = box && layout(box);
  return (
    <section ref={root} className={still ? "hero excel still" : "hero excel"}>
      <div className="stage">
        <div className="field" ref={field}>
          <span ref={probe} aria-hidden="true" className="wordprobe">Profit</span>
          {box && <motion.div className="word" aria-hidden="true" style={{ y: wordY }}><span style={{ fontSize: box.size }}>Profit</span></motion.div>}
          {box && <Sheet p={p} box={box} l={l} />}
          {box && jobs.map((t, i) => <Thing key={t.img} t={t} i={i} p={p} box={box} l={l} />)}
        </div>
        <div className="panel">
          <h1>Excel sheets that show what you kept.</h1>
          <div className="first">
            <Finder up />
            <div className="first-row"><p>{LINES[still ? 0 : line][1]}</p><PlayLink film="profitiqs" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
