import { pic as picture } from "../pic.js";
import { Celebrate } from "../parts/Gem.jsx";
import legal from "../data/legal.json";
import { useState } from "react";
import hooks from "../data/hooks.json";
import sizes from "../data/kits.json";
import { trades, TIERS, pictures } from "../trades.js";
import { search } from "../search.js";
import { affiliateMail, AskForOne, Glass, Mail } from "../parts/Find.jsx";
import { PlayLink, Vsl } from "../parts/Vsl.jsx";
import { links, EMAIL, PHONE } from "../links.js";
import { Top } from "../parts/Top.jsx";
import { Questions, Rise, Terms } from "../parts/Blocks.jsx";

export function Legal({ page }) {
  const linkify = (s) => s.split(/(support@profitiqs\.com)/).map((x, i) => (x === EMAIL ? <a key={i} href={`mailto:${EMAIL}`}>{x}</a> : x));
  return <article className="prose">{legal[page].map(([T, s], i) => <T key={i}>{linkify(s)}</T>)}</article>;
}
export function Faq() {
  return <section className="ask tall"><div><h1>Questions people ask first.</h1><p>Not here? Write to <a className="plain" href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div><Questions /></section>;
}
export function Contact() {
  return (
    <section className="contact">
      <h1>Write to us.</h1>
      <a className="huge" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <div><p>Your message is read directly, not passed through a ticket system. For a product problem, tell us the product, the edition, what you tried to do and what happened instead.</p><p>Prefer the phone?<br /><a className="plain" href={`tel:${PHONE.replace(/ /g, "")}`}>{PHONE}</a></p></div>
    </section>
  );
}
export function About() {
  return (
    <>
      <Top word="Profit" things={["pizza-a"]}><h1>Most owners see revenue. Fewer see profit.</h1><div className="pitch"><p>ProfitIQS makes Excel workbooks that show both, job by job.</p><a className="button" href={links.industries}>Find my business</a></div></Top>
      <section className="story">
        <Rise as="p">A repair order, a rental unit and a billable hour are not the same thing. So one spreadsheet for everybody never quite fits.</Rise>
        <Rise as="p">ProfitIQS builds a separate workbook for each of 21 kinds of business, around how that business really works.</Rise>
        <Rise as="p">You get the real Excel files. No monthly bill and no login that can be switched off.</Rise>
        <Rise as="p">It is built and run by one person, Sabari B. It is not backed by investors and has no link to other products with a similar name.</Rise>
      </section>
    </>
  );
}
const PHASES = [["Launch", 90, "Oct 17, 2026", "Jan 16, 2027", "2027-01-17"], ["Growth", 85, "Jan 17, 2027", "Apr 16, 2027", "2027-04-17"], ["Standard", 80, "Apr 17, 2027", "", "9999"]];
const KIT = "https://www.profitiqs.com/downloads/affiliate-kit/";
export function ThankYou() {
  return (
    <>
      <Celebrate><h1>You just picked up a gem.</h1><div className="pitch"><p>Your order went through. Digistore24 is emailing your files to you.</p><a className="button" href="#next">What to do now</a></div></Celebrate>
      <section className="steps after" id="next">
        <h2>Open your workbook.</h2>
        <ol>
          <li><h3>Check your email</h3><p>Digistore24 sends your order confirmation and your download. Not there after a few minutes? Look in spam or promotions.</p></li>
          <li><h3>Save the files</h3><p>Download them to your computer. You do not need an account or a login.</p></li>
          <li><h3>Type your first number</h3><p>Open the Quick Start. It shows you where to begin.</p></li>
        </ol>
        <p className="small">Digistore24 took the payment, so your card statement shows a charge from Digistore24, not from ProfitIQS. <a className="plain" href={links.refund}>Refund policy</a></p>
      </section>
      <section className="ask"><h2>Something missing?</h2><div className="help"><p>No email, a file that does not open or a question about the bill: write or call and we will help.</p><a className="button" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Help with my order")}`}>Email support</a><a className="plain" href={`tel:${PHONE.replace(/ /g, "")}`}>{PHONE}</a></div></section>
    </>
  );
}
export function Numbers() {
  return (
    <>
      <Top word="Numbers" things={["calculator", "truck", "key", "pizza-a"]}><h1>Business numbers, in plain words.</h1><div className="pitch"><p>What owners in 21 kinds of business watch, and what each number means.</p><a className="button" href={links.industries}>Find my business</a></div></Top>
      {trades.map((t) => <section className="nums list" id={t.slug} key={t.slug}><h2>{t.label}</h2><Terms slug={t.slug} /><a className="plain" href={`/industries/${t.slug}`}>See the {t.label} spreadsheet</a></section>)}
    </>
  );
}
export function How() {
  return (
    <>
      <Top word="Easy" things={["truck", "mower", "key", "excavator"]}><h1>From this site to your computer.</h1><div className="pitch"><p>Digistore24 handles the payment and the download.</p><a className="button" href={links.industries}>Find my business</a></div></Top>
      <section className="steps after">
        <h2>How buying works.</h2>
        <ol>
          <li><h3>Look inside first</h3><p>Every business page shows the sheets, the film and the price.</p></li>
          <li><h3>Pay on Digistore24</h3><p>The Buy button opens their order form. We never see or keep your payment details.</p></li>
          <li><h3>Get the email</h3><p>Digistore24 sends the receipt and the link to your files.</p></li>
          <li><h3>Download</h3><p>You get the workbook, the guide and the Quick Start.</p></li>
          <li><h3>Type your numbers</h3><p>The Quick Start shows where to begin. The formulas are already there.</p></li>
          <li><h3>Not for you?</h3><p>You have 60 days to ask for your money back. <a className="plain" href={links.refund}>Refund policy</a></p></li>
        </ol>
      </section>
    </>
  );
}
const MB = (k) => `${Math.round(sizes[k])} MB`;
export function Affiliates() {
  const now = PHASES.findIndex((p) => new Date().toISOString().slice(0, 10) < p[4]), rate = PHASES[now][1];
  const [q, setQ] = useState(""), [slug, setSlug] = useState("trucking-owner-operator"), [said, setSaid] = useState(-1);
  const hits = search(q), t = trades.find((x) => x.slug === slug);
  const copy = async (line, i) => { try { await navigator.clipboard.writeText(line); setSaid(i); } catch { setSaid(-1); } };
  const pick = (s) => { setSlug(s); setSaid(-1); };
  return (
    <>
      <Top word={`${rate}%`} things={["megaphone"]}><h1>Share ProfitIQS. Keep {rate}% of the sale.</h1><div className="pitch"><p>Digistore24 tracks your link, takes the payment and pays you. Their fees come off first.</p><div className="two"><a className="button" href="#kits">Get a kit</a><PlayLink film="affiliate-vsl" /></div></div></Top>
      <Vsl film="affiliate-vsl" line="You know business owners. We made what they need." pic="all" cta={["Get a kit", "#kits"]} note="What you share, what you earn and the rules. No earnings are promised." />
      <section className="earn">
        <Rise as="h2">What one sale can pay you today.</Rise>
        <div className="earn-row">{TIERS.map((x, i) => <Rise key={x.key} delay={i * 0.08}><h3>{x.name}, ${x.price}</h3><b>${((x.price * rate) / 100).toFixed(2)}</b></Rise>)}</div>
        <p className="small">{rate}% of the price, before Digistore24 fees, taxes, refunds and chargebacks. It is an example, not a promise: the rate set in Digistore24 when the sale happens is the one that counts.</p>
        <ul className="rates">{PHASES.map((p, i) => <li key={p[0]} className={i === now ? "on" : ""}><b>{p[1]}%</b><span>{p[3] ? `${p[2]} to ${p[3]}` : `From ${p[2]}`}{i === now ? ", running now" : ", planned"}</span></li>)}</ul>
      </section>
      <section className="steps">
        <Rise as="h2">Start in three steps.</Rise>
        <ol>
          <Rise as="li"><h3>Download a kit</h3><p>Pick the business your audience runs. Posts, emails, scripts and pictures are inside.</p></Rise>
          <Rise as="li" delay={0.08}><h3>Get your link</h3><p>Find ProfitIQS in Digistore24 and copy your own link. Every kit has a place for it.</p></Rise>
          <Rise as="li" delay={0.16}><h3>Post it</h3><p>Paste your link into a ready-made text, say that it is an affiliate link, and share it.</p></Rise>
        </ol>
      </section>
      <section className="kits" id="kits">
        <div className="kits-top"><h2>Which business does your audience run?</h2><label className="big-find"><Glass /><input type="search" value={q} onChange={(e) => { setQ(e.target.value); const h = search(e.target.value); if (e.target.value.trim() && h.length) pick(h[0].slug); }} placeholder="Search the 21 kits" aria-label="Search the 21 kits" /></label></div>
        {hits.length ? <div className="kits-body">
          <ul>{hits.map((x) => <li key={x.slug}><button aria-pressed={x.slug === slug} onClick={() => pick(x.slug)}>{x.label}<span>{MB(x.slug)}</span></button></li>)}</ul>
          <div className="kit">
            <img {...picture(pictures[slug][0], "(max-width: 760px) 80vw, 500px")} alt="" />
            <h3>{t.label} kit</h3>
            <p>Real openers from this kit. Copy one and try it.</p>
            <ul>{hooks[slug].slice(0, 3).map((h, i) => <li key={h}><span>{h}</span><button className="plain" onClick={() => copy(h, i)}>{said === i ? "Copied" : "Copy"}</button></li>)}</ul>
            <a className="button" href={`${KIT}${slug}-Affiliate-Kit.zip`}>Download this kit, {MB(slug)}</a>
          </div>
        </div> : <AskForOne q={q} />}
      </section>
      <section className="within">
        <Rise as="h2">Inside every kit.</Rise>
        <ul>{[["30", "video openers"], ["10", "short video scripts"], ["10", "ready pictures"], ["5", "swipe posts"], ["5", "emails for your own list"], ["8", "cold emails, with the rules"]].map(([n, w], i) => <Rise as="li" key={w} delay={i * 0.05}><b>{n}</b><span>{w}</span></Rise>)}</ul>
        <p className="small">Also inside: screenshots of the sheets, ad copy and honest answers to common doubts. New here? <a className="plain" href={KIT + "ProfitIQS-Master-Affiliate-Kit.zip"}>Download the master kit, {MB("master-affiliate-kit")}</a>, for the full rules and the rate dates.</p>
      </section>
      <section className="rules">
        <div><h2>Do this.</h2><ul><li>Say that your link is an affiliate link.</li><li>Show the workbook and call the numbers sample numbers.</li><li>Follow the cold email rules in the kit.</li></ul></div>
        <div><h2>Never this.</h2><ul><li>Fake testimonials or made-up results.</li><li>Promises about income or savings.</li><li>Spam.</li></ul></div>
      </section>
      <section className="find write"><Mail mail={affiliateMail}><h2>Stuck on something? Write to us.</h2><p>The email is ready. Fill in the lines and send it.</p></Mail></section>
    </>
  );
}
export function Credits() {
  return (
    <article className="prose">
      <h1>Photo credits</h1>
      <p>The wrench, the cleaning spray, the plant, the key, the apartment building, the rent sign, the calculator, the white car, the megaphone, the light bulb, the insect, the open sign and the robot arm are pictures from Unsplash, used under the Unsplash License. We cut them out of their backgrounds.</p>
      <p>The other objects on this site, such as the truck, the mower, the excavator, the house, the smile and the blue gem, are pictures made with AI. They do not show real customers or their property.</p>
      <p>The spreadsheets are real sheets from our own workbooks, shown with the sample numbers that come in the files.</p>
    </article>
  );
}
export function Missing() {
  return <Top word="404" things={["wrench"]}><h1>That page is not here.</h1><div className="pitch"><p>The link may be old. Your business is probably on the list.</p><a className="button" href={links.industries}>Find my business</a></div></Top>;
}
