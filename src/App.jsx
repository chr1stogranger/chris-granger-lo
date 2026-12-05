import { useEffect, useState } from 'react'
import HelloToKeys from './HelloToKeys.jsx'

const LINKS = {
  blueprint: 'https://blueprint.realstack.app',
  pricepoint: 'https://blueprint.realstack.app?mode=pricepoint',
  book: '#book',
  substack: 'https://chrisgranger.substack.com',
  apply: 'https://2179191.my1003app.com/952015/register',
  email: 'mailto:cgranger@xperthomelending.com',
  phone: 'tel:4159878489',
  yelp: 'https://www.yelp.com/biz/chris-granger-xpert-home-lending-san-francisco-2',
  google: 'https://www.google.com/maps/place/Chris+Granger+-+Xpert+Home+Lending/@37.7737537,-122.2764211,17z/data=!4m8!3m7!1s0x808f81f3a067ec4d:0x41aad9cf5c9a7c9f!8m2!3d37.7737537!4d-122.2764211!9m1!1b1!16s%2Fg%2F11h5s4x2qy',
  experience: 'https://www.experience.com/reviews/chris-granger',
  zillow: 'https://www.zillow.com/lender-profile/chr1stogranger/',
  linkedin: 'https://www.linkedin.com/in/chris-granger-99280626/',
}

// The six call types. The same links are on /book/ (public/book/index.html): change both.
const CAL = 'https://calendar.google.com/calendar/appointments/schedules/';
const CALLS = [
  { min: 15, title: 'Quick question or check-in', how: 'Phone call', url: CAL + 'AcZssZ1mZPLuSWdE2AhdukYe3mVwF1IE1MuyomAV_oFILdjneObZZQupDygCO-fmHyb6iuNMS7gN0pQj', text: 'One question, an updated pre-approval letter, or a status check on your loan.' },
  { min: 30, title: 'Rate check: should I refinance?', how: 'Phone call', url: CAL + 'AcZssZ2uhzEyIcLD8LZQ7a6W5GsCN1KnTkLgImEwFWME8TUErqiUMwyzx0ev0I-xHu3NnTJG5n2yAV8K', text: "You already own. We look at today's rates against your current loan and see if a refinance pays for itself." },
  { min: 30, title: 'Making an offer or in contract', how: 'Phone call', url: CAL + 'AcZssZ1HzYmItrWuwFPqxQMIa_aO2RdBV24q_uv_2pAVhkkzfTUma8XFMhGf9NcwyoAt7yBUH6qx1F2C', text: 'You found the house. We run the numbers on that property, or walk through next steps once your offer is accepted.' },
  { min: 30, title: 'Realtors and professional partners', how: 'Phone call', url: CAL + 'AcZssZ1vGDZF-BPL6wqjGW82tifYcTnYV7Ek_SI1AdlmVjT2Vq9wfMzKU624UOAodvLO0Gf5hXO6Mgjz', text: "For agents, attorneys, CPAs and financial planners. Talk through a client's scenario or how we can work together." },
  { min: 60, title: 'Pre-qualification consultation', how: 'Phone call', url: CAL + 'AcZssZ04PFvfk4CDijvgP7saExmzf0q0DEwnD4WSVlNgdVUGLGbPeLK_yId2iwAyGtuBvLNwNQ8Vy62Y', text: 'You have bought before, or your situation takes some explaining: self-employed, investment property, a unique income story. We map out what you qualify for.' },
  { min: 90, title: 'First-time homebuyer consultation', how: 'Google Meet video', featured: true, url: CAL + 'AcZssZ2AVjBtw-FHb0D4Z4eqdKw3kmdWXvZ9bYVP3IDRUrAD4q6ejGggS6mMM06I8x5bZmozm-RQ8b6C', text: 'Just starting out and it feels like a lot? I explain the whole process, what you qualify for and what you can truly afford. Join from a computer so we can look at your numbers together.' },
];


