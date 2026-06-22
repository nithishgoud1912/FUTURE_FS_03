import { useState } from 'react';

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Espresso (Double Shot)',
    category: 'drinks',
    price: 3.50,
    tag: 'Classic',
    desc: 'Full-bodied, intense single-origin espresso with a rich crema.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    )
  },
  {
    id: 2,
    name: 'Lavender Honey Latte',
    category: 'drinks',
    price: 5.50,
    tag: 'Signature',
    desc: 'Espresso with steamed oat milk, organic lavender syrup, and raw wildflower honey.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    )
  },
  {
    id: 3,
    name: 'Vanilla Sweet Cream Cold Brew',
    category: 'drinks',
    price: 5.00,
    tag: 'Slow Brewed',
    desc: '24-hour steeped cold brew coffee served over ice and topped with sweet cream vanilla foam.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    )
  },
  {
    id: 4,
    name: 'Flaky Butter Croissant',
    category: 'bakery',
    price: 4.25,
    tag: 'Fresh Baked',
    desc: 'Laminated French butter pastry, baked golden brown and crisp on the outside, soft inside.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12a10 10 0 0 1 20 0z" />
        <path d="M5.5 12h13" />
        <path d="M9 12a3 3 0 0 1 6 0" />
      </svg>
    )
  },
  {
    id: 5,
    name: 'Cardamom Almond Danish',
    category: 'bakery',
    price: 4.75,
    tag: 'Pastry Chef Special',
    desc: 'Sweet yeast dough infused with cardamom, topped with almond marzipan paste and toasted flakes.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12a10 10 0 0 1 20 0z" />
        <path d="M5.5 12h13" />
        <path d="M9 12a3 3 0 0 1 6 0" />
      </svg>
    )
  },
  {
    id: 6,
    name: 'Gluten-Free Chocolate Sourdough Muffin',
    category: 'bakery',
    price: 4.50,
    tag: 'Dietary Option',
    desc: 'Rich dark cocoa and chocolate chunk muffin, naturally leavened with gluten-free wild yeast.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12a10 10 0 0 1 20 0z" />
        <path d="M5.5 12h13" />
        <path d="M9 12a3 3 0 0 1 6 0" />
      </svg>
    )
  },
  {
    id: 7,
    name: 'Avocado Sourdough Toast',
    category: 'breakfast',
    price: 12.50,
    tag: 'Best Seller',
    desc: 'Thick slice of toasted artisan sourdough, mashed avocado, soft poached egg, red chili flakes, and microgreens.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="6" />
        <line x1="12" y1="18" x2="12" y2="22" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="18" y1="12" x2="22" y2="12" />
      </svg>
    )
  },
  {
    id: 8,
    name: 'House Smoked Salmon Bagel',
    category: 'breakfast',
    price: 14.50,
    tag: 'Chef Special',
    desc: 'Toasted sesame bagel, house-cured salmon, capers, pickled red onions, dill, and whipped cream cheese.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="6" />
        <line x1="12" y1="18" x2="12" y2="22" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="18" y1="12" x2="22" y2="12" />
      </svg>
    )
  }
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredItems = activeTab === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="section">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <span className="title-badge">Our Menu</span>
          <h2 className="section-title">
            Freshly Roasted & <span>Hand-Crafted</span> Specials
          </h2>
          <p className="section-subtitle">
            Explore our daily selections of gourmet barista coffees, oven-fresh bakeries, and healthy, energy-boosting breakfasts.
          </p>
        </div>

        <div className="menu-tabs">
          {['all', 'drinks', 'bakery', 'breakfast'].map((tab) => (
            <button
              key={tab}
              className={`menu-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              style={{ textTransform: 'capitalize' }}
            >
              {tab === 'all' ? 'All Items' : tab}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-content">
                <div className="menu-meta">
                  <span className="menu-tag">{item.tag}</span>
                  <span style={{
                    color: 'var(--color-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'var(--color-accent-light)',
                    padding: '8px',
                    borderRadius: '12px'
                  }}>
                    {item.icon}
                  </span>
                </div>
                <h3 className="menu-item-title">{item.name}</h3>
                <p className="menu-item-desc" style={{ marginBottom: '16px' }}>{item.desc}</p>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '1px solid var(--color-glass-border)',
                  paddingTop: '14px',
                  marginTop: 'auto'
                }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Price per unit</span>
                  <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
