import React, { useEffect, useRef } from 'react';

const ORBIT_CARDS = [
  {
    src: '/images/hero-mappas-splash.jpg',
    label: 'DUCK MAPPAS',
    pos: { top: '12%', left: '7%' },
    rot: -8,
    speed: -55,
  },
  {
    src: '/images/hero-biriyani-explode.jpg',
    label: 'MALABAR DUM',
    pos: { top: '10%', right: '8%' },
    rot: 7,
    speed: -38,
  },
  {
    src: '/images/hero-beef-porotta.jpg',
    label: 'BEEF & POROTTA',
    pos: { bottom: '12%', left: '9%' },
    rot: 6,
    speed: 48,
  },
  {
    src: '/images/hero-payasam-splash.jpg',
    label: 'PALADA PAYASAM',
    pos: { bottom: '10%', right: '7%' },
    rot: -7,
    speed: 60,
  },
];

export default function GheeInterlude() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  // 60FPS direct DOM parallax (desktop only; zero scroll cost on phones!)
  useEffect(() => {
    if (window.innerWidth <= 820) return;
    let rafId = null;

    const update = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      ORBIT_CARDS.forEach((card, idx) => {
        const node = cardRefs.current[idx];
        if (node) {
          node.style.transform = `translate3d(0,${(offset * card.speed).toFixed(1)}px,0) rotate(${card.rot}deg)`;
        }
      });
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="ghee-interlude" aria-label="Tradition, Ghee, Patience">
      <img
        src="/images/editorial-ghee-pour.jpg"
        alt="Golden Kerala nadan ghee pouring"
        className="ghee-bg-img"
        loading="lazy"
        decoding="async"
      />

      {ORBIT_CARDS.map((card, idx) => (
        <div
          key={card.label}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          className="ghee-orbit-card"
          style={{
            ...card.pos,
            transform: `rotate(${card.rot}deg)`,
          }}
        >
          <img src={card.src} alt={card.label} loading="lazy" decoding="async" />
          <div className="ghee-orbit-label">{card.label}</div>
        </div>
      ))}

      <div className="ghee-center-stack">
        <span className="ghee-word-1">Tradition.</span>
        <span className="ghee-word-2">Ghee.</span>
        <span className="ghee-word-3">Patience.</span>
      </div>
    </section>
  );
}
