import './LoanPrograms.css';

/* One small looping picture per program. Pure SVG + CSS (LoanPrograms.css);
   the site-wide prefers-reduced-motion rule switches every animation off. */
const ART = {
  // A steady line that draws itself, with a pulsing end point
  conventional: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <g className="la-grid"><path d="M10 90h180M10 62h180M10 34h180" /></g>
      <path className="la-area" d="M10 84 L50 70 L88 74 L126 50 L160 44 L190 22 L190 90 L10 90Z" />
      <path className="la-line la-draw" pathLength="100" d="M10 84 L50 70 L88 74 L126 50 L160 44 L190 22" />
      <circle className="la-dot la-ping" cx="190" cy="22" r="5" />
    </svg>
  ),
  // A skyline whose towers keep rising
  jumbo: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <path className="la-ground" d="M8 96h184" />
      {[[22, 40, 26], [54, 62, 30], [90, 84, 34], [130, 54, 28], [164, 34, 22]].map(([x, h, w], i) => (
        <g key={x} className="la-tower" style={{ animationDelay: `${i * 0.28}s` }}>
          <rect x={x} y={96 - h} width={w} height={h} rx="4" />
          {Array.from({ length: Math.floor(h / 16) }).map((_, r) => (
            <path key={r} className="la-window" d={`M${x + 6} ${90 - r * 16}h${w - 12}`} />
          ))}
        </g>
      ))}
    </svg>
  ),
  // A front door that swings open onto warm light
  fha: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <path className="la-ground" d="M8 98h184" />
      <path className="la-house" d="M52 98V50l48-34 48 34v48" />
      <rect className="la-light" x="84" y="56" width="32" height="42" rx="3" />
      <rect className="la-door" x="84" y="56" width="32" height="42" rx="3" />
      <circle className="la-knob" cx="110" cy="78" r="2.2" />
      <g className="la-rays"><path d="M100 46v-8M122 54l6-6M78 54l-6-6" /></g>
    </svg>
  ),
  // A service star with rings going out and stripes flowing by
  va: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <g className="la-stripes">
        <path pathLength="100" d="M4 30c32-14 64 14 96 0s64-14 96 0" />
        <path pathLength="100" d="M4 55c32-14 64 14 96 0s64-14 96 0" />
        <path pathLength="100" d="M4 80c32-14 64 14 96 0s64-14 96 0" />
      </g>
      <circle className="la-ring" cx="100" cy="55" r="26" />
      <circle className="la-ring la-ring-2" cx="100" cy="55" r="26" />
      <circle className="la-medal" cx="100" cy="55" r="27" />
      <path className="la-star" d="M100 34l6.200 12.600 13.900 2-10 9.800 2.400 13.800L100 65.700l-12.400 6.500 2.400-13.800-10-9.800 13.900-2z" />
    </svg>
  ),
  // Arrows that keep turning around a falling percent sign
  refinance: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <g className="la-spin">
        <path className="la-arc" d="M100 21a34 34 0 0 1 32 22" />
        <path className="la-arc" d="M100 89a34 34 0 0 1-32-22" />
        <path className="la-arrowhead" d="M136 31l-3 13-12-5z" />
        <path className="la-arrowhead" d="M64 79l3-13 12 5z" />
      </g>
      <g className="la-drop">
        <text x="100" y="62" textAnchor="middle" className="la-pct">%</text>
        <path className="la-down" d="M100 66v12M94 73l6 6 6-6" />
      </g>
    </svg>
  ),
  // Coins stacking up beside a climbing set of bars
  investment: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <path className="la-ground" d="M8 96h184" />
      {[0, 1, 2, 3].map(i => (
        <rect key={i} className="la-bar" x={22 + i * 24} y={96 - (22 + i * 16)} width="16" height={22 + i * 16} rx="4" style={{ animationDelay: `${i * 0.22}s` }} />
      ))}
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i} className="la-coin" style={{ animationDelay: `${i * 0.38}s` }}>
          <ellipse cx="156" cy={90 - i * 11} rx="22" ry="7" />
        </g>
      ))}
    </svg>
  ),
  // A statement being scanned, then approved
  nonqm: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <rect className="la-doc" x="58" y="10" width="84" height="92" rx="8" />
      <g className="la-doclines"><path d="M72 30h40M72 44h56M72 58h48M72 72h56M72 86h30" /></g>
      <rect className="la-scan" x="52" y="12" width="96" height="10" rx="5" />
      <g className="la-check"><circle cx="142" cy="92" r="13" /><path d="M136 92l4.500 4.500 8-9" /></g>
    </svg>
  ),
  // A rate gauge whose needle swings down
  buydown: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <path className="la-gauge-bg" d="M34 92a66 66 0 0 1 132 0" />
      <path className="la-gauge-fill" pathLength="100" d="M34 92a66 66 0 0 1 132 0" />
      <g className="la-needle"><path d="M100 92V40" /><circle cx="100" cy="92" r="7" /></g>
      <g className="la-ticks"><path d="M44 58l7 5M100 30v9M156 58l-7 5" /></g>
    </svg>
  ),
  // Coins dropping into a house that fills up
  dpa: (
    <svg viewBox="0 0 200 110" aria-hidden="true">
      <defs><clipPath id="la-house-clip"><path d="M60 100V54l40-30 40 30v46z" /></clipPath></defs>
      <g clipPath="url(#la-house-clip)"><rect className="la-fill" x="60" y="24" width="80" height="76" /></g>
      <path className="la-house" d="M60 100V54l40-30 40 30v46z" />
      {[0, 1, 2].map(i => (
        <g key={i} className="la-fall" style={{ animationDelay: `${i * 0.7}s` }}>
          <circle cx={84 + i * 16} cy="10" r="7" />
          <path d={`M${84 + i * 16} 6.500v7`} />
        </g>
      ))}
    </svg>
  ),
};

