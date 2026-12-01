import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { BRAND, HERO_DISHES } from '../data/cateringData';

const SPARK_POSITIONS = [
  { top: '20%', left: '22%', dx: -44, dy: -36 },
  { top: '26%', left: '74%', dx: 52, dy: -28 },
  { top: '62%', left: '18%', dx: -56, dy: 24 },
  { top: '68%', left: '78%', dx: 48, dy: 30 },
  { top: '16%', left: '52%', dx: 8, dy: -54 },
  { top: '42%', left: '82%', dx: 64, dy: -8 },
  { top: '46%', left: '14%', dx: -60, dy: 10 },
];

export default function HeroShowcase({ onSelectMenuCategory }) {
  const wrapperRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    activeIdx: 0,
    localProgress: 0,
    totalProgress: 0,
  });

  // Preload all hero dish still & action images so scroll transitions are instant
  useEffect(() => {
    HERO_DISHES.forEach((d) => {
      const i1 = new Image();
      i1.src = d.stillImage;
      if (d.actionImage !== d.stillImage) {
        const i2 = new Image();
        i2.src = d.actionImage;
      }
    });
  }, []);

  useEffect(() => {
    let rafId = null;

    const updateFromScroll = () => {
      rafId = null;
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(Math.max(-rect.top, 0), scrollable);
      const totalProgress = passed / scrollable;

      const scaled = totalProgress * HERO_DISHES.length;
      const activeIdx = Math.min(HERO_DISHES.length - 1, Math.floor(scaled));
      const localProgress =
        activeIdx === HERO_DISHES.length - 1 && totalProgress >= 0.999
          ? 1
          : scaled - activeIdx;

      setScrollState((prev) => {
        if (
          prev.activeIdx === activeIdx &&
          Math.abs(prev.localProgress - localProgress) < 0.004 &&
          Math.abs(prev.totalProgress - totalProgress) < 0.002
        ) {
          return prev;
        }
        return { activeIdx, localProgress, totalProgress };
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToDish = (idx) => {
    const el = wrapperRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const dishOffset = idx === 0 ? 0.04 : 0.48;
    const targetProgress = (idx + dishOffset) / HERO_DISHES.length;
    const targetY = el.offsetTop + targetProgress * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const { activeIdx, localProgress, totalProgress } = scrollState;
  const dish = HERO_DISHES[activeIdx];
  const hasDualFrames = dish.stillImage !== dish.actionImage;

  const morphBlend = hasDualFrames
    ? Math.min(Math.max((localProgress - 0.28) / 0.34, 0), 1)
    : 0;
  const dynamicLift = Math.sin(localProgress * Math.PI);

  const stillOpacity = hasDualFrames ? 1 - morphBlend : 1;
  const actionOpacity = hasDualFrames ? morphBlend : 0;

  const stillScale = hasDualFrames
    ? 0.98 + localProgress * 0.1
    : 0.96 + dynamicLift * 0.11;
  const actionScale = 0.9 + morphBlend * 0.14 + Math.max(0, localProgress - 0.6) * 0.08;
  const floatY = -dynamicLift * 14;
  const sparkIntensity = hasDualFrames ? morphBlend : dynamicLift;

  const checkDateWa = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Karyasthan Events & Caterers, I would like to check celebration date availability and inquire about ${dish.titleLine1} ${dish.titleLine2}.`
  )}`;

  return (
    <section
      id="top"
      ref={wrapperRef}
      className="hero-scroll-wrapper"
      style={{ '--dish-count': HERO_DISHES.length }}
    >
      <div
        className="hero-sticky"
        style={{
          '--dish-glow': dish.accentGlow,
        }}
      >
        {/* LEFT EDITORIAL INFO COLUMN */}
        <div className="hero-left">
          <div className="hero-brand-line">
            <span className="hero-brand-dash" />
            <span className="mono-eyebrow" style={{ fontSize: '0.64rem' }}>
              {BRAND.fullName.toUpperCase()}
            </span>
          </div>

          <div key={dish.id} className="hero-copy-animate">
            <div className="hero-index-row">
              <span className="hero-big-num">{dish.index}</span>
              <span className="hero-total-num">/ 0{HERO_DISHES.length}</span>
            </div>

            <div className="hero-dish-cat">{dish.category}</div>

            <h1 className="hero-dish-title">
              {dish.titleLine1}
              <span className="italic-line">{dish.titleLine2}</span>
            </h1>

            <p className="hero-dish-desc">{dish.description}</p>
          </div>

          <div className="hero-dish-meta">
            <span className="hero-badge-pill">{dish.badge}</span>
            <a
              href="#menu"
              className="hero-menu-trigger"
              onClick={() => onSelectMenuCategory?.(dish.menuCategory)}
            >
              <span>ON THE MENU</span>
              <ArrowRight size={12} />
            </a>
          </div>

          <div className="hero-action-row">
            <a
              href={BRAND.leadContact.phoneHref}
              className="hero-call-pill"
            >
              <Phone size={13} />
              <span>CALL {BRAND.leadContact.phoneDisplay}</span>
            </a>

            <a
              href={checkDateWa}
              target="_blank"
              rel="noreferrer"
              className="hero-wa-ghost"
            >
              <MessageCircle size={13} color="#4ade80" />
              <span>WHATSAPP DATE</span>
            </a>
          </div>
        </div>

        {/* CENTER CINEMATIC DISH STAGE */}
        <div className="hero-stage">
          {/* Rotating Circular Heritage Seal */}
          <div className="hero-stamp" aria-hidden="true">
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

          {/* Preloaded & Scroll-Morphed Studio Food Visual */}
          <div className="hero-dish-visual">
            <div className="hero-steam-layer" />

            <div className="hero-spice-dots" aria-hidden="true">
              {SPARK_POSITIONS.map((sp, i) => (
                <span
                  key={i}
                  className="spice-spark"
                  style={{
                    top: sp.top,
                    left: sp.left,
                    opacity: 0.15 + sparkIntensity * 0.72,
                    transform: `translate(${sp.dx * sparkIntensity}px, ${sp.dy * sparkIntensity}px) scale(${0.7 + sparkIntensity * 0.8})`,
                  }}
                />
              ))}
            </div>

            <img
              key={`${dish.id}-still`}
              src={dish.stillImage}
              alt={`${dish.titleLine1} ${dish.titleLine2}`}
              className="hero-img-layer"
              style={{
                opacity: stillOpacity,
                transform: `translateY(${floatY}px) scale(${stillScale})`,
              }}
            />

            {hasDualFrames && (
              <img
                key={`${dish.id}-action`}
                src={dish.actionImage}
                alt={`${dish.titleLine1} ${dish.titleLine2} action`}
                className="hero-img-layer"
                style={{
                  opacity: actionOpacity,
                  transform: `translateY(${floatY - 8 * morphBlend}px) scale(${actionScale})`,
                }}
              />
            )}
          </div>

          {/* GIANT FOREGROUND TYPOGRAPHY WORD anchored cleanly inside stage */}
          <div className="hero-giant-word-wrap" aria-hidden="true">
            <div
              key={dish.giantWord}
              className={`hero-giant-word ${dish.giantWord.length > 8 ? 'compact' : ''}`}
            >
              {dish.giantWord}
            </div>
          </div>
        </div>

        {/* RIGHT VERTICAL "THE FEAST" SELECTOR */}
        <aside className="hero-right" aria-label="Signature dishes selector">
          <div className="hero-table-wrap">
            <div className="hero-table-heading">THE FEAST</div>
            <div className="hero-table-list">
              {HERO_DISHES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToDish(idx)}
                  className={`hero-table-item ${idx === activeIdx ? 'active' : ''}`}
                >
                  <span className="hero-table-num">{item.index}</span>
                  <span>{item.listLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* BOTTOM SCROLL PROGRESS TRACK + SKIP TO MENU */}
        <div className="hero-bottom-bar">
          <div className="hero-scroll-hint">
            <span>
              {activeIdx < HERO_DISHES.length - 1
                ? 'SCROLL TO SERVE THE NEXT DISH'
                : 'KEEP SCROLLING TO EXPLORE KARYASTHAN'}
            </span>
          </div>

          <div className="hero-progress-track">
            <div
              className="hero-progress-fill"
              style={{ width: `${Math.max(5, totalProgress * 100)}%` }}
            />
          </div>

          <a href="#menu" className="hero-skip-link">
            SKIP TO MENU ↓
          </a>

          <div className="hero-ml-signature">{dish.malayalam}</div>
        </div>
      </div>
    </section>
  );
}
