import React, { useState } from 'react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { BRAND, HERO_DISHES } from '../data/cateringData';

const QUICK_INTENTS = [
  { id: 'wedding', label: 'Weddings & Stage Decor' },
  { id: 'private', label: 'Private Sadhya & Baptism' },
  { id: 'corporate', label: 'Corporate Events' },
];

export default function HeroShowcase({
  onSelectMenuCategory,
  onSelectIntent,
  onOpenBooking,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const dish = HERO_DISHES[activeIdx];

  const handleIntentClick = (intentId) => {
    onSelectIntent?.(intentId);
    const pkgEl = document.getElementById('packages');
    if (pkgEl) pkgEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="hero-clean-section">
      <div className="container hero-clean-grid">
        {/* LEFT: CLEAR CUSTOMER VALUE PROP, 3-WAY INTENT & PRIMARY ACTIONS */}
        <div className="hero-clean-left">
          <div className="hero-brand-line">
            <span className="hero-brand-dash" />
            <span className="mono-eyebrow" style={{ fontSize: '0.66rem' }}>
              {BRAND.fullName.toUpperCase()} · {BRAND.locationShort.toUpperCase()}
            </span>
          </div>

          <h1 className="hero-clean-title">
            Kerala Wedding Catering, <br />
            <span className="editorial-italic">Sadhya &amp; Stage Decor.</span>
          </h1>

          <p className="hero-clean-motto">
            “{BRAND.tagline}” — Trusted hospitality for 50 to 5,000+ guests across
            Irinjalakuda, Thrissur, Angamaly, Kochi &amp; Palakkad.
          </p>

          {/* 3-WAY QUICK EVENT INTENT SWITCHER */}
          <div className="hero-intent-block">
            <span className="hero-intent-label">WHAT ARE YOU PLANNING?</span>
            <div className="hero-intent-chips">
              {QUICK_INTENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleIntentClick(item.id)}
                  className="hero-intent-btn"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={13} />
                </button>
              ))}
            </div>
          </div>

          {/* CLEAN NON-CLUTTERED PRIMARY ACTIONS (CALL & WHATSAPP LIVE RIGHT BELOW IN CONCIERGE STRIP) */}
          <div className="hero-clean-ctas">
            <button type="button" onClick={onOpenBooking} className="btn-gold-pill">
              <Sparkles size={14} />
              <span>GET CUSTOM MENU &amp; QUOTE</span>
            </button>

            <a href="#services" className="btn-outline-pill">
              <span>EXPLORE SERVICES</span>
              <ChevronDown size={14} />
            </a>
          </div>
        </div>

        {/* RIGHT: CLEAN INTERACTIVE DISH SHOWCASE CARD (NO SCROLL TRAP) */}
        <div className="hero-dish-card">
          <div className="hero-dish-card-head">
            <div>
              <span className="mono-eyebrow mono-accent" style={{ fontSize: '0.62rem' }}>
                {dish.index} / 0{HERO_DISHES.length} · {dish.category}
              </span>
              <h2 className="hero-card-dish-title">
                {dish.titleLine1} <span className="editorial-italic">{dish.titleLine2}</span>
              </h2>
              <span className="hero-card-dish-ml">{dish.malayalam}</span>
            </div>

            <a
              href="#menu"
              onClick={() => onSelectMenuCategory?.(dish.menuCategory)}
              className="hero-menu-trigger"
            >
              <span>SEE ON MENU</span>
              <ArrowRight size={12} />
            </a>
          </div>

          <div className="hero-dish-photo-frame">
            <img
              key={dish.id}
              src={dish.actionImage}
              alt={`${dish.titleLine1} ${dish.titleLine2}`}
              decoding="async"
            />
          </div>

          <p className="hero-card-desc">{dish.description}</p>

          <div className="hero-switcher-tabs" role="tablist" aria-label="Featured dishes">
            {HERO_DISHES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                onClick={() => setActiveIdx(idx)}
                className={`hero-switcher-btn ${idx === activeIdx ? 'active' : ''}`}
              >
                <span className="hero-table-num">{item.index}</span>
                <span>{item.listLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
