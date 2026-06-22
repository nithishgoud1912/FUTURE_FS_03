export default function Hero() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 75,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-subtitle">Specialty Coffee & Bakery</span>
          <h1 className="hero-title">
            Where Craft Meets <span>Warm Comfort</span>
          </h1>
          <p className="hero-desc">
            We source premium, organic micro-lot coffee beans and hand-bake fresh pastries daily in the heart of the community. Experience the difference of true craft.
          </p>
          <div className="hero-btns">
            <a
              href="#menu"
              className="btn btn-primary"
              onClick={(e) => handleScrollTo(e, 'menu')}
            >
              Explore Menu
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#estimator"
              className="btn btn-secondary"
              onClick={(e) => handleScrollTo(e, 'estimator')}
            >
              Custom Order Estimator
            </a>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="hero-circle-bg"></div>
          <img
            src="/hero_coffee.png"
            alt="Warm cup of specialty latte coffee with leaf pattern art"
            className="hero-main-img"
          />
          
          <div className="hero-floating-card floating-card-1">
            <div className="floating-icon">☕</div>
            <div className="floating-card-text">
              <h4>Single-Origin Brew</h4>
              <p>Ethiopian Yirgacheffe</p>
            </div>
          </div>

          <div className="hero-floating-card floating-card-2">
            <div className="floating-icon">🥐</div>
            <div className="floating-card-text">
              <h4>Fresh Out The Oven</h4>
              <p>Croissants Baked Daily at 5 AM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
