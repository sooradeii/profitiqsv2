import { pic as picture } from "../pic.js";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { trades, pictures } from "../trades.js";
import secs from "../data/videos.json";

// A play button anywhere else on the page: jumps to the film and starts it.
export const PlayLink = ({ film }) => <button className="playlink" onClick={() => window.dispatchEvent(new Event("playfilm"))}><i><Tri /></i>Watch the film, {Math.round(secs[film] / 60)} min</button>;

const Tri = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.2v15.6a1 1 0 0 0 1.5.86l13-7.8a1 1 0 0 0 0-1.72l-13-7.8A1 1 0 0 0 7 4.2Z" fill="currentColor" /></svg>;

// The sales film. One thing to press: play. No seek bar, no menu, no speed.
export function Vsl({ film, line, pic, cta, note }) {
  const root = useRef(null), video = useRef(null), bar = useRef(null);
  const [is, setIs] = useState("cover"); // cover, loading, playing, paused, ended, failed
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "start 20%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const min = Math.max(1, Math.round(secs[film] / 60));
  const press = () => {
    const v = video.current;
    if (is === "playing") return v.pause();
    if (is === "ended") v.currentTime = 0;
    if (is === "cover" || is === "failed") { setIs("loading"); if (is === "failed") v.load(); }
    v.play().catch((e) => { if (e.name !== "AbortError") setIs("failed"); });
  };
  const last = useRef(press); last.current = press;
  useEffect(() => {
    const on = () => { root.current.scrollIntoView({ behavior: "instant", block: "start" }); if (video.current.paused) last.current(); };
    window.addEventListener("playfilm", on); return () => window.removeEventListener("playfilm", on);
  }, []);
  const covered = is === "cover" || is === "loading" || is === "failed";
  return (
    <section className="vsl" id="watch" ref={root}>
      <motion.div className={"vsl-box is-" + is} style={{ scale }}>
        <video ref={video} src={`/video/${film}.mp4`} preload="none" playsInline disablePictureInPicture disableRemotePlayback onContextMenu={(e) => e.preventDefault()}
          onPlaying={() => setIs("playing")} onPause={() => video.current.ended || setIs("paused")} onEnded={() => setIs("ended")} onError={() => is !== "cover" && setIs("failed")}
          onTimeUpdate={(e) => { bar.current.style.transform = `scaleX(${e.target.currentTime / (e.target.duration || 1)})`; }} />
        {covered && <div className={"vsl-cover" + (pic === "all" ? " all" : "")}>{pic === "all" ? <div className="vsl-all">{trades.map((t) => <img key={t.slug} {...picture(pictures[t.slug][0], "13vw")} alt="" loading="lazy" />)}</div> : pic && <img {...picture(pic, "(max-width: 760px) 80vw, 45vw")} alt="" loading="lazy" />}<h2 className={line.length > 48 ? "long" : ""}>{line}</h2></div>}
        {is !== "ended" && (
          <button className="vsl-press" onClick={press} aria-label={is === "playing" ? "Pause the film" : is === "paused" ? "Keep watching" : `Play the film, ${min} minutes`}>
            <span className="vsl-play"><i><Tri /></i><b>{is === "loading" ? "Starting" : is === "failed" ? "It did not load. Try again" : is === "paused" ? "Keep watching" : <>Play the film<small>{min} minutes, with sound</small></>}</b></span>
          </button>
        )}
        {is === "ended" && <div className="vsl-end"><a className="button" href={cta[1]}>{cta[0]}</a><button className="plain" onClick={press}>Watch it again</button></div>}
        <div className="vsl-bar" aria-hidden="true"><i ref={bar} /></div>
      </motion.div>
      <div className="vsl-foot"><p>{note}</p><a className="button" href={cta[1]}>{cta[0]}</a></div>
    </section>
  );
}
