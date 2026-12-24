import Hero from "../Hero.jsx";
import Jobs from "../Jobs.jsx";
import { Vsl } from "../parts/Vsl.jsx";
import { links } from "../links.js";
import { OpenReal, Prices, Promise60, Questions, Rise, TradeList } from "../parts/Blocks.jsx";
export default function Home({ sheets }) {
  return (
    <>
      <Hero />
      <Vsl film="profitiqs" line="Whatever you run, see what you really kept." pic="all" cta={["Find my business", "#list"]} note="One film for all 21 businesses. Each business also has its own film." />
      <div id="list"><TradeList heading={<h2>Find your business.</h2>} /></div>
      <Jobs />
      <OpenReal first={sheets} />
      <Prices />
      <Promise60 />
      <section className="ask"><Rise as="h2">Fair questions.</Rise><div><Questions only={["What do I actually get?", "Do I need Excel experience?", "How do I choose?", "Is there a monthly fee?", "How do I get the files?"]} /><a className="plain" href={links.faq}>All questions</a></div></section>
    </>
  );
}
