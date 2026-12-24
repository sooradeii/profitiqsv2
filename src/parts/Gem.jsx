import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { pictures } from "../trades.js";

// The page after checkout. Three seconds: the gem falls, lands, every business bursts out, "Thank you" stays.
const THINGS = Object.values(pictures);
const FILE = (n) => `/hero/m/${n}.webp`;
const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const STARS = [[24, 30, 1], [70, 20, 0.7], [78, 66, 0.9], [38, 78, 0.6]];

export function Celebrate({ children }) {
  const field = useRef(null), probe = useRef(null), still = useReducedMotion();
  const [b, setB] = useState(null), [run, setRun] = useState(0), [on, setOn] = useState(false);
  useLayoutEffect(() => {
    const m = () => {
      const w = field.current.clientWidth, h = field.current.clientHeight, stack = w < 760, [all, ...each] = [...probe.current.children].map((x) => x.getBoundingClientRect().width / 100);
      setB({ w, h, stack, size: stack ? Math.min((w * 0.94) / Math.max(...each), h * 0.36) : Math.min((w * 0.95) / all, h * 0.7) });
    };
    m(); const ro = new ResizeObserver(m); ro.observe(field.current); document.fonts?.ready.then(m); return () => ro.disconnect();
  }, []);
  // Wait for the pictures (two seconds at most), so nothing pops in half way.
  useEffect(() => {
    let live = true;
    const load = (n) => { const i = new Image(); i.src = FILE(n); return i.decode().catch(() => {}); };
    Promise.race([Promise.all(["gem", ...THINGS.map((t) => t[0])].map(load)), new Promise((r) => setTimeout(r, 2000))]).then(() => live && setRun(1));
    return () => { live = false; };
  }, []);
  useEffect(() => { if (!run || still) return; setOn(true); const t = setTimeout(() => setOn(false), 3000); return () => clearTimeout(t); }, [run, still]);
  const again = useCallback(() => { if (!on) setRun((n) => n + 1); }, [on]);
  const words = ["Thank", "you"];
  return (
    <section className="top thanks">
      <div className="top-field" ref={field}>
        <span ref={probe} className="wordprobe" aria-hidden="true"><span>Thank you</span>{words.map((x) => <span key={x}>{x}</span>)}</span>
        {b && run > 0 && <>
          {!still && <motion.i key={"r" + run} className="wave" initial={{ scale: 0, opacity: 1 }} animate={{ scale: 1, opacity: [1, 1, 0] }} transition={{ delay: 0.42, duration: 1.1, ease: [0.16, 1, 0.3, 1] }} style={{ width: b.w * 1.5, height: b.w * 1.5, left: b.w / 2 - b.w * 0.75, top: b.h / 2 - b.w * 0.75 }} />}
          <motion.div key={"w" + run} className={"word" + (b.stack ? " stack" : "")} aria-hidden="true" initial={still ? false : { y: b.h, scale: 0.7 }} animate={{ y: 0, scale: 1 }} transition={{ delay: 1.35, type: "spring", stiffness: 120, damping: 15 }}><span style={{ fontSize: b.size }}>{b.stack ? words.map((x) => <i key={x}>{x}</i>) : "Thank you"}</span></motion.div>
          <Burst key={"b" + run} b={b} still={still} on={on} />
          <Stone key={"g" + run} b={b} still={still} onClick={again} />
        </>}
      </div>
      <div className="panel">{children}</div>
    </section>
  );
}

