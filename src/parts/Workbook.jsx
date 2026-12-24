import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const isNum = (t) => /^[($-]?[$(]?-?[\d,.]+[%x]?\)?$|^\d+\/100$/i.test(t.trim());
const mood = (t) => {
  const s = t.toLowerCase();
  if (/^(ok|on target|healthy|green|low|good|excellent|strong|pass|above target|on track|clear|normal)$/.test(s)) return "good";
  if (/^(red|high|below target|critical|leak|at risk|poor|high risk)$/.test(s) || /^(high |low margin)/.test(s)) return "bad";
  if (/^(medium|watch|yellow|monitor|review|warning|amber|fair)$/.test(s)) return "mid";
  return "";
};

// One sheet from a real workbook: either the dashboard numbers or a table.
export function SheetView({ sheet }) {
  if (sheet.kind === "dashboard")
    return (
      <div className="kpis">
        {sheet.items.map(([k, v], i) => (
          <motion.div key={k + i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.035, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            <span>{k}</span><b className={v.length > 11 ? "long" : ""}>{v}</b>
          </motion.div>
        ))}
      </div>
    );
  const right = sheet.head.map((_, i) => sheet.rows.filter((r) => isNum(r[i]) || r[i] === "-").length > sheet.rows.length / 2);
  return (
    <div className="tablebox" tabIndex={0} role="region" aria-label={sheet.name}>
      <table>
        <thead><tr>{sheet.head.map((h, i) => <th key={i} className={right[i] ? "num" : ""}>{h}</th>)}</tr></thead>
        <tbody>
          {sheet.rows.map((r, j) => (
            <motion.tr key={j} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: j * 0.03, duration: 0.3 }}>
              {r.map((c, i) => <td key={i} className={(right[i] ? "num" : "") + (c.length < 24 ? " short" : "")}>{mood(c) ? <span className={"mood " + mood(c)}>{c}</span> : <span className={/^[(-]\$?|^\$?\(/.test(c) && c.length > 1 ? "minus" : ""}>{c}</span>}</td>)}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Workbook({ sheets, file, at, onPick }) {
  const s = sheets[at];
  const bar = useRef(null);
  useEffect(() => { const b = bar.current, t = b?.children[at]; if (t) b.scrollTo({ left: t.offsetLeft - 60, behavior: "smooth" }); }, [at]);
  if (!s) return null;
  return (
    <div className="book">
      <div className="xl-title">{file}</div>
      <div className="book-name">{s.name}</div>
      <div className="book-body"><SheetView key={s.name} sheet={s} /></div>
      <div className="book-tabs" ref={bar} role="tablist" aria-label="Sheets">
        {sheets.map((x, i) => <button key={x.name} role="tab" aria-selected={i === at} onClick={() => onPick(i)}>{x.name}</button>)}
      </div>
    </div>
  );
}

// What each kind of sheet is for, in one plain line.
export const SAYS = {
  dashboard: "The whole business on one page.",
  money: "Line by line, what each one really made.",
  health: "One score out of 100, and what pulls it down.",
  leak: "It points at the places money gets out.",
  cash: "Cash in and cash out, month by month.",
  forecast: "The next twelve months, worked out from your own numbers.",
  kpi: "Your targets next to what really happened.",
};
