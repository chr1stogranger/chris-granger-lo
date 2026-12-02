import { memo, useLayoutEffect, useRef } from 'react'
import { initHelloToKeys } from './helloScene.js'
import './HelloToKeys.css'

/* "From hello to keys": how working with Chris goes, as one pinned film frame. An isometric
   house is built on a floating lot across eight steps while each step's copy and a small
   proof card ride beside it. This file is only the markup; helloScene.js builds the house and
   drives it, and sets the rail labels and captions (STEPS there, in the same order as here).

   One sample purchase runs through every card, so the numbers have to agree from step to
   step: $925,000 at 20% down -> $5,685 a month -> $199,430 cash to close -> 1418 Alder Way.
   They are sample figures and the fine print under the section says so; no rate is shown.

   Inside the cards: .fx / .fx-pop / .fx-w / .fx-draw / .fx-out animate in when their step
   turns on (delay in --d), and [data-count] numbers count from data-from to data-to.

   memo: the engine edits this DOM directly (classes, counters), so it should not re-render
   every time the page's form state changes. */
const d = (delay) => ({ '--d': delay })
const Check = () => <svg aria-hidden="true" focusable="false"><use href="#htk-check" /></svg>
const Chip = ({ delay, children }) => <span className="chip fx" style={d(delay)}><i><Check /></i>{children}</span>
const PlayIcons = () => (
  <>
    <svg className="i-play" aria-hidden="true" focusable="false"><use href="#htk-play" /></svg>
    <svg className="i-pause" aria-hidden="true" focusable="false"><use href="#htk-pause" /></svg>
  </>
)

