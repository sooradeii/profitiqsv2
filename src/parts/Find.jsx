import { pic as picture } from "../pic.js";
import { useEffect, useRef, useState } from "react";
import { pictures } from "../trades.js";
import { search } from "../search.js";
import { EMAIL } from "../links.js";

export const Glass = () => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>;
export const openFind = (detail) => window.dispatchEvent(new CustomEvent("find", { detail }));

export const requestMail = (q) => {
  const name = q.trim().replace(/\s+/g, " ").slice(0, 60);
  return {
    subject: `New workbook request: ${name || "my business"}`,
    body: `Hi ProfitIQS,

I could not find a workbook for my business, so please make one.

My business: ${name}
What I sell or do:
How I charge (per job, hour, month, item):
My biggest costs:
What I want to see every month:
Country and currency:

My name:

Thank you`,
  };
};
export const affiliateMail = {
  subject: "Affiliate",
  body: `Hi ProfitIQS,

I want to promote ProfitIQS. Please tell me how to get my link.

My Digistore24 ID:
Where I will share it (website, channel, email list):
The businesses my audience runs:

My name:

Thank you`,
};

// A ready-made email: change it here, then copy it or open it in the mail app.
export function Mail({ mail, own, children }) {
  const [body, setBody] = useState(mail.body), [said, setSaid] = useState(""), [typed, setTyped] = useState("");
  const subject = own ? typed.trim() || "A question for ProfitIQS" : mail.subject, q = encodeURIComponent, lines = q(body.replace(/\n/g, "\r\n"));
  useEffect(() => { setBody(mail.body); setSaid(""); }, [mail.body]);
  const copy = async () => {
    const all = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`;
    try { await navigator.clipboard.writeText(all); setSaid("Copied. Paste it into a new email."); } catch { setSaid("Your browser blocked copying. Select the text and copy it."); }
  };
  return (
    <div className="mail">
      {children}
      <dl><div><dt>To</dt><dd>{EMAIL}</dd></div><div><dt>Subject</dt><dd>{own ? <input aria-label="Subject" value={typed} onChange={(e) => { setTyped(e.target.value); setSaid(""); }} placeholder="What is it about?" /> : subject}</dd></div></dl>
      <textarea aria-label="Your email" value={body} onChange={(e) => { setBody(e.target.value); setSaid(""); }} rows={12} spellCheck="false" />
      <div className="mail-go"><button className="button" onClick={copy}>Copy the email</button><a className="plain" href={`mailto:${EMAIL}?subject=${q(subject)}&body=${lines}`}>Open in my mail app</a><a className="plain" target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${q(EMAIL)}&su=${q(subject)}&body=${lines}`}>Open in Gmail</a></div>
      <p className="mail-said" role="status">{said}</p>
    </div>
  );
}
export function AskForOne({ q }) {
  const name = q.trim();
  return (
    <Mail mail={requestMail(q)}>
      <h3>{name ? `No “${name}” workbook yet. We can make one for you.` : "We can make one for your business."}</h3>
      <p>The email is ready. Fill in the lines and send it to us. Need something today? <a className="plain" href="/industries/small-business">Small Business</a> fits most other trades.</p>
    </Mail>
  );
}

// The search field with results that open above or below it.
export function Finder({ up, autoFocus, start = "" }) {
  const [q, setQ] = useState(start), [open, setOpen] = useState(false), box = useRef(null);
  const hits = search(q), typed = q.trim();
  const show = typed ? hits.slice(0, 6) : [];
  const move = (e) => {
    if (e.key === "Escape") { setOpen(false); return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const all = [...box.current.querySelectorAll("input, .finder-list a, .finder-list button")], i = all.indexOf(document.activeElement);
    e.preventDefault(); all[Math.max(0, Math.min(all.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))]?.focus();
  };
  const go = (e) => { e.preventDefault(); if (!typed) return box.current.querySelector("input").focus(); if (hits.length) location.href = `/industries/${hits[0].slug}`; else openFind({ ask: typed }); };
  return (
    <form className={"finder" + (up ? " up" : "")} ref={box} role="search" onSubmit={go} onKeyDown={move} onFocus={() => setOpen(true)} onBlur={(e) => { if (!box.current.contains(e.relatedTarget)) setOpen(false); }}>
      <Glass />
      <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} placeholder="What business do you run?" aria-label="What business do you run?" autoComplete="off" autoFocus={autoFocus} enterKeyHint="search" />
      <button className="button">Find it</button>
      {open && typed && (
        <div className="finder-list">
          {show.map((t) => <a key={t.slug} href={`/industries/${t.slug}`}><img {...picture(pictures[t.slug][0], 60)} alt="" /><b>{t.label}</b></a>)}
          <button type="button" onClick={() => openFind({ ask: typed })}>{show.length ? "Not here? Ask us to make it" : <><b>No “{typed}” workbook yet.</b><span>Ask us to make it</span></>}</button>
        </div>
      )}
    </form>
  );
}

// Opens over any page: from the menu, or when nothing matches.
export function FindDialog() {
  const ref = useRef(null), [now, setNow] = useState(null);
  useEffect(() => {
    const on = (e) => { setNow({ ...e.detail, n: Date.now() }); if (!ref.current.open) ref.current.showModal(); };
    window.addEventListener("find", on); return () => window.removeEventListener("find", on);
  }, []);
  const close = () => ref.current.close();
  return (
    <dialog ref={ref} className="over" aria-label={now?.ask ? "Ask for a workbook" : "Find your business"} onClose={() => setNow(null)} onClick={(e) => e.target === ref.current && close()}>
      {now && <div key={now.n}>
        <button className="over-close" onClick={close}>Close</button>
        {now.ask ? <AskForOne q={now.ask} /> : <><h2>What business do you run?</h2><Finder autoFocus /></>}
      </div>}
    </dialog>
  );
}