const PROGRAMS = [
  { key: 'conventional', name: 'Conventional', text: 'Good credit, steady income. The workhorse loan.', tags: ['3% down', 'Fixed & ARM', 'Conforming'] },
  { key: 'jumbo', name: 'Jumbo', text: 'Bay Area homes above conforming limits.', tags: ['Above conforming', 'IO available', 'Up to $3M+'] },
  { key: 'fha', name: 'FHA', text: 'Flexible qualifying, and a small down payment.', tags: ['3.5% down', '580+ FICO', 'Gift funds OK'] },
  { key: 'va', name: 'VA', text: 'Zero-down for vets and active military.', tags: ['$0 down', 'No MI', 'Competitive'] },
  { key: 'refinance', name: 'Refinance', text: 'Lower rate, shorter term, cash out, drop PMI.', tags: ['Rate & term', 'Cash-out', 'Streamline'] },
  { key: 'investment', name: 'Investment', text: 'Single-family, multi-unit, DSCR loans.', tags: ['DSCR', '1-4 units', 'ROI analysis'] },
  { key: 'nonqm', name: 'Non-QM', text: 'Self-employed, 1099, bank statements, foreign national.', tags: ['Bank stmt', '1099', 'Asset depletion'] },
];

export default function LoanPrograms({ scrollTo }) {
  return (
    <section className="light-section" id="loans">
      <div className="container">
        <div className="section-header">
          <div className="label">Loan Programs</div>
          <div className="glow-line"></div>
          <h2>Find the right loan.</h2>
          <p>100+ lenders. Hundreds of products. Here are the ones I use most.</p>
        </div>

        {/* First-time buyers lead: the two assistance programs live inside this block */}
        <div className="fthb">
          <span className="fthb-glow fthb-glow-a" aria-hidden="true"></span>
          <span className="fthb-glow fthb-glow-b" aria-hidden="true"></span>
          <div className="fthb-head">
            <div>
              <div className="fthb-eyebrow">First-time buyer programs</div>
              <h3>Buying your first home in the Bay Area</h3>
              <p>Help with the rate and help with the down payment. I check which ones you and the property qualify for.</p>
            </div>
            <div className="fthb-tags">
              <span>3% down conventional</span><span>3.5% down FHA</span><span>Gift funds OK</span>
            </div>
          </div>

          <div className="fthb-grid">
            <article className="fthb-card" id="highcost">
              <div className="fthb-art la la-buydown">{ART.buydown}</div>
              <div className="fthb-kicker">Help with the rate</div>
              <h4>High Cost Area Purchase Program</h4>
              <p>Agency price credits toward an <strong>interest rate buydown</strong> for first-time buyers purchasing in the Bay Area's designated high-cost census tracts. Not a loan, not a grant, not taxable. And it never has to be paid back.</p>
              <div className="fthb-stats">
                <div><strong>Agency</strong><span>Price credits for a buydown</span></div>
                <div><strong>FTHB</strong><span>No ownership in past 3 years</span></div>
                <div><strong>&le;120%</strong><span>Of Area Median Income</span></div>
                <div><strong>10 days</strong><span>Can close in as few as</span></div>
              </div>
              <div className="fthb-actions">
                <a href="/learn/high-cost-area-purchase-program.html" className="fthb-btn fthb-btn-solid">See how it works &rarr;</a>
                <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="fthb-btn">Check a property</a>
              </div>
            </article>

            <article className="fthb-card">
              <div className="fthb-art la la-dpa">{ART.dpa}</div>
              <div className="fthb-kicker">Help with the down payment</div>
              <h4>CalHFA down payment assistance</h4>
              <p>California's housing agency pairs a first mortgage with a <strong>second loan for your down payment or closing costs</strong>. The assistance loan has no monthly payment and is repaid when you sell, refinance or pay off the home.</p>
              <div className="fthb-stats">
                <div><strong>MyHome</strong><span>CalHFA's assistance loan</span></div>
                <div><strong>Deferred</strong><span>No monthly payment on it</span></div>
                <div><strong>FTHB</strong><span>First-time buyers</span></div>
                <div><strong>Limits</strong><span>Income limits by county</span></div>
              </div>
              <div className="fthb-actions">
                <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="fthb-btn fthb-btn-solid">See if you qualify &rarr;</a>
              </div>
            </article>
          </div>
        </div>

        <div className="loan-grid">
          {PROGRAMS.map(p => (
            <article key={p.key} className={`loan-card loan-${p.key}`}>
              <div className={`loan-art la la-${p.key}`}>{ART[p.key]}</div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <div className="loan-tags">{p.tags.map(t => <span key={t} className="program-tag">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
