import { useState } from "react";
import { links, EMAIL, PHONE } from "../links.js";
import { openFind, Glass } from "./Find.jsx";
import { trades } from "../trades.js";

export function Menu({ path }) {
  const [open, setOpen] = useState(false);
  const items = [["Industries", links.industries, "wide"], ["Products", links.products], ["Compare", links.compare], ["FAQ", links.faq, "wide"]];
  return (
    <header className="menu">
      <a className="brand" href={links.home}><img src="/logo-small.webp" alt="" width="30" height="37" />ProfitIQS</a>
      <nav aria-label="Main">
        <button className="menu-find" onClick={() => openFind({})}><Glass />Search</button>
        {items.map(([n, to, c]) => <a key={to} className={c} href={to} aria-current={path === to || (path.startsWith(to + "/")) ? "page" : undefined}>{n}</a>)}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-trades">
        {trades.map((t) => <a key={t.slug} href={`/industries/${t.slug}`}>{t.label}</a>)}
      </div>
      <div className="foot-row">
        <div><a href={links.products}>All products</a><a href={links.compare}>Compare</a><a href={links.about}>About</a><a href={links.how}>How it works</a><a href={links.numbers}>Numbers explained</a><a href={links.faq}>FAQ</a><a href={links.contact}>Contact</a><a href={links.affiliates}>Affiliates</a></div>
        <div><a href={links.legal}>Legal information</a><a href={links.privacy}>Privacy</a><a href={links.terms}>Terms</a><a href={links.refund}>Refunds</a><a href={links.disclaimer}>Disclaimer</a><a href={links.credits}>Photo credits</a></div>
        <div><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={`tel:${PHONE.replace(/ /g, "")}`}>{PHONE}</a><span>© 2026 ProfitIQS™. All rights reserved.</span></div>
      </div>
      <div className="foot-word" aria-hidden="true">ProfitIQS</div>
    </footer>
  );
}
