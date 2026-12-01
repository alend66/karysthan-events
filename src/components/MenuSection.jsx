import React from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function MenuSection({
  activeCategory,
  onChangeCategory,
  shortlist,
  onToggleShortlist,
  onOpenBooking,
}) {
  const [sectionRef, visible] = useReveal(0.08);
  const currentCat =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];

  return (
    <section id="menu" ref={sectionRef} className="menu-section">
      <div className="container">
        <div className={`menu-head-row reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">02</span> — CATERING MENU · മെനു തിരഞ്ഞെടുക്കാം
            </div>
            <h2 className="section-title">
              Made for the <br />
              <span className="editorial-italic">whole</span> celebration.
            </h2>
          </div>

          <p className="reels-sub">
            Curate your bespoke wedding, baptism, engagement, or reception spread. Tap
            any dish to add it to your saved menu shortlist and send directly on WhatsApp.
          </p>
        </div>

        {/* CATEGORY TABS + SEPARATE PREP HAIRLINE CHIP */}
        <div className="menu-tabs-bar">
          <div className="menu-tabs" role="tablist" aria-label="Catering menu categories">
            {MENU_CATEGORIES.map((cat) => {
              const pickedInCat = cat.items.some((i) => shortlist.includes(i.name));
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={cat.id === currentCat.id}
                  className={`menu-tab-btn ${cat.id === currentCat.id ? 'active' : ''}`}
                  onClick={() => onChangeCategory(cat.id)}
                >
                  {pickedInCat && <span className="menu-tab-picked-dot" aria-hidden="true" />}
                  <span>{cat.label}</span>
                  <span className="menu-tab-count">0{cat.items.length}</span>
                </button>
              );
            })}
          </div>

          <span className="menu-prep-chip">
            Separate Veg / Sadhya &amp; Non-Veg Prep
          </span>
        </div>

        {/* EDITORIAL MENU ROWS */}
        <div key={currentCat.id} className="menu-list">
          {currentCat.items.map((item) => {
            const isPicked = shortlist.includes(item.name);
            return (
              <div key={item.name} className={`menu-row ${isPicked ? 'picked' : ''}`}>
                <span className="menu-row-num">{item.num}</span>
                <h3 className="menu-row-name">{item.name}</h3>
                <p className="menu-row-desc">{item.desc}</p>
                <span className="menu-row-tag">{item.tag}</span>
                <button
                  type="button"
                  onClick={() => onToggleShortlist(item.name)}
                  className={`menu-pick-btn ${isPicked ? 'picked' : ''}`}
                >
                  {isPicked ? <Check size={13} /> : <Plus size={13} />}
                  <span>{isPicked ? 'SHORTLISTED' : 'ADD TO MENU'}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="menu-footer-note">
          <span className="mono-eyebrow">
            INCLUDES TANDOORI, SADHYA &amp; PAYASAM TASTINGS · LOCK 2026–27 DATES ON WHATSAPP (+91 97472 08500)
          </span>

          <button type="button" onClick={onOpenBooking} className="btn-gold-pill">
            <Sparkles size={14} />
            <span>
              {shortlist.length > 0
                ? `GET WHATSAPP QUOTE (${shortlist.length} DISHES)`
                : 'BUILD MY CUSTOM MENU ON WHATSAPP'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
