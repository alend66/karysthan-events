import React, { useEffect, useRef } from 'react';

export default function DeliveryVanRoad({ isModalOpen }) {
  const sceneRef = useRef(null);
  const roadRef = useRef(null);
  const vanRef = useRef(null);
  const wheelBackRef = useRef(null);
  const wheelFrontRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let lastY = window.scrollY;
    let tiltTimer = null;

    const update = () => {
      rafId = null;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const heroEl = document.getElementById('top');
      const heroEnd = heroEl ? heroEl.offsetTop + heroEl.offsetHeight - vh * 0.7 : vh * 4;
      const maxY = Math.max(1, document.documentElement.scrollHeight - vh);
      const show = y >= heroEnd && y < maxY - 140;

      if (sceneRef.current) {
        sceneRef.current.style.opacity = show ? '1' : '0';
        sceneRef.current.style.transform = show ? 'translate3d(0,0,0)' : 'translate3d(0,36px,0)';
      }

      if (roadRef.current) {
        roadRef.current.style.setProperty('--rx', `${-(y * 0.85) % 80}px`);
      }

      const deg = (y * 1.15) % 360;
      const rot = `rotate(${deg}deg)`;
      if (wheelBackRef.current) wheelBackRef.current.style.transform = rot;
      if (wheelFrontRef.current) wheelFrontRef.current.style.transform = rot;

      if (vanRef.current) {
        const dy = y - lastY;
        const tilt = Math.max(-1, Math.min(1, dy / 65)) * -2.2;
        vanRef.current.style.rotate = `${tilt.toFixed(2)}deg`;
        clearTimeout(tiltTimer);
        tiltTimer = setTimeout(() => {
          if (vanRef.current) vanRef.current.style.rotate = '0deg';
        }, 120);
      }

      lastY = y;
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      clearTimeout(tiltTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (isModalOpen) return null;

  return (
    <div ref={sceneRef} className="eeco-scene" aria-hidden="true">
      <div ref={roadRef} className="eeco-road" />

      <div ref={vanRef} className="eeco-van">
        {/* Warm headlight beam pool across dark road */}
        <div className="eeco-beam" />
        <div className="eeco-lamp-glow" />
        <div className="eeco-puffs">
          <i />
          <i />
          <i />
        </div>

        {/* Custom Maruti Suzuki EECO Catering Delivery Van SVG */}
        <svg
          className="eeco-svg"
          viewBox="0 0 360 158"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Karyasthan Eeco Catering Delivery Van"
        >
          {/* Roof Catering Rack + Brass Dum Handi Silhouettes */}
          <path
            d="M44 28 H236 M58 28 V36 M106 28 V36 M156 28 V36 M206 28 V36 M232 28 V36"
            stroke="#c89a45"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="40" y="21" width="198" height="7" rx="3" stroke="#e8a838" strokeWidth="2.2" fill="rgba(232,168,56,0.12)" />
          {/* Two brass catering containers strapped on carrier */}
          <rect x="74" y="10" width="38" height="12" rx="4" fill="#c9852c" stroke="#f5d06e" strokeWidth="1.2" />
          <rect x="122" y="12" width="44" height="10" rx="3" fill="#a86820" stroke="#e8a838" strokeWidth="1.2" />
          <rect x="176" y="14" width="34" height="8" rx="3" fill="#2a241e" stroke="#d49a3a" strokeWidth="1.1" />

          {/* Main Compact Boxy EECO Body Shell (Pearl Cream-Ivory Luxury Finish) */}
          <path
            d="M28 118 L28 48 C28 38 35 34 45 34 L242 34 C253 34 261 38 269 48 L296 76 L326 84 C334 86 338 92 338 100 L338 116 C338 121 334 124 328 124 L305 124 C303 105 289 96 274 96 C259 96 245 105 243 124 L116 124 C114 105 100 96 85 96 C70 96 56 105 54 124 L35 124 C30 124 28 121 28 118 Z"
            fill="url(#eecoBodyGrad)"
            stroke="#d8cbb5"
            strokeWidth="2"
          />

          {/* Lower Dark Trim Skirt */}
          <path
            d="M28 114 H54 M116 114 H243 M305 114 H338"
            stroke="#2a241f"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Signature Karyasthan Obsidian + Saffron Gold Livery Stripe */}
          <rect x="30" y="79" width="234" height="18" rx="2" fill="#120f0c" />
          <rect x="30" y="76" width="248" height="3" fill="#e8a838" />
          <rect x="30" y="97" width="234" height="2.4" fill="#f7dc1b" />

          {/* Side Branding Text: KARYASTHAN + EECO */}
          <text
            x="146"
            y="92"
            textAnchor="middle"
            fill="#f7dc1b"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="800"
            fontSize="12.5"
            letterSpacing="2.2"
          >
            KARYASTHAN
          </text>
          <text
            x="146"
            y="108"
            textAnchor="middle"
            fill="#5e5244"
            fontFamily="DM Mono, monospace"
            fontWeight="600"
            fontSize="7"
            letterSpacing="1.8"
          >
            EECO · CATERING DELIVERY
          </text>

          {/* Compact Cargo / Sliding Door Windows (Dark Tinted Glass) */}
          <rect x="42" y="44" width="66" height="26" rx="4" fill="#181512" stroke="#5a5046" strokeWidth="1.5" />
          <rect x="116" y="44" width="76" height="26" rx="4" fill="#181512" stroke="#5a5046" strokeWidth="1.5" />
          {/* Sliding Door Vertical Seam + Handle */}
          <line x1="112" y1="36" x2="112" y2="114" stroke="#b9ab96" strokeWidth="1.2" />
          <line x1="201" y1="36" x2="201" y2="114" stroke="#b9ab96" strokeWidth="1.2" />
          <rect x="191" y="70" width="7" height="3" rx="1.5" fill="#2d2620" />

          {/* Front Cab Door Window & Sloped EECO Windshield */}
          <path
            d="M208 44 H244 C250 44 256 47 261 53 L276 70 H208 V44 Z"
            fill="#1e1a16"
            stroke="#5a5046"
            strokeWidth="1.5"
          />
          <path d="M214 48 L226 67" stroke="rgba(255,244,214,0.22)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="214" y="73" width="9" height="3" rx="1.5" fill="#2d2620" />
          {/* Wing Mirror */}
          <rect x="268" y="64" width="8" height="12" rx="2.5" fill="#1a1613" stroke="#7c6e5f" strokeWidth="1" />

          {/* EECO Badge on Front Door */}
          <rect x="272" y="83" width="32" height="10" rx="2" fill="#14110e" />
          <text
            x="288"
            y="90.5"
            textAnchor="middle"
            fill="#e8a838"
            fontFamily="DM Mono, monospace"
            fontWeight="700"
            fontSize="6.8"
            letterSpacing="1"
          >
            EECO
          </text>

          {/* Front Grille, Amber Indicator & Bright Headlight */}
          <rect x="331" y="92" width="7" height="14" rx="2" fill="#fff7d1" stroke="#e8a838" strokeWidth="1" />
          <rect x="322" y="99" width="7" height="5" rx="1.5" fill="#f59e0b" />
          <rect x="334" y="108" width="6" height="8" rx="2" fill="#1f1b18" />

          {/* Rear Tail Lamp */}
          <rect x="26" y="88" width="5" height="18" rx="1.5" fill="#dc2626" />
          <rect x="26" y="106" width="5" height="5" rx="1" fill="#f59e0b" />

          {/* Wheel Wells */}
          <path d="M56 124 A29 29 0 0 1 114 124 Z" fill="#0d0b0a" />
          <path d="M245 124 A29 29 0 0 1 303 124 Z" fill="#0d0b0a" />

          <defs>
            <linearGradient id="eecoBodyGrad" x1="180" y1="34" x2="180" y2="124" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f9f3e7" />
              <stop offset="65%" stopColor="#ebe1cf" />
              <stop offset="100%" stopColor="#d2c3aa" />
            </linearGradient>
          </defs>
        </svg>

        {/* Spinning Rear & Front Alloy Wheels */}
        <div ref={wheelBackRef} className="eeco-wheel" style={{ left: '23.6%', top: '79%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#181512" stroke="#3b342c" strokeWidth="6" />
            <circle cx="50" cy="50" r="28" fill="#c7bba8" />
            <circle cx="50" cy="50" r="21" fill="#8b7f70" />
            <g fill="#1c1814">
              <circle cx="50" cy="50" r="7" />
              <circle cx="50" cy="31" r="4" />
              <circle cx="68" cy="44" r="4" />
              <circle cx="61" cy="65" r="4" />
              <circle cx="39" cy="65" r="4" />
              <circle cx="32" cy="44" r="4" />
            </g>
          </svg>
        </div>

        <div ref={wheelFrontRef} className="eeco-wheel" style={{ left: '76.1%', top: '79%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#181512" stroke="#3b342c" strokeWidth="6" />
            <circle cx="50" cy="50" r="28" fill="#c7bba8" />
            <circle cx="50" cy="50" r="21" fill="#8b7f70" />
            <g fill="#1c1814">
              <circle cx="50" cy="50" r="7" />
              <circle cx="50" cy="31" r="4" />
              <circle cx="68" cy="44" r="4" />
              <circle cx="61" cy="65" r="4" />
              <circle cx="39" cy="65" r="4" />
              <circle cx="32" cy="44" r="4" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
