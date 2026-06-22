import { useState, useEffect } from 'react';

const REVIEWS = [
  {
    id: 1,
    text: "The sourdough bread here is unmatched. It reminds me of the tiny bakeries in Paris! Also, their Lavender Honey Latte is my daily sanity ritual. The crew is always so welcoming.",
    author: "Clara Vance",
    role: "Local Architect & Regular"
  },
  {
    id: 2,
    text: "We ordered pastry catering boxes for our office breakfast meetings, and the team was absolutely blown away by the freshness. Prompt, delicious, and beautifully presented in local boxes.",
    author: "David K.",
    role: "Tech Startup Operations Lead"
  },
  {
    id: 3,
    text: "Absolutely the coziest spot in town. I spend my Saturday mornings writing here with a double espresso and a warm cardamom danish. A true community gem.",
    author: "Marcus Thorne",
    role: "Author & Neighbor"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000); // Change review every 6 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <span className="title-badge">Reviews</span>
          <h2 className="section-title">
            Loved by the <span>Local Community</span>
          </h2>
          <p className="section-subtitle">
            Don't just take our word for it—here is what our wonderful regulars and local businesses say about our roasts and bakes.
          </p>
        </div>

        <div className="testimonials-slider">
          {REVIEWS.map((review, idx) => (
            <div
              key={review.id}
              className={`testimonial-card ${idx === activeIndex ? 'active' : ''}`}
            >
              <div className="quote-icon">“</div>
              <p className="testimonial-text">{review.text}</p>
              <div className="testimonial-author">{review.author}</div>
              <div className="testimonial-role">{review.role}</div>
            </div>
          ))}
        </div>

        <div className="slider-controls">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              className={`slider-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
