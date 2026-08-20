export default function Home() {
  return (
    <main>
      {/* 1. Sticky Nav */}
      <nav className="nav">
        <div className="nav-brand font-display">CROLEX</div>
        <ul className="nav-links">
          <li><a href="#discover">The Clog</a></li>
          <li><a href="#collection">Drop Lineup</a></li>
          <li><a href="#own">Shop Now</a></li>
        </ul>
        <a href="#own" className="nav-cta">Cop Drop</a>
      </nav>

      {/* 2. Hero Section */}
      <section className="hero" id="discover">
        <h1 className="font-display">The Ultimate Foam Clog. Elevated.</h1>
        <p>
          Molded from proprietary Croslite™ foam for cloud-like cushioning. Featuring 13 ventilation ports and our legendary locking sport-mode heel strap.
        </p>

        <div className="hero-shoe-box" style={{ background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }} className="font-mono-spec">
            MODEL: CLOG-01 &bull; RESIN FOAM
          </div>
          
          {/* Hero Foam Clog PNG Image */}
          <img 
            src="https://pngimg.com/d/crocs_PNG7.png" 
            alt="Crolex Hero Clog" 
            style={{ width: '80%', maxHeight: '280px', objectFit: 'contain', zIndex: 5, transform: 'rotate(-10deg)' }} 
          />

          <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', zIndex: 10, color: '#aaa' }} className="font-mono-spec">
            WATER-FRIENDLY &bull; ULTRA-LIGHTWEIGHT CUSHION
          </div>
        </div>
      </section>

      {/* 3. Marquee Strip */}
      <div className="marquee">
        <div className="marquee-track">
          100% CROSLITE™ FOAM &nbsp;&bull;&nbsp; WATER-FRIENDLY &nbsp;&bull;&nbsp; 13-PORT VENTILATION &nbsp;&bull;&nbsp; SPORT-MODE HEEL STRAP &nbsp;&bull;&nbsp; WASHABLE &nbsp;&bull;&nbsp; 100% CROSLITE™ FOAM &nbsp;&bull;&nbsp; WATER-FRIENDLY &nbsp;&bull;&nbsp; 13-PORT VENTILATION &nbsp;&bull;&nbsp; SPORT-MODE HEEL STRAP &nbsp;&bull;&nbsp; WASHABLE &nbsp;&bull;&nbsp;
        </div>
      </div>

      {/* 4. Features Section */}
      <section className="features">
        <h2 className="section-title font-display">Engineered for Comfort</h2>
        <div className="features-grid">
          
          <div className="feature-card">
            <span className="font-mono-spec">TECH // 01</span>
            <h3 className="font-display">Proprietary Croslite™ Foam</h3>
            <p>Incredibly light, water-friendly, and buoyant closed-cell resin designed to cradle your feet with cloud-like impact absorption.</p>
          </div>

          <div className="feature-card">
            <span className="font-mono-spec">TECH // 02</span>
            <h3 className="font-display">13-Port Ventilation</h3>
            <p>Strategically punched toe-box drainage ports shed water instantly while maximizing airflow and Jibbitz™ charm customization.</p>
          </div>

          <div className="feature-card">
            <span className="font-mono-spec">TECH // 03</span>
            <h3 className="font-display">Sport-Mode Heel Strap</h3>
            <p>A pivoting nylon strap that locks down for high-velocity sprinting or flips forward for relaxed poolside lounging.</p>
          </div>

        </div>
      </section>

      {/* 5. Collections Grid (Streetwear Drop Style) */}
      <section className="collections" id="collection">
        <div className="collections-container">
          <h2 className="section-title font-display">The Clog Lineup</h2>
          <div className="collections-grid">
            
            <div className="collection-card">
              <div className="card-top">
                <span className="font-mono-spec">COLOR: LIME</span>
                <span style={{color: 'var(--accent-mint)'}}>●</span>
              </div>
              <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '15px 0' }}>
                <img src="https://pngimg.com/d/crocs_PNG13.png" alt="Sub-Clog Lime" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <h3 className="font-display">Crolex Sub-Clog Lime</h3>
                <p className="font-mono-spec" style={{marginTop: '4px'}}>Sizes: US 7 - 13</p>
              </div>
              <div className="card-footer">
                <span className="price">$85</span>
                <span className="font-mono-spec" style={{cursor: 'pointer', color: '#000', fontWeight: 'bold'}}>Add to Cart</span>
              </div>
            </div>

            <div className="collection-card">
              <div className="card-top">
                <span className="font-mono-spec">COLOR: BANANA</span>
                <span style={{color: 'var(--accent-yellow)'}}>●</span>
              </div>
              <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '15px 0' }}>
                <img src="https://pngimg.com/d/crocs_PNG15.png" alt="Day-Clog Yellow" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <h3 className="font-display">Crolex Day-Clog Yellow</h3>
                <p className="font-mono-spec" style={{marginTop: '4px'}}>Sizes: US 7 - 13</p>
              </div>
              <div className="card-footer">
                <span className="price">$85</span>
                <span className="font-mono-spec" style={{cursor: 'pointer', color: '#000', fontWeight: 'bold'}}>Add to Cart</span>
              </div>
            </div>

            <div className="collection-card">
              <div className="card-top">
                <span className="font-mono-spec">COLOR: WHITE</span>
                <span style={{color: '#999'}}>●</span>
              </div>
              <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '15px 0' }}>
                <img src="https://pngimg.com/d/crocs_PNG7.png" alt="Classic White Foam" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <h3 className="font-display">Crolex Classic White Foam</h3>
                <p className="font-mono-spec" style={{marginTop: '4px'}}>Sizes: US 7 - 13</p>
              </div>
              <div className="card-footer">
                <span className="price">$75</span>
                <span className="font-mono-spec" style={{cursor: 'pointer', color: '#000', fontWeight: 'bold'}}>Add to Cart</span>
              </div>
            </div>

            <div className="collection-card">
              <div className="card-top">
                <span className="font-mono-spec">COLOR: ONYX</span>
                <span style={{color: 'var(--accent-pink)'}}>●</span>
              </div>
              <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '15px 0' }}>
                <img src="https://pngimg.com/d/crocs_PNG4.png" alt="Stealth Onyx Clog" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              <div>
                <h3 className="font-display">Crolex Stealth Onyx Clog</h3>
                <p className="font-mono-spec" style={{marginTop: '4px'}}>Sizes: US 7 - 13</p>
              </div>
              <div className="card-footer">
                <span className="price">$90</span>
                <span className="font-mono-spec" style={{cursor: 'pointer', color: '#000', fontWeight: 'bold'}}>Add to Cart</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Testimonial Section */}
      <section className="testimonial">
        <blockquote className="font-display">
          "These foam clogs completely changed my life. I haven't worn sneakers in months. Sport-mode is a game changer."
        </blockquote>
        <p className="font-mono-spec">— Marcus T., Verified Sneakerhead</p>
      </section>

      {/* 7. Final CTA + Footer */}
      <section className="footer-cta" id="own">
        <h2 className="font-display">Grab Your Pair Today.</h2>
        <p>Experience the ultimate lightweight foam comfort. Free shipping on all domestic orders.</p>
        <a href="#" className="btn-white">See All Clogs</a>
      </section>
    </main>
  );
}