function HelloToKeys({ applyUrl, callUrl }) {
  const root = useRef(null)
  useLayoutEffect(() => initHelloToKeys(root.current), [])

  return (
    <section className="htk" id="how" ref={root}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <symbol id="htk-check" viewBox="0 0 24 24"><polyline points="19 7 10 16.5 5.5 12" /></symbol>
        <symbol id="htk-play" viewBox="0 0 24 24"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></symbol>
        <symbol id="htk-pause" viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="1.5" /><rect x="14" y="4" width="5" height="16" rx="1.5" /></symbol>
      </svg>

      <div className="wrap">
        <div className="section-header">
          <div className="label">How it works</div>
          <div className="glow-line"></div>
          <h2>From hello to keys,<br /><em>one step at a time.</em></h2>
          <p>Here is exactly what happens when we work together. Scroll, or press play, and watch a home get built along the way.</p>
        </div>
        <div className="acts">
          <button type="button" className="btn btn-shimmer btn-lg" data-play><PlayIcons /><span data-play-label>Watch it build</span></button>
          <span className="hint">8 steps &middot; about 40 seconds</span>
        </div>

        <div className="track">
          <div className="stage">
            <div className="scene" role="img" aria-label="An isometric house built in eight stages on a floating lot, from an empty lot at dawn to a finished home with the lights on, as the mortgage process moves from your application to closing day and beyond.">
              <div className="stars" aria-hidden="true"></div>
              <div className="sun" aria-hidden="true"></div>
              <div className="moon" aria-hidden="true"></div>
              <div className="cloud c1" aria-hidden="true"></div><div className="cloud c2" aria-hidden="true"></div><div className="cloud c3" aria-hidden="true"></div>
              <svg className="hills far" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 170C150 110 300 150 450 130S760 80 900 135S1100 110 1200 150V300H0Z" style={{ fill: 'var(--h1,#C9DAF3)' }} /></svg>
              <svg className="bridge" viewBox="0 0 200 80" aria-hidden="true" focusable="false"></svg>
              <svg className="hills near" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 215C180 170 330 215 520 195S820 150 1000 200S1140 190 1200 205V300H0Z" style={{ fill: 'var(--h2,#A8C3EA)' }} /><path d="M0 258C200 228 380 265 600 248S960 225 1200 253V300H0Z" style={{ fill: 'var(--h3,#8DAEE0)' }} /></svg>
              <div className="diorama" aria-hidden="true">
                <svg className="iso" viewBox="96 22 468 428" focusable="false">
                  <defs><radialGradient id="htk-shade"><stop offset="0" stopColor="#0B2545" stopOpacity=".3" /><stop offset="1" stopColor="#0B2545" stopOpacity="0" /></radialGradient></defs>
                  <ellipse className="shadow" cx="330" cy="430" rx="205" ry="17" fill="url(#htk-shade)" />
                  <g className="world"></g>
                </svg>
              </div>
              <canvas className="confetti" aria-hidden="true"></canvas>
              <nav className="rail" aria-label="Steps"></nav>
              <div className="cap" aria-hidden="true"><span className="cap-in"><span className="cap-n">08 / 08</span><span className="cap-t">And I keep watching over it</span></span></div>
              <button type="button" className="fab" data-play aria-label="Play or pause the build"><PlayIcons /></button>
            </div>

            <ol className="panels">
              <li className="step">
                <div className="tag"><span className="num">01</span><span className="when">Online, at your pace</span></div>
                <h3>It starts with your application.</h3>
                <p className="body">Fill out the secure online application and upload your documents. That gives me real numbers to work with before we ever talk.</p>
                <ul className="pts"><li>Done from your phone or laptop</li><li>A short list tells you exactly what to upload</li><li>Questions along the way? Call or text me</li></ul>
                <div className="mc">
                  <div className="row"><div><b>Loan application</b><small>Secure and online</small></div><span className="pill ok fx fx-pop" style={d('.5s')}><Check />Submitted</span></div>
                  <span className="lbl">Documents uploaded</span>
                  <div className="chips">
                    <Chip delay=".8s">Pay stubs</Chip>
                    <Chip delay="1s">W-2s</Chip>
                    <Chip delay="1.2s">Bank statements</Chip>
                  </div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">02</span><span className="when">60 to 90 minutes</span></div>
                <h3>Then we sit down and map out every dollar.</h3>
                <p className="body">Our intro call runs an hour to an hour and a half. We walk through your Mortgage Blueprint together: payment, cash to close and your options side by side.</p>
                <ul className="pts"><li>Every fee shown, matching your Loan Estimate</li><li>FHA against Conventional, a buydown against none</li><li>Yours to keep and share with your agent</li></ul>
                <div className="mc">
                  <div className="row"><div className="who"><img className="av" src="/headshot-sm.jpg" alt="Chris Granger" width="38" height="38" loading="lazy" /><div><b>Intro call with Chris</b><small>60 to 90 minutes, your Blueprint on screen</small></div></div></div>
                  <div className="row"><span className="lbl">Monthly payment</span><span className="lbl">Sample Blueprint</span></div>
                  <div className="big">$<span data-count data-from="4900" data-to="5685">5,685</span><small>/mo</small></div>
                  <div className="split"><i className="fx-w" style={{ flex: 4556, '--c': '#3B6BF5', '--d': '.3s' }}></i><i className="fx-w" style={{ flex: 964, '--c': '#5CC9C1', '--d': '.5s' }}></i><i className="fx-w" style={{ flex: 165, '--c': '#A99BF2', '--d': '.65s' }}></i></div>
                  <div className="legend"><span><i style={{ '--c': '#3B6BF5' }}></i>Principal and interest</span><span><i style={{ '--c': '#5CC9C1' }}></i>Property tax</span><span><i style={{ '--c': '#A99BF2' }}></i>Insurance</span></div>
                  <div className="two"><div><span className="lbl">Purchase price</span><b>$925,000</b></div><div><span className="lbl">Cash to close</span><b>$<span data-count data-from="170000" data-to="199430">199,430</span></b></div></div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">03</span><span className="when">1 to 2 days</span></div>
                <h3>A pre-approval that means something.</h3>
                <p className="body">We review your income, assets and credit before we write the letter, so nothing surprises you once you're in contract. Listing agents know our letters hold up.</p>
                <ul className="pts"><li>Documents reviewed up front, not after the offer</li><li>Programs matched to you, first-time buyer to jumbo</li><li>Self-employed and complicated income welcome</li></ul>
                <div className="mc">
                  <span className="lbl">Reviewed before the letter goes out</span>
                  <div className="chips">
                    <Chip delay=".3s">Income</Chip>
                    <Chip delay=".5s">Assets</Chip>
                    <Chip delay=".7s">Credit</Chip>
                  </div>
                  <div className="stamp fx fx-stamp" style={d('1.15s')}><span><small>Pre-approved</small>Up to $925,000</span></div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">04</span><span className="when">On your timeline</span></div>
                <h3>You find the home. I back the offer.</h3>
                <p className="body">Every offer gets a letter written for that exact price, and I call the listing agent so they know the financing is solid.</p>
                <ul className="pts"><li>A fresh letter for every offer you write</li><li>A call to the listing agent before they decide</li><li>Run any home's numbers in your Blueprint first</li></ul>
                <div className="mc">
                  <div className="row">
                    <div><b>1418 Alder Way, Alameda</b><small>Offer at $925,000, 20% down</small></div>
                    <span className="flip"><span className="pill blue fx-out" style={d('1.2s')}>Submitted</span><span className="pill ok fx fx-pop" style={d('1.35s')}><Check />Accepted</span></span>
                  </div>
                  <div className="chips">
                    <Chip delay=".35s">Letter matched to the offer</Chip>
                    <Chip delay=".65s">Listing agent called</Chip>
                  </div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">05</span><span className="when">First days in contract</span></div>
                <h3>We shop 100+ lenders, then lock your rate.</h3>
                <p className="body">As brokers, we're not tied to one bank. We price your loan across the wholesale market, pick the best fit with you, and lock it so the market can't move on you.</p>
                <ul className="pts"><li>Rate, cost and speed compared, not just rate</li><li>You see the options and you choose</li><li>Locked through closing</li></ul>
                <div className="mc">
                  <div className="row"><span className="lbl">Your loan, priced across lenders</span><span className="lbl">Total cost</span></div>
                  <div className="lend"><span>Lender A</span><i className="fx-w" style={{ '--w': '74%', '--d': '.25s' }}></i><em>Higher cost</em></div>
                  <div className="lend best"><span>Lender B</span><i className="fx-w" style={{ '--w': '46%', '--d': '.4s' }}></i><em className="pill ok fx fx-pop" style={d('1.05s')}>Best fit</em></div>
                  <div className="lend"><span>Lender C</span><i className="fx-w" style={{ '--w': '60%', '--d': '.55s' }}></i><em>Slower close</em></div>
                  <div className="line"><span>Rate lock</span><span className="pill navy fx fx-pop" style={{ '--d': '1.5s', color: '#fff' }}>Locked for 45 days</span></div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">06</span><span className="when">Weeks 1 to 3</span></div>
                <h3>My team does the chasing.</h3>
                <p className="body">Appraisal, title, insurance and underwriting all move at once. You get one short list of what we need, and an update at every milestone. So does your agent.</p>
                <ul className="pts"><li>One checklist, not ten separate emails</li><li>Updates before you have to ask</li><li>Clear to close, then we schedule your signing</li></ul>
                <div className="mc">
                  <div className="row"><span className="lbl">Moving in parallel</span><span className="pill ok fx fx-pop" style={d('1.5s')}><Check />Clear to close</span></div>
                  <div className="chips">
                    <Chip delay=".3s">Appraisal</Chip>
                    <Chip delay=".5s">Title</Chip>
                    <Chip delay=".7s">Insurance</Chip>
                    <Chip delay=".9s">Underwriting</Chip>
                  </div>
                  <div className="line fx" style={d('1.15s')}><span>Milestone update</span><span><Check />Sent to you and your agent</span></div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">07</span><span className="when">Closing day</span></div>
                <h3>Sign, fund, keys.</h3>
                <p className="body">You sign with a notary, the loan funds, and the keys are yours. The numbers you sign match the Blueprint you've been looking at since day one.</p>
                <ul className="pts"><li>Final figures reviewed with you before you sign</li><li>No surprise fees at the table</li><li>Many purchases close in about three weeks</li></ul>
                <div className="mc">
                  <div className="funded fx fx-pop" style={d('.5s')}><i><Check /></i><div><b>Funded</b><small>1418 Alder Way is yours</small></div></div>
                  <div className="line fx" style={d('.95s')}><span>Cash to close, $199,430</span><span><Check />Matched your Blueprint</span></div>
                  <div className="line fx" style={d('1.2s')}><span>Keys</span><span><Check />In your hand</span></div>
                </div>
              </li>

              <li className="step">
                <div className="tag"><span className="num">08</span><span className="when">For as long as you own it</span></div>
                <h3>Then I keep watching your rate.</h3>
                <p className="body">Closing isn't goodbye. I track your loan against the market, and when a refinance would save you real money, you hear it from me first.</p>
                <ul className="pts"><li>A refinance check with the break-even shown</li><li>A yearly review of your loan and your equity</li><li>Three Point Thursday in your inbox every week</li></ul>
                <div className="mc">
                  <svg className="chart" viewBox="0 0 240 54" aria-hidden="true" focusable="false">
                    <line x1="0" y1="16" x2="240" y2="16" stroke="#0B2545" strokeWidth="1" strokeDasharray="3 3" opacity=".45" />
                    <text x="0" y="10">YOUR RATE</text><text x="228" y="53" textAnchor="end">THE MARKET</text>
                    <path className="fx-draw" style={d('.3s')} pathLength="1" d="M0 13C18 8 32 20 52 15S84 7 104 17S140 30 162 33S204 43 240 41" fill="none" stroke="#3B6BF5" strokeWidth="2.4" strokeLinecap="round" />
                    <circle className="fx fx-pop" style={{ '--d': '1.35s', transformBox: 'fill-box', transformOrigin: 'center' }} cx="240" cy="41" r="4.5" fill="#12A150" stroke="#fff" strokeWidth="2" />
                  </svg>
                  <div className="save fx" style={d('1.45s')}><span>A refinance would save<br />Pays for itself in 14 months</span><b>$<span data-count data-from="0" data-to="296" data-delay="1500">296</span><small>/mo</small></b></div>
                </div>
              </li>
            </ol>
          </div>
        </div>

        <div className="end">
          <h3>Ready to break ground?</h3>
          <p>Step one is a secure online application. Rather talk first? Book a call.</p>
          <div className="acts">
            <a className="btn btn-accent btn-lg" href={applyUrl} target="_blank" rel="noopener noreferrer">Start Application &rarr;</a>
            <a className="btn btn-secondary btn-lg" href={callUrl} target="_blank" rel="noopener noreferrer">Schedule a Call</a>
          </div>
          <p className="fine">Sample client and sample numbers, for illustration only. Not a rate quote or a commitment to lend. All loans subject to credit approval.<br /><b>Chris Granger &middot; NMLS #952015 &middot; Xpert Home Lending &middot; NMLS #2179191</b></p>
        </div>
      </div>
    </section>
  )
}

export default memo(HelloToKeys)
