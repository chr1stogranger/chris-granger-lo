/* Client reviews as two rows that glide side to side in opposite directions.
   Each row holds its cards twice so the loop has no seam; the copy is hidden from
   screen readers. Hovering or touching a row pauses it, and a Pause reviews button
   above the rows stops both of them. Styles are in Pizzazz.css. */
import { useState } from 'react';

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

function Row({ items, big, reverse }) {
  return (
    <div className={`mq-row${reverse ? ' mq-reverse' : ''}`}>
      <div className="mq-track">
        <div className="mq-set">{items.map(r => <Card key={r.who} r={r} big={big} />)}</div>
        <div className="mq-set" aria-hidden="true">{items.map(r => <Card key={r.who} r={r} big={big} />)}</div>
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
      <div className={`marquee${paused ? ' mq-paused' : ''}`}>
        <Row items={LONG} big />
        <Row items={SHORT} reverse />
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