// Every business flies out. Some land beside the gem and stay, the rest fall off the page.
const STAY = ["roof-b", "truck", "pizza-a", "excavator", "smile", "plant", "car", "mower", "spray", "ac-b", "opensign", "shoes"];
const bits = [...THINGS, ...Array.from({ length: 20 }, () => ["gem", 1])];
function Burst({ b, still, on }) {
  const keep = b.stack ? 6 : 12, side = keep / 2, gem = Math.min(b.h * 0.72, b.w * 0.6) * (b.stack ? 0.66 : 0.7);
  return bits.map(([n, r], i) => {
    const small = n === "gem", seat = small ? -1 : STAY.slice(0, keep).indexOf(n), stays = seat >= 0;
    if (!stays && (still || !on)) return null;
    const a = -Math.PI * (-0.04 + 1.08 * ((i * 0.618) % 1)), far = 0.5 + 0.5 * rnd(i, 1);
    const slot = (b.w / 2 - gem / 2) / side;
    const tall = small ? 16 + 26 * rnd(i, 2) : stays ? Math.min(b.h * (b.stack ? 0.17 : 0.3), (slot * (b.stack ? 1.25 : 1.3)) / r) : Math.min(b.h * 0.3, b.w * 0.2) * (0.75 + 0.4 * rnd(i, 2)) / Math.max(1, Math.sqrt(r));
    const x = Math.cos(a) * b.w * 0.5 * far, y = Math.sin(a) * b.h * 0.4 * far - b.h * 0.04, turn = (rnd(i, 3) - 0.5) * (small ? 700 : 130), d = 0.44 + rnd(i, 4) * 0.12;
    const left = seat % 2 === 0, k = Math.floor(seat / 2);
    const sx = (left ? -1 : 1) * (gem / 2 + slot * (k + 0.5)), sy = b.h / 2 - tall / 2 - 12 - (k % 2) * 16;
    const end = stays ? [sx, sy, 0] : [x * 1.35, b.h * 0.5 + tall * 1.3, turn];
    return (
      <motion.img key={i} className="bit" src={FILE(n)} alt="" style={{ height: tall, width: tall * r, left: b.w / 2 - (tall * r) / 2, top: b.h / 2 - tall / 2 }}
        initial={still ? false : { x: 0, y: 0, scale: 0, rotate: 0 }}
        animate={still ? { x: end[0], y: end[1], scale: 1, rotate: 0 } : { x: [0, x, x * 1.06, end[0]], y: [0, y, y + 14, end[1]], scale: [0, stays ? 1.35 : 1, stays ? 1.35 : 1, 1], rotate: [0, turn * 0.6, turn * 0.7, end[2]] }}
        transition={still ? { duration: 0 } : { delay: d, duration: 2.15, times: [0, 0.26, 0.42, 1], ease: [[0.12, 0.9, 0.3, 1], "linear", stays ? [0.5, 0, 0.3, 1] : [0.6, 0, 0.9, 0.6]] }} />
    );
  });
}

function Stone({ b, still, onClick }) {
  const big = Math.min(b.h * 0.72, b.w * 0.6), end = b.stack ? 0.66 : 0.7, rest = b.h / 2 - (big * end) / 2 - (b.stack ? 10 : 18);
  const y = useMotionValue(still ? rest : -b.h), s = useMotionValue(still ? end : 1), turn = useMotionValue(still ? 0 : -300);
  const mx = useSpring(0, { stiffness: 90, damping: 14 }), my = useSpring(0, { stiffness: 90, damping: 14 });
  const rx = useTransform(my, (v) => v * -22), ry = useTransform(mx, (v) => v * 28);
  useEffect(() => {
    if (still) return;
    const all = [
      animate(y, 0, { duration: 0.46, ease: [0.5, 0, 0.9, 0.7] }),
      animate(turn, 0, { duration: 1, ease: [0.2, 0.8, 0.3, 1] }),
      animate(s, [1, 1.16, 1], { delay: 0.44, duration: 0.5 }),
    ];
    const t = setTimeout(() => all.push(animate(y, rest, { type: "spring", stiffness: 110, damping: 14 }), animate(s, end, { type: "spring", stiffness: 110, damping: 14 })), 1350);
    return () => { clearTimeout(t); all.forEach((a) => a.stop()); };
  }, []);
  useEffect(() => { if (still) { y.set(rest); s.set(end); } }, [rest, end, still]);
  useEffect(() => {
    if (still) return;
    const m = (e) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    window.addEventListener("pointermove", m); return () => window.removeEventListener("pointermove", m);
  }, [still]);
  return (
    <motion.button className="stone" onClick={onClick} aria-label="Celebrate again" style={{ width: big, height: big, left: b.w / 2 - big / 2, top: b.h / 2 - big / 2, y, scale: s, rotate: turn, rotateX: rx, rotateY: ry, transformPerspective: 900 }}>
      <img src={FILE("gem")} alt="" />
      {STARS.map(([l, t, k], i) => <i key={i} className="glint" style={{ left: l + "%", top: t + "%", "--k": k, animationDelay: `${0.5 + i * 0.7}s` }} />)}
    </motion.button>
  );
}
