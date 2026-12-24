import { useRef, useState } from "react";
import { Mail } from "./Find.jsx";

// Ready-made support emails. Customers are in other countries, so everything goes by email, never by phone.
const mail = (label, subject, text, own) => ({ label, subject, own, body: `Hi ProfitIQS,\n\n${text}\n\nMy name:\n\nThank you` });
const ORDER = "Digistore24 order number:\nEmail address I paid with:\nWorkbook I bought:";
const before = mail("A question before I buy", "A question before I buy", "I have a question before I buy.\n\nMy business:\nWorkbook I am looking at:\nMy question:");
const bought = [
  mail("My files did not arrive", "My files did not arrive", `I paid, but I cannot find my files. I looked in spam and promotions too.\n\n${ORDER}\n\nPlease send me the download again.`),
  mail("A file does not open", "A file does not open", `One of my files does not open.\n\n${ORDER}\nName of the file:\nExcel version (365, 2021, Mac, other):\nWhat I see on the screen:`),
  mail("I need help using it", "Help using my workbook", `I need help with my workbook.\n\n${ORDER}\nSheet I am on:\nWhat I want to do:\nWhat happens instead:`),
  mail("I bought the wrong one", "I bought the wrong workbook", `I bought the wrong workbook. Please tell me what we can do.\n\n${ORDER}\nWorkbook I need:`),
  mail("A question about my payment", "A question about my payment", `I have a question about my payment.\n\n${ORDER}\nDate and amount:\nMy question:`),
];
const other = { ...mail("Something else", "", "", true), body: "Hi ProfitIQS,\n\n" };

export function Support({ title, as: H = "h2", first }) {
  const list = [...(first ? [before] : []), ...bought, other], [at, setAt] = useState(0), now = list[at], box = useRef(null);
  // On a phone the email sits under the list, so bring it into view.
  const pick = (i) => { setAt(i); if (innerWidth <= 900) requestAnimationFrame(() => box.current.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })); };
  return (
    <section className="support" id="help">
      <div className="support-pick">
        <H>{title}</H>
        <p>Pick what you need. The email is ready, just fill in the lines.</p>
        <ul>{list.map((x, i) => <li key={x.label}><button aria-pressed={i === at} onClick={() => pick(i)}>{x.label}</button></li>)}</ul>
      </div>
      <div className="support-mail" ref={box}><Mail key={now.label} mail={now} own={now.own}><p>Never send card numbers or passwords.</p></Mail></div>
    </section>
  );
}
