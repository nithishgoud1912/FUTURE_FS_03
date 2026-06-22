export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container about-grid">
        <div className="about-images">
          <img
            src="/about_cafe.png"
            alt="Cozy industrial-style interior of The Velvet Bean cafe"
            className="about-img about-img-1"
          />
          <img
            src="/about_pastries.png"
            alt="Delicious assortment of fresh golden croissants and danish pastries"
            className="about-img about-img-2"
          />
        </div>

        <div className="about-content">
          <span className="title-badge">Our Story</span>
          <h2 className="section-title">
            Crafting Smiles, <span>One Cup & Crumb</span> at a Time
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>
            Founded in 2020 by a team of passionate baristas and pastry chefs, The Velvet Bean was born out of a simple idea: that coffee and baking should never be rushed. We source our single-origin coffee beans directly from fair-trade farms, roasting them in micro-batches to unlock their unique profiles.
          </p>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '30px' }}>
            Every morning at 4:00 AM, our bakers prepare artisanal sourdough, flaky croissants, and seasonal tarts using organic flour and butter. No shortcuts, no artificial additives—just pure, slow craft.
          </p>

          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Organic Micro-Lots</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Daily Baked Specials</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2020</div>
              <div className="stat-label">Established in Town</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5.0 ★</div>
              <div className="stat-label">Google Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
