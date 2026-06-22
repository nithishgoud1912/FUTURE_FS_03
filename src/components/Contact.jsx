import { useState, useEffect } from 'react';

export default function Contact() {
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [closingMessage, setClosingMessage] = useState('');
  
  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check store hours (Mon-Fri: 7am-4pm, Sat-Sun: 8am-3pm)
  useEffect(() => {
    const checkHours = () => {
      const now = new Date();
      const day = now.getDay(); // 0: Sunday, 6: Saturday, 1-5: Weekdays
      const hour = now.getHours();
      const minutes = now.getMinutes();
      const currentDecimalTime = hour + minutes / 60;

      let openTime = 7.0; // 7:00 AM
      let closeTime = 16.0; // 4:00 PM

      if (day === 0 || day === 6) {
        openTime = 8.0; // 8:00 AM
        closeTime = 15.0; // 3:00 PM
      }

      const isOpen = currentDecimalTime >= openTime && currentDecimalTime < closeTime;
      setIsOpenNow(isOpen);

      if (isOpen) {
        const remainingHours = closeTime - currentDecimalTime;
        if (remainingHours <= 1.0) {
          const minsLeft = Math.round(remainingHours * 60);
          setClosingMessage(`Open now! Closing soon in ${minsLeft} minutes.`);
        } else {
          setClosingMessage('Open now! Come on in for a fresh brew.');
        }
      } else {
        const nextOpenTimeStr = (day === 5 || day === 6) ? '8:00 AM' : '7:00 AM';
        setClosingMessage(`Closed now. We open at ${nextOpenTimeStr} tomorrow.`);
      }
    };

    checkHours();
    const interval = setInterval(checkHours, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  // Listen to estimate event
  useEffect(() => {
    const handlePopulateEstimate = (e) => {
      const { message } = e.detail;
      setFormData({
        name: '',
        email: '',
        subject: 'Custom Order Catering Quote',
        message: message
      });
      // Clear errors
      setErrors({});
    };

    window.addEventListener('populate-estimate', handlePopulateEstimate);
    return () => window.removeEventListener('populate-estimate', handlePopulateEstimate);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please type a message.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Mock API Submission
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <span className="title-badge">Get in touch</span>
          <h2 className="section-title">
            Visit Us or <span>Reach Out</span>
          </h2>
          <p className="section-subtitle">
            Have questions about catering, reserving our space, or ordering? Send us a message and we'll reply within 24 hours.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <div className={`live-status-badge ${isOpenNow ? 'open' : 'closed'}`}>
              <span className="status-dot"></span>
              {closingMessage}
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h4>Our Location</h4>
                <p>124 Espresso Boulevard, Coffee District, CA 90210</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h4>Phone & WhatsApp</h4>
                <p style={{ marginBottom: '4px' }}>
                  <a href="tel:+15553212326" style={{ fontWeight: '500', color: 'var(--color-primary)' }}>
                    (555) 321-BEANS
                  </a>
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  Call-in orders welcome. SMS or WhatsApp enabled.
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-details">
                <h4>General Enquiries</h4>
                <p>
                  <a href="mailto:hello@thevelvetbean.com" style={{ fontWeight: '500', color: 'var(--color-primary)' }}>
                    hello@thevelvetbean.com
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">⏰</div>
              <div className="contact-details">
                <h4>Opening Hours</h4>
                <p style={{ fontSize: '0.88rem' }}>Mon - Fri: 7:00 AM - 4:00 PM</p>
                <p style={{ fontSize: '0.88rem' }}>Sat - Sun: 8:00 AM - 3:00 PM</p>
              </div>
            </div>

            <div className="map-mock">
              {/* Modern clean SVG representation of coffee district map */}
              <svg width="100%" height="100%" viewBox="0 0 400 180" style={{ backgroundColor: '#f4f0e8' }}>
                {/* Streets layout */}
                <line x1="50" y1="0" x2="50" y2="180" stroke="#e0d6c5" strokeWidth="16" />
                <line x1="180" y1="0" x2="180" y2="180" stroke="#e0d6c5" strokeWidth="24" />
                <line x1="320" y1="0" x2="320" y2="180" stroke="#e0d6c5" strokeWidth="16" />
                <line x1="0" y1="90" x2="400" y2="90" stroke="#e0d6c5" strokeWidth="32" />
                
                {/* Park */}
                <rect x="70" y="10" width="90" height="70" rx="4" fill="#d8edd3" />
                <text x="115" y="45" fill="#6d8c64" fontSize="10" fontWeight="bold" textAnchor="middle">COFFEE PARK</text>
                
                {/* Buildings */}
                <rect x="200" y="15" width="100" height="60" rx="4" fill="#e5dfd5" />
                <rect x="70" y="110" width="90" height="60" rx="4" fill="#e5dfd5" />
                
                {/* The Velvet Bean Marker */}
                <circle cx="180" cy="90" r="14" fill="var(--color-primary)" opacity="0.2" />
                <circle cx="180" cy="90" r="7" fill="var(--color-accent)" />
              </svg>
              <div className="map-overlay">
                <div className="map-pin">
                  ☕ The Velvet Bean
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            {isSubmitted && (
              <div className="success-message">
                ✓ Thank you! Your request has been sent. We'll be in touch soon.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group" style={{ width: '100%' }}>
                  <label htmlFor="name" className="calc-label">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="calc-input"
                    placeholder="e.g. Jane Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group" style={{ width: '100%' }}>
                  <label htmlFor="email" className="calc-label">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="calc-input"
                    placeholder="e.g. jane@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="calc-label">Subject (Optional)</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="calc-input"
                  placeholder="e.g. Event Catering, Cake Order"
                  value={formData.subject}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="calc-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className="calc-input"
                  style={{ resize: 'vertical' }}
                  placeholder="How can we help you? Feel free to details your order..."
                  value={formData.message}
                  onChange={handleInputChange}
                ></textarea>
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '8px' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
