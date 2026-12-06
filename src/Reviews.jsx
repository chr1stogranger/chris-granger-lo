/* Client reviews as two rows that glide side to side in opposite directions.
   Each row holds enough copies of its cards to fill any screen plus one more, so there
   is never a gap; the copies are hidden from screen readers. A script moves the rows
   (SPEED, in pixels a second), not a CSS animation: on an iPhone a long strip moved by
   CSS came up blank in places. Hovering or touching a row pauses it, and a Pause
   reviews button above the rows stops both of them. Styles are in Pizzazz.css. */
import { useEffect, useRef, useState } from 'react';

// Pixels a second. Chris 2026-12-06: the first pace (26 and 33 on a phone) was too fast, half of it
// (13 and 17) a little too slow, and the lower row's 17 was the closer of the two.
const SPEED = { long: 20, short: 22 };

const LONG = [
  { who: 'Lauren Z.', init: 'LZ', src: 'Google', text: "I was skeptical when my husband said 'you're going to love his spreadsheet.' I've never loved a spreadsheet in my life. But my skepticism was undeserved. Chris and his spreadsheet made home ownership feel achievable, and he's the reason I'm writing this as a brand new homeowner. He was kind, patient, and left nothing unexplained." },
  { who: 'Daniel', init: 'D', src: 'Google', text: "If another lender told you that you don't qualify, don't give up. Reach out to Chris. He explored every available option and worked tirelessly to find a solution. Thanks to his team's dedication, we got the keys to our new home in just three weeks. His knowledge, creativity, and determination truly set him apart." },
  { who: 'Jeorgea B.', init: 'JB', src: 'Yelp', text: "What sets Chris apart is that he doesn't just process loans, he educates his clients. He guided us through purchasing our first two properties and recently helped us refinance one. Throughout every transaction, we always felt informed, supported, and confident. I recommend Chris without hesitation." },
  { who: 'Aaron K.', init: 'AK', src: 'Yelp', text: "I'm self-employed, so my income isn't straightforward. Chris never once made it feel like we were a burden. He spent countless hours running scenarios and explaining our options. If you're looking for a mortgage broker, especially if you're self-employed, I couldn't recommend him more highly." },
];

const SHORT = [
  { who: 'First-Time Buyer', init: 'FH', src: 'Yelp', text: 'His spreadsheet is incredible. Chris walked us through every detail step by step.' },
  { who: 'Homeowner', init: 'BH', src: 'Google', text: 'Incredible ability to connect people with products, even when other lenders say no.' },
  { who: 'Repeat Client', init: 'RC', src: 'Yelp', text: 'Blueprint showed us exactly where every dollar was going. No surprises.' },
  { who: 'SF Agent', init: 'SA', src: 'Yelp', text: 'The only lender I trust with my clients. Communication is top-notch, tools are next-level.' },
  { who: 'SF Buyer', init: 'SB', src: 'Yelp', text: 'Closed our jumbo in under 3 weeks when our lender dropped the ball. Saved our purchase.' },
  { who: 'Oakland Homeowner', init: 'OH', src: 'Yelp', text: "Refinance analysis saved us $400/mo. Showed exactly when we'd break even. No one else came close." },
];

function Card({ r, big }) {
  return (
    <figure className={`review-card mq-card${big ? ' featured mq-card-big' : ''}`}>
      <div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div>
      <blockquote className="review-text">"{r.text}"</blockquote>
      <figcaption className="review-meta">
        <div className="review-avatar" aria-hidden="true">{r.init}</div>
        <div><p className="review-author">{r.who}</p><p className="review-source">{r.src}</p></div>
      </figcaption>
    </figure>
  );
}

function Row({ items, big, reverse, speed, paused }) {
  const rowRef = useRef(null);
  const trackRef = useRef(null);
  const setRef = useRef(null);
  const live = useRef({ x: 0, paused: false, sync: null });
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const row = rowRef.current, track = trackRef.current, set = setRef.current;
    if (!row || !track || !set || !('ResizeObserver' in window)) return;
    const st = live.current;
    let w = 0;
    // One set of cards is the loop length. The row needs a full extra set past the screen's width.
    const measure = () => {
      w = set.getBoundingClientRect().width;
      if (w > 0) setCopies(Math.max(2, Math.ceil(row.clientWidth / w) + 1));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(row); ro.observe(set);
    // Reduced motion: nothing moves, and Pizzazz.css turns the row into one you scroll by hand.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => ro.disconnect();

    let raf = 0, last = 0, onScreen = false, held = false;
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(t - last, 64) : 0; // a long pause between frames never makes the row jump
      last = t;
      if (!w) return;
      st.x = (st.x + speed * dt / 1000) % w;
      track.style.transform = `translate3d(${(reverse ? st.x - w : -st.x).toFixed(2)}px,0,0)`;
    };
    const sync = () => {
      const run = onScreen && !held && !st.paused;
      if (run && !raf) { last = 0; raf = requestAnimationFrame(tick); }
      else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    st.sync = sync;
    const io = new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; sync(); }, { rootMargin: '120px 0px' });
    io.observe(row);
    const hold = (v) => () => { held = v; sync(); };
    const enter = (e) => { if (e.pointerType === 'mouse') { held = true; sync(); } };
    const leave = hold(false), touch = hold(true);
    row.addEventListener('pointerenter', enter);
    row.addEventListener('pointerleave', leave);
    row.addEventListener('touchstart', touch, { passive: true });
    row.addEventListener('touchend', leave);
    row.addEventListener('touchcancel', leave);
    return () => {
      cancelAnimationFrame(raf); st.sync = null; ro.disconnect(); io.disconnect();
      row.removeEventListener('pointerenter', enter);
      row.removeEventListener('pointerleave', leave);
      row.removeEventListener('touchstart', touch);
      row.removeEventListener('touchend', leave);
      row.removeEventListener('touchcancel', leave);
    };
  }, [reverse, speed]);

  useEffect(() => {
    live.current.paused = paused;
    if (live.current.sync) live.current.sync();
  }, [paused]);

  return (
    <div className="mq-row" ref={rowRef}>
      <div className="mq-track" ref={trackRef}>
        {Array.from({ length: copies }, (_, i) => (
          <div className="mq-set" key={i} ref={i === 0 ? setRef : undefined} aria-hidden={i > 0 ? 'true' : undefined}>
            {items.map(r => <Card key={r.who} r={r} big={big} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Reviews({ links }) {
  const [paused, setPaused] = useState(false);
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="section-header">
          <div className="label">Client Reviews</div>
          <div className="glow-line"></div>
          <h2><span className="shine-text">300+</span> five-star reviews.</h2>
        </div>
        <div className="mq-controls">
          <button type="button" className="mq-toggle" aria-pressed={paused} onClick={() => setPaused(p => !p)}>
            {paused ? 'Play reviews' : 'Pause reviews'}
          </button>
        </div>
      </div>
      <div className="marquee">
        <Row items={LONG} big speed={SPEED.long} paused={paused} />
        <Row items={SHORT} reverse speed={SPEED.short} paused={paused} />
      </div>
      <div className="container">
        <div className="review-links">
          <a href={links.experience} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Experience.com &rarr;</a>
          <a href={links.yelp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Yelp &rarr;</a>
          <a href={links.google} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Google &rarr;</a>
          <a href={links.zillow} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Zillow &rarr;</a>
        </div>
      </div>
    </section>
  );
}
