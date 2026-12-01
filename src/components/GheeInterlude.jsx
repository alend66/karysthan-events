import React, { useEffect, useRef, useState } from 'react';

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
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      setOffset(center / window.innerHeight);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="ghee-interlude" aria-label="Tradition, Ghee, Patience">
      <img
        src="/images/editorial-ghee-pour.jpg"
        alt="Golden Kerala nadan ghee pouring"
        className="ghee-bg-img"
        loading="lazy"
      />

      {ORBIT_CARDS.map((card) => (
        <div
          key={card.label}
          className="ghee-orbit-card"
          style={{
            ...card.pos,
            transform: `translateY(${offset * card.speed}px) rotate(${card.rot}deg)`,
          }}
        >
          <img src={card.src} alt={card.label} loading="lazy" />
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
