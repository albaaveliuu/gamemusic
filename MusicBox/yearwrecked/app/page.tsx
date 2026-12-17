import Image from "next/image";
import Quiz from "./quiz";

export default function Home() {
  return (
    <main className="shell">
      <header className="masthead">
        <a className="brand" href="#top"><span className="record" aria-hidden="true" /> Yearwrecked</a>
        <span className="label">The music year game</span>
      </header>

      <section className="hero" id="top" aria-labelledby="headline">
        <div className="intro">
          <p className="label edition">Side A / The rewind</p>
          <h1 id="headline">You know<br /> the song.<br /><em>Know the year?</em></h1>
          <p className="description">Three familiar tracks. Four possible years each. See how well you remember when they came out.</p>
          <a className="action" href="#play">Play the demo <span aria-hidden="true">↘</span></a>
        </div>
        <figure className="cover">
          <div className="cover-art">
            <Image src="/rewind-tunnel.jpg" alt="A tunnel framed by bands of green, blue, red, and yellow" fill preload unoptimized sizes="(max-width: 800px) 92vw, 48vw" />
            <span className="sticker" aria-hidden="true">HIT<br />REWIND<br />«</span>
          </div>
          <figcaption className="label"><span>Fig. 01 / The time tunnel</span><span>33⅓ RPM</span></figcaption>
        </figure>
      </section>

      <Quiz />
      <footer className="footer label"><span>Yearwrecked</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