const Icons = {
  Blueprint: () => <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>,
  Target: () => <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Users: () => <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Star: () => <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Mail: () => <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Home: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Dollar: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  Shield: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  ShieldCheck: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>,
  Refresh: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
  Activity: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Key: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>,
  CreditCard: () => <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-2px',marginRight:'6px'}}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  Bolt: () => <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Phone: () => <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
  Person: () => <svg aria-hidden="true" focusable="false" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Menu: () => <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Close: () => <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', interest: 'Buying a Home', message: '', company: '' }) // company = honeypot
  const [formStatus, setFormStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email) return setFormStatus('error')
    setFormStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setFormStatus('success')
        setFormData({ name: '', email: '', phone: '', interest: 'Buying a Home', message: '', company: '' })
      } else {
        setFormStatus('error')
      }
    } catch { setFormStatus('error') }
    setTimeout(() => setFormStatus(null), 8000)
  }

  // The agent and loan-program cards light up under the cursor: one listener tells the
  // hovered card where the pointer is (--px / --py), and App.css draws the glow there.
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest('.feature-card, .program-card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--px', `${Math.round(e.clientX - r.left)}px`)
      card.style.setProperty('--py', `${Math.round(e.clientY - r.top)}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  const scrollTo = (id, e) => {
    if (e) e.preventDefault()
    setMobileMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      {/* HEADER */}
      <header className="header">
        <div className="container">
          <a href="#hero" className="logo" onClick={(e) => scrollTo('hero', e)} aria-label="Chris Granger Mortgage home" style={{textDecoration:'none'}}>
            <svg viewBox="0 0 100 100" fill="none" style={{width:32,height:32,borderRadius:7,overflow:'hidden',flexShrink:0}}>
              <defs><linearGradient id="rs-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#3B6BF5"/><stop offset="100%" stopColor="#2B4FCE"/></linearGradient></defs>
              <rect width="100" height="100" fill="url(#rs-bg)"/>
              <polygon points="50,4 8,22 50,17 92,22" fill="rgba(255,255,255,0.95)"/>
              <polygon points="50,17 92,22 92,26 50,21" fill="rgba(255,255,255,0.48)"/>
              <polygon points="50,17 8,22 8,26 50,21" fill="rgba(255,255,255,0.68)"/>
              <polygon points="8,30 50,25 92,30 50,35" fill="rgba(255,255,255,0.90)"/>
              <polygon points="8,30 50,35 50,38 8,33" fill="rgba(255,255,255,0.58)"/>
              <polygon points="50,35 92,30 92,33 50,38" fill="rgba(255,255,255,0.40)"/>
              <polygon points="8,44 50,39 92,44 50,49" fill="rgba(255,255,255,0.70)"/>
              <polygon points="8,44 50,49 50,52 8,47" fill="rgba(255,255,255,0.45)"/>
              <polygon points="50,49 92,44 92,47 50,52" fill="rgba(255,255,255,0.28)"/>
              <polygon points="8,58 50,53 92,58 50,63" fill="rgba(255,255,255,0.50)"/>
              <polygon points="8,58 50,63 50,66 8,61" fill="rgba(255,255,255,0.32)"/>
              <polygon points="50,63 92,58 92,61 50,66" fill="rgba(255,255,255,0.18)"/>
              <polygon points="8,72 50,67 92,72 50,77" fill="rgba(255,255,255,0.34)"/>
              <polygon points="8,72 50,77 50,80 8,75" fill="rgba(255,255,255,0.20)"/>
              <polygon points="50,77 92,72 92,75 50,80" fill="rgba(255,255,255,0.10)"/>
            </svg>
            <span className="logo-text">Chris Granger</span>
            <span className="logo-divider">/</span>
            <span className="logo-sub">Mortgage</span>
          </a>
          <nav className="nav">
            <a href="#how" onClick={(e) => scrollTo('how', e)}>Process</a>
            <a href="#reviews" onClick={(e) => scrollTo('reviews', e)}>Reviews</a>
            <a href="#about" onClick={(e) => scrollTo('about', e)}>About</a>
            <a href="#loans" onClick={(e) => scrollTo('loans', e)}>Programs</a>
            <a href="#highcost" onClick={(e) => scrollTo('highcost', e)}>Credits</a>
            <a href="#calculator" onClick={(e) => scrollTo('calculator', e)}>Calculator</a>
            <a href="#pricepoint" onClick={(e) => scrollTo('pricepoint', e)}>PricePoint</a>
            <a href="#newsletter" onClick={(e) => scrollTo('newsletter', e)}>Newsletter</a>
            <a href="#agents" onClick={(e) => scrollTo('agents', e)}>Agents</a>
            <a href="/learn/" style={{color:'var(--accent-light)'}}>Learn</a>
            <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="nav-cta">Get Started</a>
          </nav>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div id="mobile-menu" style={{background:'var(--bg-elevated)',borderBottom:'1px solid var(--border)',padding:'16px 24px',display:'flex',flexDirection:'column',gap:'12px'}}>
            {['how','reviews','about','loans','highcost','calculator','pricepoint','newsletter','agents'].map(id => (
              <a key={id} href={`#${id}`} onClick={(e) => scrollTo(id, e)} style={{color:'var(--text-secondary)',fontSize:'0.9rem',cursor:'pointer',textTransform:'capitalize'}}>{id === 'loans' ? 'Programs' : id === 'highcost' ? 'Credits' : id === 'how' ? 'Process' : id}</a>
            ))}
            <a href="/learn/" style={{color:'var(--accent-light)',fontSize:'0.9rem'}}>Learn</a>
            <a href="#contact" onClick={(e) => { setMobileMenuOpen(false); scrollTo('contact', e); }} className="btn btn-accent" style={{marginTop:'8px',textAlign:'center'}}>Get Started</a>
          </div>
        )}
      </header>
      <main id="main">

      {/* FIRST SCREEN: the hero and the stats box fill one screen together, so the film frame starts on the next */}
      <div className="first-screen">
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-aurora">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
        <div className="hero-grid"></div>
        <div className="container animate">
          <div className="label" style={{marginBottom:'24px'}}>Mortgage Broker &middot; NMLS #952015</div>
          <h1>Your mortgage,<br/><span className="gradient">simplified.</span></h1>
          <p className="subtitle">I built the tools that make every dollar visible, so you make the best decision on the biggest purchase of your life.</p>
          <div className="btn-group" style={{justifyContent:'center'}}>
            <a href="#calculator" onClick={(e) => scrollTo('calculator', e)} className="btn btn-shimmer btn-lg" style={{cursor:'pointer'}}>Build Your Blueprint</a>
            <a href={LINKS.book} className="btn btn-secondary btn-lg">Schedule a Call &rarr;</a>
          </div>
          <div className="hero-badges">
            <div className="hero-chip"><div className="dot"></div>300+ Five-Star Reviews</div>
            <div className="hero-chip"><div className="dot" style={{background:'var(--amber)'}}></div>Best Broker, Alameda</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-row">
            <div><div className="stat-value">1,000+</div><p>Loans Closed</p></div>
            <div><div className="stat-value">14</div><p>Years</p></div>
            <div><div className="stat-value">8</div><p>States Licensed</p></div>
            <div><div className="stat-value">5.0</div><p>Yelp Rating</p></div>
          </div>
        </div>
      </section>
      </div>

      {/* HOW IT WORKS: the pinned "hello to keys" film frame */}
      <HelloToKeys applyUrl={LINKS.apply} callUrl={LINKS.book} />

      {/* FULL REVIEWS */}
      <section className="section" id="reviews">
        <div className="container">
          <div className="section-header">
            <div className="label">Client Reviews</div>
            <div className="glow-line"></div>
            <h2>300+ five-star reviews.</h2>
          </div>
          <div className="review-featured-row">
            <div className="review-card featured"><div className="review-featured-label"><span aria-hidden="true">★</span> Featured Review</div><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"I was skeptical when my husband said 'you're going to love his spreadsheet.' I've never loved a spreadsheet in my life. But my skepticism was undeserved. Chris and his spreadsheet made home ownership feel achievable, and he's the reason I'm writing this as a brand new homeowner. He was kind, patient, and left nothing unexplained."</p><div className="review-meta"><div className="review-avatar">LZ</div><div><p className="review-author">Lauren Z.</p><p className="review-source">Google</p></div></div></div>
            <div className="review-card featured"><div className="review-featured-label"><span aria-hidden="true">★</span> Featured Review</div><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"If another lender told you that you don't qualify, don't give up. Reach out to Chris. He explored every available option and worked tirelessly to find a solution. Thanks to his team's dedication, we got the keys to our new home in just three weeks. His knowledge, creativity, and determination truly set him apart."</p><div className="review-meta"><div className="review-avatar">D</div><div><p className="review-author">Daniel</p><p className="review-source">Google</p></div></div></div>
            <div className="review-card featured"><div className="review-featured-label"><span aria-hidden="true">★</span> Featured Review</div><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"What sets Chris apart is that he doesn't just process loans, he educates his clients. He guided us through purchasing our first two properties and recently helped us refinance one. Throughout every transaction, we always felt informed, supported, and confident. I recommend Chris without hesitation."</p><div className="review-meta"><div className="review-avatar">JB</div><div><p className="review-author">Jeorgea B.</p><p className="review-source">Yelp</p></div></div></div>
            <div className="review-card featured"><div className="review-featured-label"><span aria-hidden="true">★</span> Featured Review</div><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"I'm self-employed, so my income isn't straightforward. Chris never once made it feel like we were a burden. He spent countless hours running scenarios and explaining our options. If you're looking for a mortgage broker, especially if you're self-employed, I couldn't recommend him more highly."</p><div className="review-meta"><div className="review-avatar">AK</div><div><p className="review-author">Aaron K.</p><p className="review-source">Yelp</p></div></div></div>
          </div>
          <div className="review-row">
            <div className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"His spreadsheet is incredible. Chris walked us through every detail step by step."</p><div className="review-meta"><div className="review-avatar">FH</div><div><p className="review-author">First-Time Buyer</p><p className="review-source">Yelp</p></div></div></div>
            <div className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"Incredible ability to connect people with products, even when other lenders say no."</p><div className="review-meta"><div className="review-avatar">BH</div><div><p className="review-author">Homeowner</p><p className="review-source">Google</p></div></div></div>
            <div className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"Blueprint showed us exactly where every dollar was going. No surprises."</p><div className="review-meta"><div className="review-avatar">RC</div><div><p className="review-author">Repeat Client</p><p className="review-source">Yelp</p></div></div></div>
          </div>
          <div className="review-row" style={{marginTop:'16px'}}>
            <div className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"The only lender I trust with my clients. Communication is top-notch, tools are next-level."</p><div className="review-meta"><div className="review-avatar">SA</div><div><p className="review-author">SF Agent</p><p className="review-source">Yelp</p></div></div></div>
            <div className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"Closed our jumbo in under 3 weeks when our lender dropped the ball. Saved our purchase."</p><div className="review-meta"><div className="review-avatar">SB</div><div><p className="review-author">SF Buyer</p><p className="review-source">Yelp</p></div></div></div>
            <div className="review-card"><div className="review-stars" role="img" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></div><p className="review-text">"Refinance analysis saved us $400/mo. Showed exactly when we'd break even. No one else came close."</p><div className="review-meta"><div className="review-avatar">OH</div><div><p className="review-author">Oakland Homeowner</p><p className="review-source">Yelp</p></div></div></div>
          </div>
          <div style={{textAlign:'center',marginTop:'32px',display:'flex',gap:'12px',justifyContent:'center',flexWrap:'wrap'}}>
            <a href={LINKS.experience} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Experience.com &rarr;</a>
            <a href={LINKS.yelp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Yelp &rarr;</a>
            <a href={LINKS.google} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Google &rarr;</a>
            <a href={LINKS.zillow} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Zillow &rarr;</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="aurora"></div>
        <div className="container">
          <h2>Ready to<br/><span className="gradient" style={{background:'linear-gradient(135deg,var(--accent-bright),var(--blue),var(--teal))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>map out your loan?</span></h2>
          <p>First-time buyer, move-up, investor. Let's build your Blueprint.</p>
          <div className="btn-group" style={{justifyContent:'center'}}>
            <a href="#calculator" onClick={(e) => scrollTo('calculator', e)} className="btn btn-accent btn-lg" style={{cursor:'pointer'}}>Build Your Blueprint &rarr;</a>
            <a href={LINKS.book} className="btn btn-secondary btn-lg">Schedule a Call</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid-v3">
            <div style={{aspectRatio:'1',borderRadius:'var(--radius-xl)',background:'var(--bg-card)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
              <img src="/headshot.jpg" width="667" height="1000" alt="Chris Granger, mortgage broker" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center 24%'}} onError={(e)=>{e.currentTarget.outerHTML='<svg width=\"80\" height=\"80\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23737373\" stroke-width=\"1\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>'}} />
            </div>
            <div>
              <div className="label">About</div>
              <h2 style={{fontSize:'2.4rem',margin:'16px 0 20px'}}>Hi, I'm Chris.</h2>
              <p style={{color:'var(--text-secondary)',marginBottom:'16px',fontSize:'0.95rem',lineHeight:'1.7'}}>Mortgage broker since 2012. Over 1,000 loans. Based in the Bay Area. I built <strong style={{color:'var(--text-primary)'}}>Mortgage Blueprint</strong> because the industry was designed to confuse people, and I wanted to fix that.</p>
              <p style={{color:'var(--text-secondary)',marginBottom:'28px',fontSize:'0.95rem',lineHeight:'1.7'}}>As a broker (not a bank), I shop your loan across 100+ wholesale lenders. I'm not selling you a product. I'm building you a plan.</p>
              <div className="btn-group">
                <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="btn btn-primary" style={{cursor:'pointer'}}>Work with me</a>
                <a href="/about/" className="btn btn-secondary">Meet the team &rarr;</a>
              </div>
              <div style={{display:'flex',flexWrap:'wrap',gap:'6px',marginTop:'24px'}}>
                {['CA','OR','WA','NV','AZ','CO','HI','TX'].map(s => (
                  <span key={s} className="program-tag" style={{background:'var(--bg-surface)',borderColor:'var(--border)',color:'var(--text-secondary)'}}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN PROGRAMS */}
      <section className="light-section" id="loans">
        <div className="container">
          <div className="section-header">
            <div className="label">Loan Programs</div>
            <div className="glow-line"></div>
            <h2>Find the right loan.</h2>
            <p>100+ lenders. Hundreds of products. Here are the ones I use most.</p>
          </div>
          <div className="program-grid">
            <div className="program-card"><h3><Icons.Home />Conventional</h3><p>Good credit, steady income. The workhorse loan.</p><div><span className="program-tag">3% down</span><span className="program-tag">Fixed & ARM</span><span className="program-tag">Conforming</span></div></div>
            <div className="program-card"><h3><Icons.Dollar />Jumbo</h3><p>Bay Area homes above conforming limits.</p><div><span className="program-tag">Above conforming</span><span className="program-tag">IO available</span><span className="program-tag">Up to $3M+</span></div></div>
            <div className="program-card"><h3><Icons.Shield />FHA</h3><p>Flexible qualifying for first-time buyers.</p><div><span className="program-tag">3.5% down</span><span className="program-tag">580+ FICO</span><span className="program-tag">Gift funds OK</span></div></div>
            <div className="program-card"><h3><Icons.ShieldCheck />VA</h3><p>Zero-down for vets and active military.</p><div><span className="program-tag">$0 down</span><span className="program-tag">No MI</span><span className="program-tag">Competitive</span></div></div>
            <div className="program-card"><h3><Icons.Refresh />Refinance</h3><p>Lower rate, shorter term, cash out, drop PMI.</p><div><span className="program-tag">Rate & term</span><span className="program-tag">Cash-out</span><span className="program-tag">Streamline</span></div></div>
            <div className="program-card"><h3><Icons.Activity />Investment</h3><p>Single-family, multi-unit, DSCR loans.</p><div><span className="program-tag">DSCR</span><span className="program-tag">1-4 units</span><span className="program-tag">ROI analysis</span></div></div>
            <div className="program-card"><h3><Icons.Key />First-Time Buyer</h3><p>Programs to make Bay Area homeownership real.</p><div><span className="program-tag">DPA</span><span className="program-tag">3% down</span><span className="program-tag">Blueprint</span></div></div>
            <div className="program-card"><h3><Icons.CreditCard />Non-QM</h3><p>Self-employed, 1099, bank statements, foreign national.</p><div><span className="program-tag">Bank stmt</span><span className="program-tag">1099</span><span className="program-tag">Asset depletion</span></div></div>
          </div>
        </div>
      </section>

      {/* HIGH COST AREA PURCHASE PROGRAM */}
      <section className="section" id="highcost" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <div style={{border:'1px solid var(--border)',borderRadius:'var(--radius-xl)',background:'linear-gradient(135deg,rgba(59,107,245,0.08),rgba(43,79,206,0.04))',padding:'40px',position:'relative',overflow:'hidden'}}>
            <div className="label" style={{color:'var(--accent-light)'}}>First-Time Buyer Spotlight</div>
            <div className="glow-line" style={{margin:'14px 0 20px'}}></div>
            <h2 style={{fontSize:'2.1rem',letterSpacing:'-0.04em',marginBottom:'14px'}}>High Cost Area Purchase Program</h2>
            <p style={{color:'var(--text-secondary)',fontSize:'1rem',lineHeight:'1.7',maxWidth:'640px',marginBottom:'28px'}}>
              Agency price credits toward an <strong style={{color:'var(--text-primary)'}}>interest rate buydown</strong> for first-time buyers purchasing in the Bay Area's designated high-cost census tracts. Not a loan, not a grant, not taxable. And it never has to be paid back.
            </p>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'12px',marginBottom:'30px'}}>
              <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'18px'}}>
                <div style={{fontFamily:'var(--mono)',fontSize:'1.4rem',fontWeight:700,color:'var(--accent-light)'}}>Agency</div>
                <div style={{color:'var(--text-muted)',fontSize:'0.8rem',marginTop:'4px'}}>Price credits for a buydown</div>
              </div>
              <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'18px'}}>
                <div style={{fontFamily:'var(--mono)',fontSize:'1.4rem',fontWeight:700,color:'var(--accent-light)'}}>FTHB</div>
                <div style={{color:'var(--text-muted)',fontSize:'0.8rem',marginTop:'4px'}}>No ownership in past 3 years</div>
              </div>
              <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'18px'}}>
                <div style={{fontFamily:'var(--mono)',fontSize:'1.4rem',fontWeight:700,color:'var(--accent-light)'}}>≤120%</div>
                <div style={{color:'var(--text-muted)',fontSize:'0.8rem',marginTop:'4px'}}>Of Area Median Income</div>
              </div>
              <div style={{background:'var(--bg-card)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'18px'}}>
                <div style={{fontFamily:'var(--mono)',fontSize:'1.4rem',fontWeight:700,color:'var(--accent-light)'}}>10 days</div>
                <div style={{color:'var(--text-muted)',fontSize:'0.8rem',marginTop:'4px'}}>Can close in as few as</div>
              </div>
            </div>
            <div className="btn-group">
              <a href="/learn/high-cost-area-purchase-program.html" className="btn btn-accent">See how it works &rarr;</a>
              <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="btn btn-secondary" style={{cursor:'pointer'}}>Check a property</a>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="section" id="calculator" style={{textAlign:'center'}}>
        <div className="container">
          <div className="label">Mortgage Blueprint</div>
          <h2 style={{fontSize:'2.4rem',margin:'16px 0'}}>The calculator that<br/>shows <span className="gradient" style={{background:'linear-gradient(135deg,var(--accent-bright),var(--teal))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>everything.</span></h2>
          <p style={{color:'var(--text-secondary)',maxWidth:'500px',margin:'0 auto 32px'}}>Payment breakdown. Tax savings. Amortization. Side-by-side comparisons. The same tool I use with every client.</p>
          <div className="btn-group" style={{justifyContent:'center',marginBottom:'48px'}}>
            <a href={LINKS.blueprint} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Open in new tab &#8599;</a>
            <a href="#contact" onClick={(e) => scrollTo('contact', e)} className="btn btn-accent" style={{cursor:'pointer'}}>Get a custom Blueprint &rarr;</a>
          </div>
        </div>
        <div className="embed-placeholder embed-blueprint">
          <iframe src={LINKS.blueprint} title="Mortgage Blueprint" allow="clipboard-write" loading="lazy" className="embed-blueprint-frame" />
        </div>
      </section>

      {/* PRICEPOINT */}
      <section className="section" id="pricepoint" style={{textAlign:'center',borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <div className="label">PricePoint</div>
          <h2 style={{fontSize:'2.4rem',margin:'16px 0'}}>Think you know<br/>Bay Area prices?</h2>
          <p style={{color:'var(--text-secondary)',maxWidth:'460px',margin:'0 auto 48px'}}>Real homes. Real MLS data. Guess the price. Compete on leaderboards.</p>
        </div>
        <div className="embed-placeholder embed-pricepoint">
          <iframe src={LINKS.pricepoint} title="PricePoint" allow="clipboard-write" loading="lazy" className="embed-pricepoint-frame" />
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section" id="newsletter" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <div className="section-header">
            <div className="label">Newsletter</div>
            <div className="glow-line"></div>
            <h2>Three Point Thursday</h2>
            <p>Rates, market data, and strategies. Every Thursday morning.</p>
          </div>
          <div className="newsletter-card">
            <h3 style={{fontSize:'1.2rem',fontWeight:'700',marginBottom:'12px',letterSpacing:'-0.02em'}}>Join hundreds of Bay Area pros</h3>
            <p style={{color:'var(--text-secondary)',fontSize:'0.88rem',marginBottom:'24px'}}>Three actionable insights. One email. Every Thursday.</p>
            <div style={{background:'var(--bg-base)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'24px',overflow:'hidden'}}>
              <iframe src="https://chrisgranger.substack.com/embed" width="100%" height="150" style={{border:'none',background:'transparent'}} title="Subscribe to Three Point Thursday" loading="lazy" />
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))',gap:'16px',marginTop:'24px',textAlign:'left'}}>
              <div style={{padding:'16px',borderRadius:'var(--radius)',border:'1px solid var(--border)'}}>
                <p style={{fontSize:'0.75rem',fontWeight:'700',marginBottom:'4px'}}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent-light)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-1px',marginRight:'4px'}}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                  Rate Check
                </p>
                <p style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>Where rates are and where they're heading</p>
              </div>
              <div style={{padding:'16px',borderRadius:'var(--radius)',border:'1px solid var(--border)'}}>
                <p style={{fontSize:'0.75rem',fontWeight:'700',marginBottom:'4px'}}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-1px',marginRight:'4px'}}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                  Market Data
                </p>
                <p style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>Analysis and trends that affect your wallet</p>
              </div>
              <div style={{padding:'16px',borderRadius:'var(--radius)',border:'1px solid var(--border)'}}>
                <p style={{fontSize:'0.75rem',fontWeight:'700',marginBottom:'4px'}}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{verticalAlign:'-1px',marginRight:'4px'}}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                  Strategy
                </p>
                <p style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>Actionable tips you can use this week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AGENT RESOURCES */}
      <section className="section" id="agents" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <div className="section-header">
            <div className="label">For Agents</div>
            <div className="glow-line"></div>
            <h2>Your clients deserve<br/>better lending.</h2>
            <p>I built my business on agent partnerships. Here's how we work together.</p>
          </div>
          <div className="feature-grid">
            <div className="feature-card"><div className="icon"><Icons.Blueprint /></div><h3>Blueprint for clients</h3><p>Custom scenarios. Full payment breakdown. Your buyers walk into offers informed.</p></div>
            <div className="feature-card"><div className="icon"><Icons.Bolt /></div><h3>Fast pre-approvals</h3><p>Thorough review, not a rubber stamp. Listing agents trust my letters.</p></div>
            <div className="feature-card"><div className="icon"><Icons.Phone /></div><h3>Real-time updates</h3><p>Proactive communication at every milestone. No chasing.</p></div>
            <div className="feature-card"><div className="icon"><Icons.Star /></div><h3>PricePoint</h3><p>Use at open houses. Guests guess prices. Generates leads for both of us.</p></div>
            <div className="feature-card"><div className="icon"><Icons.Users /></div><h3>100+ lenders</h3><p>More approvals, better rates, creative solutions. First-time to $3M+ jumbo.</p></div>
            <div className="feature-card"><div className="icon"><Icons.Mail /></div><h3>TPT Newsletter</h3><p>Weekly talking points for buyer consultations. Stay sharp on rates.</p></div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact" style={{borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <div className="section-header">
            <div className="label">Get Started</div>
            <div className="glow-line"></div>
            <h2>Let's map out<br/>your loan.</h2>
          </div>
          <a href={LINKS.apply} target="_blank" rel="noopener noreferrer" className="apply-hero" aria-label="Apply now: start the secure online loan application">
            <span className="apply-hero-glow apply-hero-glow-a" aria-hidden="true"></span>
            <span className="apply-hero-glow apply-hero-glow-b" aria-hidden="true"></span>
            <span className="apply-hero-sheen" aria-hidden="true"></span>
            <span className="apply-hero-eyebrow">Step 1 &middot; Secure online application</span>
            <span className="apply-hero-title">Apply Now<span className="apply-hero-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>
            <span className="apply-hero-sub">Start here. The application is the fastest way to real numbers on your loan.</span>
          </a>

          <div className="talk-head" id="book">
            <h3>Rather talk first?</h3>
            <p>Pick the call that fits where you are. Every call is free, and you choose the time.</p>
          </div>
          <div className="call-grid">
            {CALLS.map(c => (
              <a key={c.url} className={'call-card' + (c.featured ? ' featured' : '')} href={c.url} target="_blank" rel="noopener noreferrer">
                <div className="call-time"><strong>{c.min}</strong><span>minutes</span></div>
                <h4>{c.title}</h4>
                <p>{c.text}</p>
                <div className="call-foot"><span className="call-how">{c.how}</span><span className="call-go">Pick a time &rarr;</span></div>
              </a>
            ))}
          </div>
          <p className="talk-alt">Not sure which one? Pick the closest fit, or call or text <a href={LINKS.phone}>(415) 987-8489</a>.</p>

          <div className="contact-grid">
            <div className="reach-panel">
              <span className="reach-glow" aria-hidden="true"></span>
              <div className="reach-top">
                <img src="/headshot-sm.jpg" alt="Chris Granger" width="64" height="64" loading="lazy" />
                <div>
                  <div className="reach-eyebrow">Direct line</div>
                  <h3>Reach Chris directly</h3>
                </div>
              </div>
              <div className="reach-rows">
                <a className="reach-row reach-row-big" href={LINKS.phone}>
                  <span className="reach-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
                  <span className="reach-text"><span className="reach-label">Call or text</span><span className="reach-value">(415) 987-8489</span></span>
                  <span className="reach-arrow" aria-hidden="true">&rarr;</span>
                </a>
                <a className="reach-row" href={LINKS.email}>
                  <span className="reach-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg></span>
                  <span className="reach-text"><span className="reach-label">Email</span><span className="reach-value">cgranger@xperthomelending.com</span></span>
                  <span className="reach-arrow" aria-hidden="true">&rarr;</span>
                </a>
                <div className="reach-row">
                  <span className="reach-icon"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span>
                  <span className="reach-text"><span className="reach-label">Location</span><span className="reach-value">Alameda & San Francisco, CA</span></span>
                </div>
              </div>
              <div className="reach-actions">
                <a className="reach-pill" href={LINKS.phone}>Call</a>
                <a className="reach-pill" href="sms:4159878489">Text</a>
                <a className="reach-pill" href={LINKS.email}>Email</a>
              </div>
              <div className="reach-foot">NMLS #952015 &middot; Xpert Home Lending</div>
            </div>
            <form className="contact-form-card" onSubmit={handleSubmit}>
              <h3>Send a message</h3>
              <p className="contact-form-sub">Tell me what you are working on. It comes straight to me.</p>
              <input type="text" name="company" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{position:'absolute',left:'-9999px'}} />
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">Name *</label>
                <input id="contact-name" className="form-input" type="text" placeholder="Full name" maxLength={100} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email *</label>
                  <input id="contact-email" className="form-input" type="email" placeholder="you@email.com" maxLength={254} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone</label>
                  <input id="contact-phone" className="form-input" type="tel" placeholder="(555) 123-4567" maxLength={30} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-interest">Interested In</label>
                <select id="contact-interest" className="form-select" value={formData.interest} onChange={e => setFormData({...formData, interest: e.target.value})}>
                  <option>Buying a Home</option>
                  <option>Refinancing</option>
                  <option>Pre-Approval</option>
                  <option>Investment Property</option>
                  <option>Jumbo Loan</option>
                  <option>First-Time Buyer</option>
                  <option>Agent Partnership</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea id="contact-message" className="form-textarea" placeholder="Tell me about your situation..." maxLength={2000} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
              </div>
              <button type="submit" className="btn btn-accent btn-lg" style={{width:'100%',marginTop:'4px',border:'none',cursor:'pointer'}} disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Sending...' : 'Send Message \u2192'}
              </button>
              {formStatus === 'success' && <p role="status" aria-live="polite" style={{fontFamily:'var(--mono)',fontSize:'0.75rem',color:'#12a150',textAlign:'center',marginTop:'12px'}}>Message sent! I'll be in touch shortly.</p>}
              {formStatus === 'error' && <p role="alert" style={{fontFamily:'var(--mono)',fontSize:'0.75rem',color:'#EF4444',textAlign:'center',marginTop:'12px'}}>That didn't go through. Email me directly at <a href="mailto:cgranger@xperthomelending.com" style={{color:'#EF4444'}}>cgranger@xperthomelending.com</a> and I'll get right back to you.</p>}
              {!formStatus && <p style={{fontFamily:'var(--mono)',fontSize:'0.72rem',color:'var(--text-muted)',textAlign:'center',marginTop:'12px'}}>Your information is encrypted and never shared.</p>}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo" style={{marginBottom:'4px'}}>
                <svg viewBox="0 0 100 100" fill="none" style={{width:28,height:28,borderRadius:6,overflow:'hidden',flexShrink:0}}>
                  <defs><linearGradient id="rs-bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#3B6BF5"/><stop offset="100%" stopColor="#2B4FCE"/></linearGradient></defs>
                  <rect width="100" height="100" fill="url(#rs-bg2)"/>
                  <polygon points="50,4 8,22 50,17 92,22" fill="rgba(255,255,255,0.95)"/>
                  <polygon points="50,17 92,22 92,26 50,21" fill="rgba(255,255,255,0.48)"/>
                  <polygon points="50,17 8,22 8,26 50,21" fill="rgba(255,255,255,0.68)"/>
                  <polygon points="8,30 50,25 92,30 50,35" fill="rgba(255,255,255,0.90)"/>
                  <polygon points="8,30 50,35 50,38 8,33" fill="rgba(255,255,255,0.58)"/>
                  <polygon points="50,35 92,30 92,33 50,38" fill="rgba(255,255,255,0.40)"/>
                  <polygon points="8,44 50,39 92,44 50,49" fill="rgba(255,255,255,0.70)"/>
                  <polygon points="8,44 50,49 50,52 8,47" fill="rgba(255,255,255,0.45)"/>
                  <polygon points="50,49 92,44 92,47 50,52" fill="rgba(255,255,255,0.28)"/>
                  <polygon points="8,58 50,53 92,58 50,63" fill="rgba(255,255,255,0.50)"/>
                  <polygon points="8,58 50,63 50,66 8,61" fill="rgba(255,255,255,0.32)"/>
                  <polygon points="50,63 92,58 92,61 50,66" fill="rgba(255,255,255,0.18)"/>
                  <polygon points="8,72 50,67 92,72 50,77" fill="rgba(255,255,255,0.34)"/>
                  <polygon points="8,72 50,77 50,80 8,75" fill="rgba(255,255,255,0.20)"/>
                  <polygon points="50,77 92,72 92,75 50,80" fill="rgba(255,255,255,0.10)"/>
                </svg>
                <span className="logo-text">Chris Granger</span>
              </div>
              <p>Bay Area mortgage broker. Alameda, San Francisco, and beyond. 1,000+ loans since 2012.</p>
            </div>
            <div>
              <h4>Navigation</h4>
              <ul className="footer-links">
                <li><a href="/about/">About</a></li>
                <li><a href="#how" onClick={(e) => scrollTo('how', e)} style={{cursor:'pointer'}}>How It Works</a></li>
                <li><a href="#loans" onClick={(e) => scrollTo('loans', e)} style={{cursor:'pointer'}}>Loan Programs</a></li>
                <li><a href="#calculator" onClick={(e) => scrollTo('calculator', e)} style={{cursor:'pointer'}}>Calculator</a></li>
                <li><a href="#pricepoint" onClick={(e) => scrollTo('pricepoint', e)} style={{cursor:'pointer'}}>PricePoint</a></li>
                <li><a href="#reviews" onClick={(e) => scrollTo('reviews', e)} style={{cursor:'pointer'}}>Reviews</a></li>
              </ul>
            </div>
            <div>
              <h4>Resources</h4>
              <ul className="footer-links">
                <li><a href="/learn/" style={{color:'var(--accent-light)'}}>Mortgage Education</a></li>
                <li><a href="/learn/high-cost-area-purchase-program.html">High Cost Area Program</a></li>
                <li><a href="#newsletter" onClick={(e) => scrollTo('newsletter', e)} style={{cursor:'pointer'}}>Three Point Thursday</a></li>
                <li><a href="#agents" onClick={(e) => scrollTo('agents', e)} style={{cursor:'pointer'}}>Agent Resources</a></li>
                <li><a href="#contact" onClick={(e) => scrollTo('contact', e)} style={{cursor:'pointer'}}>Contact</a></li>
                <li><a href={LINKS.book}>Book a Call</a></li>
                <li><a href="https://www.realstack.app/" target="_blank" rel="noopener">Built on RealStack</a></li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul className="footer-links">
                <li><a href={LINKS.phone}>(415) 987-8489</a></li>
                <li><a href={LINKS.email}>cgranger@xperthomelending.com</a></li>
                <li style={{marginTop:'6px'}}>
                  <a href={LINKS.yelp} target="_blank" rel="noopener noreferrer" style={{marginRight:'10px'}}>Yelp</a>
                  <a href={LINKS.google} target="_blank" rel="noopener noreferrer" style={{marginRight:'10px'}}>Google</a>
                  <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" style={{marginRight:'10px'}}>LinkedIn</a>
                  <a href={LINKS.substack} target="_blank" rel="noopener noreferrer">Substack</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; 2026 Chris Granger &middot; Xpert Home Lending</span>
            <span style={{fontFamily:'var(--mono)'}}>NMLS #952015 &middot; Xpert NMLS #2179191</span>
          </div>
          <div className="footer-legal">Licensed mortgage broker (NMLS #952015) operating through Xpert Home Lending, Inc. (NMLS #2179191). Licensed in CA, OR, WA, NV, AZ, CO, HI, TX. All loans subject to credit approval. Equal Housing Lender.</div>
        </div>
      </footer>

      {/* Floating Apply CTA, always visible */}
      <a
        href={LINKS.apply}
        target="_blank"
        rel="noopener noreferrer"
        className="apply-fab"
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 20px', borderRadius: 9999,
          background: 'linear-gradient(135deg, #3B6BF5, #2B4FCE)',
          color: '#fff', textDecoration: 'none',
          fontSize: '0.85rem', fontWeight: 600, letterSpacing: '-0.01em',
          boxShadow: '0 4px 20px rgba(59,107,245,0.4)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(59,107,245,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 20px rgba(59,107,245,0.4)'; }}
        aria-label="Start your loan application"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/>
        </svg>
        Apply Now
      </a>
    </>
  )
}
