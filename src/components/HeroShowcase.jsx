import React, { useEffect, useState } from 'react';
import { ArrowRight, Flame, Layers, Sparkles } from 'lucide-react';
import { BRAND, HERO_DISHES } from '../data/cateringData';

const QUICK_INTENTS = [
  { id: 'wedding', label: 'Weddings & Stage Decor' },
  { id: 'private', label: 'Private Sadhya & Baptism' },
  { id: 'corporate', label: 'Corporate Events' },
];

const SPARKS = [
  { top: '16%', left: '22%', dx: -20, dy: -22, delay: '0s', size: 6 },
  { top: '24%', left: '78%', dx: 24, dy: -18, delay: '0.5s', size: 5 },
  { top: '58%', left: '16%', dx: -22, dy: -12, delay: '1.1s', size: 5 },
  { top: '66%', left: '82%', dx: 20, dy: -16, delay: '0.8s', size: 6 },
  { top: '12%', left: '52%', dx: 4, dy: -26, delay: '0.25s', size: 7 },
  { top: '38%', left: '85%', dx: 26, dy: -10, delay: '1.4s', size: 5 },
];

export default function HeroShowcase({
  onSelectMenuCategory,
  onSelectIntent,
  onOpenBooking,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [exploded, setExploded] = useState(true);
  const dish = HERO_DISHES[activeIdx];
  const hasDual = dish.stillImage !== dish.actionImage;

  // Whenever switching dishes, show sealed base briefly (220ms) then burst open into exploded tiers!
  const handleSelectDish = (idx) => {
    setActiveIdx(idx);
    if (HERO_DISHES[idx].stillImage !== HERO_DISHES[idx].actionImage) {
      setExploded(false);
      window.setTimeout(() => setExploded(true), 220);
    } else {
      setExploded(false);
      window.setTimeout(() => setExploded(true), 80);
    }
  };

  useEffect(() => {
    const nxt = HERO_DISHES[(activeIdx + 1) % HERO_DISHES.length];
    if (nxt) {
      const i = new Image();
      i.src = nxt.actionImage;
    }
  }, [activeIdx]);

  const handleIntentClick = (intentId) => {
    onSelectIntent?.(intentId);
    const pkgEl = document.getElementById('packages');
    if (pkgEl) pkgEl.scrollIntoView({ behavior: 'smooth' });
  };

  const progressPct = ((activeIdx + 1) / HERO_DISHES.length) * 100;

  return (
    <section
      id="top"
      className="hero-studio-section"
      style={{ '--dish-glow': dish.accentGlow }}
    >
      <div className="container hero-studio-grid">
        {/* LEFT COLUMN: DISH INDEX, STACKED TITLE, BRIEF + CUSTOMER BOOKING CTAS */}
        <div className="hero-studio-left">
          <div className="hero-brand-line">
            <span className="hero-brand-dash" />
            <span className="mono-eyebrow" style={{ fontSize: '0.64rem' }}>
              {BRAND.fullName.toUpperCase()}
            </span>
          </div>

          <div key={dish.id} className="hero-copy-animate">
            <div className="hero-studio-index">
              <span className="hero-studio-num">{dish.index}</span>
              <span className="hero-total-num">/ 0{HERO_DISHES.length}</span>
            </div>

            <div className="hero-dish-cat">{dish.category}</div>

            <h1 className="hero-studio-title">
              <span>{dish.titleLine1}</span>
              <span className="gold-word">{dish.titleLine2}</span>
            </h1>

            <p className="hero-studio-desc">{dish.description}</p>
          </div>

          <div className="hero-studio-meta">
            <button type="button" onClick={onOpenBooking} className="btn-gold-pill">
              <Sparkles size={14} />
              <span>GET QUOTE</span>
            </button>

            <a
              href="#menu"
              className="hero-menu-trigger"
              onClick={() => onSelectMenuCategory?.(dish.menuCategory)}
            >
              <span>ON THE MENU</span>
              <ArrowRight size={12} />
            </a>
          </div>

          {/* 3-WAY QUICK CUSTOMER INTENT SWITCHER (DREAM CHOICE FLOW) */}
          <div className="hero-intent-block">
            <span className="hero-intent-label">
              “{BRAND.tagline}” · SELECT EVENT TYPE
            </span>
            <div className="hero-intent-chips">
              {QUICK_INTENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleIntentClick(item.id)}
                  className="hero-intent-btn compact"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={12} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: BORDERLESS EXPLODED / BLOWN-APART DISH ANIMATION STAGE */}
        <div className="hero-studio-stage">
          {/* GIANT THIN GOLD-OUTLINED WORD BEHIND FOOD (LIKE VIDEO SMASH/TANDOOR) */}
          <div className="hero-outline-bg" aria-hidden="true">
            <span key={dish.giantWord} className="hero-outline-text">
              {dish.giantWord}
            </span>
          </div>

          {/* 4 POINTER CALLOUT ANNOTATIONS (VISIBLE WHEN EXPLODED ON DESKTOP) */}
          <div className={`hero-callouts ${exploded ? 'is-open' : ''}`} aria-hidden="true">
            {dish.callouts.map((c) => (
              <div key={c.pos} className={`hero-callout pos-${c.pos}`}>
                <span className="callout-dot" />
                <span className="callout-line" />
                <div className="callout-text">
                  <div className="callout-title">{c.title}</div>
                  <div className="callout-sub">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* EXPLODED MULTI-LAYER ANIMATED DISH (ZERO BOX BORDER!) */}
          <div
            className={`hero-explode-stage ${exploded ? 'is-exploded' : 'is-sealed'}`}
            onClick={() => setExploded((v) => !v)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setExploded((v) => !v)}
            aria-label={`Toggle exploded layer view for ${dish.titleLine1} ${dish.titleLine2}`}
          >
            <div className="hero-stage-aura" aria-hidden="true" />

            {/* Floating Spice / Aroma Embers */}
            <div className="hero-spice-dots" aria-hidden="true">
              {SPARKS.map((sp, i) => (
                <span
                  key={i}
                  className={`spice-spark ${dish.id === 'payasam' ? 'payasam-drop' : ''}`}
                  style={{
                    top: sp.top,
                    left: sp.left,
                    width: sp.size,
                    height: sp.size,
                    animationDelay: sp.delay,
                    '--dx': `${sp.dx}px`,
                    '--dy': `${sp.dy}px`,
                  }}
                />
              ))}
            </div>

            {/* Still / Sealed Base Layer (fades cleanly out when dish explodes) */}
            {hasDual && (
              <img
                src={dish.stillImage}
                alt={`${dish.titleLine1} ${dish.titleLine2} sealed`}
                className="explode-base-still"
                decoding="async"
              />
            )}

            {/* 3 Vertical Feathered Exploding Strata Layers that actually rise & separate in mid-air */}
            <div className="explode-stack" aria-hidden={!exploded && hasDual}>
              <img
                src={dish.actionImage}
                alt={`${dish.titleLine1} ${dish.titleLine2} garnish layer`}
                className="explode-tier tier-top"
                decoding="async"
              />
              <img
                src={dish.actionImage}
                alt={`${dish.titleLine1} ${dish.titleLine2} core layer`}
                className="explode-tier tier-mid"
                decoding="async"
              />
              <img
                src={dish.actionImage}
                alt={`${dish.titleLine1} ${dish.titleLine2} base pot`}
                className="explode-tier tier-base"
                decoding="async"
              />
            </div>

            {/* Subtle Explode/Seal Interactive Chip */}
            <span className="hero-explode-pill">
              <Layers size={12} />
              <span>{exploded ? 'EXPLODED LAYERS' : 'TAP TO EXPLODE'}</span>
            </span>
          </div>

          {/* ROTATING CIRCULAR BRAND SEAL BOTTOM-LEFT OF STAGE */}
          <div className="hero-stamp hero-studio-stamp" aria-hidden="true">
            <svg className="hero-stamp-ring" viewBox="0 0 120 120">
              <defs>
                <path
                  id="karyasthanSealPath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#e8a838"
                fontSize="7.4"
                fontFamily="DM Mono, monospace"
                textLength="270"
                lengthAdjust="spacing"
              >
                <textPath href="#karyasthanSealPath">
                  ★ IRINJALAKUDA · AVITTATHUR · MAKE YOURS DREAMS HAPPEN ·
                </textPath>
              </text>
            </svg>
            <div className="hero-stamp-core">
              <img
                src="/images/karyasthan-logo.jpg"
                alt=""
                className="karyasthan-logo-img"
                style={{ width: '140%', maxWidth: 'none' }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SPICE DIAL GAUGE + INTERACTIVE DISH SELECTOR */}
        <aside className="hero-studio-right" aria-label="Signature dishes selector">
          <div className="hero-gauge-row">
            <div className="hero-spice-ring">
              <svg viewBox="0 0 72 72">
                <circle cx="36" cy="36" r="30" className="gauge-track" />
                <circle
                  cx="36"
                  cy="36"
                  r="30"
                  className="gauge-arc"
                  style={{ strokeDashoffset: `${188 - (dish.heatLevel / 3) * 140}` }}
                />
              </svg>
              <div className="gauge-val">
                <strong>{dish.spiceCount}</strong>
                <span>{dish.spiceUnit}</span>
              </div>
            </div>

            <div className="hero-heat-col">
              <span className="hero-heat-eyebrow">FLAVOUR</span>
              <div className="hero-flames" aria-hidden="true">
                {[1, 2, 3].map((lvl) => (
                  <Flame
                    key={lvl}
                    size={13}
                    fill={lvl <= dish.heatLevel ? '#e8a838' : 'none'}
                    color={lvl <= dish.heatLevel ? '#e8a838' : '#4a4035'}
                  />
                ))}
              </div>
              <span className="hero-heat-label">{dish.heatLabel}</span>
            </div>
          </div>

          <div className="hero-table-wrap">
            <div className="hero-table-heading">SIGNATURE SPREAD</div>
            <div className="hero-table-list">
              {HERO_DISHES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectDish(idx)}
                  className={`hero-table-item ${idx === activeIdx ? 'active' : ''}`}
                >
                  <span className="hero-table-num">{item.index}</span>
                  <span>{item.listLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* BOTTOM STUDIO BAR MATCHING VIDEO */}
      <div className="container hero-studio-bottom">
        <span className="hero-bottom-hint">
          CLICK ANY DISH OR TAP IMAGE TO EXPLODE LAYERS
        </span>
        <div className="hero-progress-track">
          <div className="hero-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="hero-ml-signature">{dish.malayalam}</div>
      </div>
    </section>
  );
}
