import { useState, useEffect } from 'react';

const ORDER_TEMPLATES = [
  { id: 'cake', name: 'Custom Drip Cake (10-12 servings)', basePrice: 45.00, desc: 'Hand-decorated layer cake with buttercream frosting and seasonal drips.' },
  { id: 'pastries', name: 'Artisan Pastry Box (12 pieces)', basePrice: 38.00, desc: 'Chef selection of warm croissants, danishes, and sweet rolls.' },
  { id: 'coffee', name: 'Office Coffee Carrier (Serves 10)', basePrice: 28.00, desc: 'Fresh hot drip coffee with cups, milk carafes, sweeteners, and stirrers.' },
  { id: 'bagels', name: 'Breakfast Bagel Platter (6 bagels)', basePrice: 42.00, desc: 'Fresh baked sesame & everything bagels with smoked salmon, spreads, and vegetables.' },
];

const ADDONS = [
  { id: 'glutenfree', name: 'Gluten-Free Option', pricePerUnit: 6.00, desc: 'Substituted with premium gluten-free almond flour.' },
  { id: 'giftbox', name: 'Premium Gift Wrap', pricePerUnit: 4.00, desc: 'Artisanal cardbox with cotton ribbon and gift tags.' },
  { id: 'card', name: 'Personalized Card', pricePerUnit: 3.00, desc: 'A handwritten letter on kraft paper (flat fee).' },
  { id: 'expedited', name: 'Rush Baking (Under 24h)', pricePerUnit: 10.00, desc: 'Priority kitchen preparation (flat fee).' }
];

export default function Calculator() {
  const [selectedTemplateId, setSelectedTemplateId] = useState('cake');
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [pricing, setPricing] = useState({ subtotal: 0, addonCost: 0, total: 0 });

  const activeTemplate = ORDER_TEMPLATES.find(t => t.id === selectedTemplateId) || ORDER_TEMPLATES[0];

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter(id => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  useEffect(() => {
    const base = activeTemplate.basePrice * quantity;
    let addonsTotal = 0;

    selectedAddons.forEach(addonId => {
      const addon = ADDONS.find(a => a.id === addonId);
      if (addon) {
        if (addonId === 'card' || addonId === 'expedited') {
          // Flat fees
          addonsTotal += addon.pricePerUnit;
        } else {
          // Per-unit fees
          addonsTotal += addon.pricePerUnit * quantity;
        }
      }
    });

    setPricing({
      subtotal: base,
      addonCost: addonsTotal,
      total: base + addonsTotal
    });
  }, [selectedTemplateId, quantity, selectedAddons]);

  const handleSendEstimate = (e) => {
    e.preventDefault();
    // Build descriptive message
    const addonsList = selectedAddons.map(id => ADDONS.find(a => a.id === id)?.name).join(', ') || 'None';
    const message = `Hi! I would like to place an order request for:
- Item: ${activeTemplate.name}
- Quantity: ${quantity}
- Addons: ${addonsList}
- Estimated Total: $${pricing.total.toFixed(2)}

Please confirm availability for my date!`;

    // Dispatch custom event to let Contact component populate its message
    const event = new CustomEvent('populate-estimate', { detail: { message } });
    window.dispatchEvent(event);

    // Scroll to contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 75,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="estimator" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <span className="title-badge">Ordering Tool</span>
          <h2 className="section-title">
            Custom Order <span>Price Estimator</span>
          </h2>
          <p className="section-subtitle">
            Planning an event or placing a large group order? Customize your order below to get a live, transparent cost estimate instantly.
          </p>
        </div>

        <div className="calc-grid">
          <form className="calc-box">
            <div className="calc-group">
              <label className="calc-label" htmlFor="calc-item">1. Choose Base Item</label>
              <select
                id="calc-item"
                className="calc-select"
                value={selectedTemplateId}
                onChange={(e) => {
                  setSelectedTemplateId(e.target.value);
                  setSelectedAddons([]);
                }}
              >
                {ORDER_TEMPLATES.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.name} — ${template.basePrice.toFixed(2)}
                  </option>
                ))}
              </select>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                {activeTemplate.desc}
              </p>
            </div>

            <div className="calc-group">
              <label className="calc-label" htmlFor="calc-quantity">2. Select Quantity</label>
              <input
                id="calc-quantity"
                type="number"
                min="1"
                max="25"
                className="calc-input"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
            </div>

            <div className="calc-group">
              <label className="calc-label">3. Optional Customizations</label>
              <div className="calc-addons-grid">
                {ADDONS.map(addon => {
                  const isSelected = selectedAddons.includes(addon.id);
                  const isFlatFee = addon.id === 'card' || addon.id === 'expedited';
                  return (
                    <label
                      key={addon.id}
                      className={`addon-checkbox ${isSelected ? 'selected' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleAddon(addon.id)}
                      />
                      <div style={{ textAlign: 'left' }}>
                        <span style={{ fontWeight: '600', fontSize: '0.9rem', display: 'block' }}>
                          {addon.name}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                          +{addon.pricePerUnit.toFixed(2)} {isFlatFee ? 'flat fee' : '/ unit'}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </form>

          <div className="calc-summary">
            <div>
              <h3 className="summary-title">Estimate Summary</h3>
              <div className="summary-row">
                <span>{activeTemplate.name}</span>
                <span>${activeTemplate.basePrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Quantity</span>
                <span>x {quantity}</span>
              </div>
              <div className="summary-row">
                <span>Base Subtotal</span>
                <span>${pricing.subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Addon Upgrades</span>
                <span>${pricing.addonCost.toFixed(2)}</span>
              </div>
            </div>

            <div>
              <div className="summary-row total">
                <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Estimated Total:</span>
                <span className="summary-price-big">${pricing.total.toFixed(2)}</span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', backgroundColor: 'var(--color-accent)' }}
                onClick={handleSendEstimate}
              >
                Send Request With This Quote
              </button>
              <p className="calc-notice">
                * Note: This is an instant pricing estimate. Custom baking orders require at least 24–48 hours notice. Payment will be finalized via invoice or phone confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
