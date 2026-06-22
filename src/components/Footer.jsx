export default function Footer() {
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
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3><span>The Velvet</span> Bean</h3>
            <p>
              Artisanal roastery and kitchen delivering slow-crafted organic coffees and freshly baked pastries daily.
            </p>
            <div className="footer-socials">
              <a href="#facebook" className="social-btn" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#instagram" className="social-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
                </svg>
              </a>
              <a href="#twitter" className="social-btn" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul className="footer-link-list">
              <li>
                <a href="#home" onClick={(e) => handleScrollTo(e, 'home')}>Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScrollTo(e, 'about')}>Our Story</a>
              </li>
              <li>
                <a href="#menu" onClick={(e) => handleScrollTo(e, 'menu')}>Our Menu</a>
              </li>
              <li>
                <a href="#estimator" onClick={(e) => handleScrollTo(e, 'estimator')}>Price Estimator</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <ul className="footer-link-list">
              <li>
                <a href="#testimonials" onClick={(e) => handleScrollTo(e, 'testimonials')}>Local Reviews</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Contact & Location</a>
              </li>
              <li>
                <a href="#privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} The Velvet Bean. All rights reserved.</p>
          <p>Designed with care for local businesses.</p>
        </div>
      </div>
    </footer>
  );
}
