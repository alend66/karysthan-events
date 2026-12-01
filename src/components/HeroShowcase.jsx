import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { BRAND, HERO_DISHES } from '../data/cateringData';

const SPARK_POSITIONS = [
  { top: '20%', left: '22%', dx: -44, dy: -38, delay: '0s', size: 6 },
  { top: '26%', left: '74%', dx: 50, dy: -34, delay: '0.6s', size: 5 },
  { top: '62%', left: '18%', dx: -52, dy: -20, delay: '1.2s', size: 5 },
  { top: '68%', left: '78%', dx: 48, dy: -22, delay: '0.9s', size: 6 },
  { top: '14%', left: '50%', dx: 6, dy: -50, delay: '0.3s', size: 7 },
  { top: '42%', left: '82%', dx: 56, dy: -16, delay: '1.5s', size: 5 },
  { top: '46%', left: '14%', dx: -54, dy: -14, delay: '1.8s', size: 6 },
  { top: '32%', left: '34%', dx: -28, dy: -42, delay: '0.45s', size: 4 },
  { top: '30%', left: '64%', dx: 32, dy: -44, delay: '1.05s', size: 5 },
];

export default function HeroShowcase({ onSelectMenuCategory }) {
  const wrapperRef = useRef(null);
  const stillImgRef = useRef(null);
  const actionImgRef = useRef(null);
  const haloRef = useRef(null);
  const progressFillRef = useRef(null);
  const activeIdxRef = useRef(0);
  const railItemRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);

  // Keep active dish pill centered in mobile horizontal rail
  useEffect(() => {
    if (window.innerWidth > 1080) return;
    const chip = railItemRefs.current[activeIdx];
    if (chip) {
      chip.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }, [activeIdx]);

  // Smart lazy preload: decode current dish + next dish only so mobile doesn't stall on initial load
  useEffect(() => {
    const preload = (idx) => {
      const d = HERO_DISHES[idx];
      if (!d) return;
      const i1 = new Image();
      i1.src = d.stillImage;
      if (d.actionImage !== d.stillImage) {
        const i2 = new Image();
        i2.src = d.actionImage;
      }
    };
    preload(activeIdx);
    preload(activeIdx + 1);
  }, [activeIdx]);

  // 60FPS direct-DOM scroll animation: ZERO React re-renders during continuous scrolling!
  useEffect(() => {
    let rafId = null;

    const applyFrame = () => {
      rafId = null;
      const el = wrapperRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(Math.max(-rect.top, 0), scrollable);
      const totalProgress = passed / scrollable;

      const scaled = totalProgress * HERO_DISHES.length;
      const nextIdx = Math.min(HERO_DISHES.length - 1, Math.floor(scaled));
      const localProgress =
        nextIdx === HERO_DISHES.length - 1 && totalProgress >= 0.999
          ? 1
          : scaled - nextIdx;

      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIdx(nextIdx);
      }

      if (progressFillRef.current) {
        progressFillRef.current.style.width = `${Math.max(5, totalProgress * 100).toFixed(2)}%`;
      }

      const currentDish = HERO_DISHES[nextIdx];
      const hasDual = currentDish.stillImage !== currentDish.actionImage;
      const morphBlend = hasDual
        ? Math.min(Math.max((localProgress - 0.28) / 0.34, 0), 1)
        : 0;
      const dynamicLift = Math.sin(localProgress * Math.PI);

      if (stillImgRef.current) {
        const sScale = hasDual ? 0.98 + localProgress * 0.1 : 0.88 + dynamicLift * 0.2;
        const fY = hasDual ? -dynamicLift * 14 : (0.45 - localProgress) * 24 - dynamicLift * 10;
        const tilt = hasDual ? 0 : (localProgress - 0.5) * 3;
        stillImgRef.current.style.opacity = hasDual ? (1 - morphBlend).toFixed(3) : '1';
        stillImgRef.current.style.transform = `translate3d(0,${fY.toFixed(1)}px,0) scale(${sScale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
      }

      if (actionImgRef.current && hasDual) {
        const aScale = 0.9 + morphBlend * 0.14 + Math.max(0, localProgress - 0.6) * 0.08;
        const fY = -dynamicLift * 14 - 8 * morphBlend;
        actionImgRef.current.style.opacity = morphBlend.toFixed(3);
        actionImgRef.current.style.transform = `translate3d(0,${fY.toFixed(1)}px,0) scale(${aScale.toFixed(3)})`;
      }

      if (haloRef.current) {
        const intensity = hasDual ? morphBlend : 0.35 + dynamicLift * 0.65;
        haloRef.current.style.opacity = (0.32 + intensity * 0.44).toFixed(2);
        haloRef.current.style.transform = `scale(${(0.84 + intensity * 0.3).toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(applyFrame);
    };

    applyFrame();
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

  const dish = HERO_DISHES[activeIdx];
  const hasDualFrames = dish.stillImage !== dish.actionImage;
  const isPayasam = dish.id === 'payasam';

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
            <a href={BRAND.leadContact.phoneHref} className="hero-call-pill">
              <Phone size={13} />
              <span className="hero-btn-desktop">CALL {BRAND.leadContact.phoneDisplay}</span>
              <span className="hero-btn-mobile">97472 08500</span>
            </a>

            <a
              href={checkDateWa}
              target="_blank"
              rel="noreferrer"
              className="hero-wa-ghost"
            >
              <MessageCircle size={13} color="#4ade80" />
              <span className="hero-btn-desktop">WHATSAPP DATE</span>
              <span className="hero-btn-mobile">WHATSAPP</span>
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

          {/* 60FPS Scroll-Morphed & Living Dish Visual */}
          <div className={`hero-dish-visual ${isPayasam ? 'is-payasam' : ''}`}>
            <div ref={haloRef} className="hero-splash-halo" aria-hidden="true" />
            <div className="hero-steam-layer" />

            <div className="hero-spice-dots" aria-hidden="true">
              {SPARK_POSITIONS.map((sp, i) => (
                <span
                  key={i}
                  className={`spice-spark ${isPayasam ? 'payasam-drop' : ''}`}
                  style={{
                    top: sp.top,
                    left: sp.left,
                    width: sp.size,
                    height: sp.size,
                    animationDelay: sp.delay,
                    '--dx': `${sp.dx * 0.45}px`,
                    '--dy': `${sp.dy * 0.45}px`,
                  }}
                />
              ))}
            </div>

            <img
              ref={stillImgRef}
              key={`${dish.id}-still`}
              src={dish.stillImage}
              alt={`${dish.titleLine1} ${dish.titleLine2}`}
              className={`hero-img-layer ${!hasDualFrames ? 'hero-img-breathe' : ''}`}
              decoding="async"
            />

            {hasDualFrames && (
              <img
                ref={actionImgRef}
                key={`${dish.id}-action`}
                src={dish.actionImage}
                alt={`${dish.titleLine1} ${dish.titleLine2} action`}
                className="hero-img-layer"
                style={{ opacity: 0 }}
                decoding="async"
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
                  ref={(el) => {
                    railItemRefs.current[idx] = el;
                  }}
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
            <div ref={progressFillRef} className="hero-progress-fill" style={{ width: '5%' }} />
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
