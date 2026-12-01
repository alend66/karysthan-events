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

        {/* Custom Karyasthan Black & Orange Tata Super Ace Mint Container Truck (KL 07 CR 1828) */}
        <svg
          className="eeco-svg"
          viewBox="0 0 360 162"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Karyasthan Events and Caterers Tata Super Ace Mint Container Truck KL 07 CR 1828"
        >
          {/* 4 Glowing Red/Amber Cab Roof Marker Lights atop Wind Deflector */}
          <rect x="242" y="13" width="42" height="5" rx="2" fill="#181411" />
          <rect x="245" y="11" width="7" height="4.5" rx="1.5" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.6" />
          <rect x="255" y="11" width="7" height="4.5" rx="1.5" fill="#f97316" stroke="#fed7aa" strokeWidth="0.6" />
          <rect x="265" y="11" width="7" height="4.5" rx="1.5" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.6" />
          <rect x="275" y="11" width="7" height="4.5" rx="1.5" fill="#f97316" stroke="#fed7aa" strokeWidth="0.6" />

          {/* Slanted Black & Orange Cab Wind Deflector with കാര്യസ്ഥൻ Branding */}
          <path
            d="M232 18 L286 18 L302 52 L232 52 Z"
            fill="#14110f"
            stroke="#3d342b"
            strokeWidth="1.5"
          />
          <path d="M234 18 Q265 20 291 31 L286 18 Z" fill="#f5821f" />
          <path d="M234 45 Q268 41 299 48 L302 52 L234 52 Z" fill="#f5821f" />
          <text
            x="263"
            y="37"
            textAnchor="middle"
            fill="#f7dc1b"
            fontFamily="Manjari, Noto Sans Malayalam, sans-serif"
            fontWeight="700"
            fontSize="9"
          >
            കാര്യസ്ഥൻ
          </text>

          {/* Main Closed Black Catering Container Box Body */}
          <rect
            x="20"
            y="18"
            width="214"
            height="98"
            rx="4"
            fill="url(#truckBoxGrad)"
            stroke="#453a30"
            strokeWidth="1.8"
          />
          {/* Flowing Orange Wave Artwork on Black Container Box */}
          <path
            d="M21 76 Q75 62 128 84 T233 74 L233 114 L21 114 Z"
            fill="url(#orangeWave)"
            opacity="0.95"
          />
          <path
            d="M21 90 Q90 105 155 88 T233 96 L233 114 L21 114 Z"
            fill="#0e0b09"
          />
          <path d="M174 19 Q210 24 233 44 L233 19 Z" fill="#f5821f" opacity="0.92" />

          {/* Side Box Branding: Gold കാര്യസ്ഥൻ + KARYASTHAN EVENTS & CATERERS */}
          <text
            x="126"
            y="54"
            textAnchor="middle"
            fill="#f7dc1b"
            fontFamily="Manjari, Noto Sans Malayalam, sans-serif"
            fontWeight="700"
            fontSize="20"
          >
            കാര്യസ്ഥൻ
          </text>
          <text
            x="126"
            y="69"
            textAnchor="middle"
            fill="#f5efe3"
            fontFamily="DM Mono, monospace"
            fontWeight="600"
            fontSize="7.4"
            letterSpacing="1.6"
          >
            EVENTS &amp; CATERERS
          </text>
          {/* Yellow Commercial Plate Badge on Lower Skirt */}
          <rect x="136" y="100" width="54" height="11" rx="2" fill="#f59e0b" stroke="#fde68a" strokeWidth="0.6" />
          <text
            x="163"
            y="108"
            textAnchor="middle"
            fill="#120e0a"
            fontFamily="DM Mono, monospace"
            fontWeight="700"
            fontSize="6.5"
            letterSpacing="0.5"
          >
            KL07CR1828
          </text>

          {/* Rear Taillight & Bumper */}
          <rect x="17" y="92" width="5" height="16" rx="1.5" fill="#dc2626" />
          <rect x="17" y="109" width="22" height="7" rx="2" fill="#231e1a" />

          {/* Gloss Black Tata Super Ace Mint Forward Cab */}
          <path
            d="M234 52 L298 52 C307 52 314 58 320 68 L334 90 C338 96 340 104 340 112 L340 124 L314 124 C312 106 297 97 282 97 C267 97 253 106 250 124 L234 124 Z"
            fill="url(#cabGrad)"
            stroke="#463c32"
            strokeWidth="1.6"
          />

          {/* Sloped Cab Windshield + KARYASTHAN Visor Banner */}
          <path
            d="M244 58 H292 C298 58 304 62 308 69 L318 85 H244 V58 Z"
            fill="#1a1816"
            stroke="#5c5146"
            strokeWidth="1.4"
          />
          {/* White/Red KARYASTHAN Top Windshield Banner */}
          <path d="M245 58 H293 L299 64 H245 Z" fill="#f5efe3" />
          <text
            x="271"
            y="62.8"
            textAnchor="middle"
            fill="#14110e"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="900"
            fontSize="4.9"
            letterSpacing="0.8"
          >
            KARYASTHAN
          </text>
          <path d="M254 67 L268 83" stroke="rgba(255,245,220,0.22)" strokeWidth="2.4" strokeLinecap="round" />

          {/* Side Mirror with Orange Round Emblem Dot */}
          <rect x="303" y="68" width="9" height="13" rx="2.5" fill="#120f0d" stroke="#7d6e5e" strokeWidth="1" />
          <circle cx="307.5" cy="74.5" r="2.6" fill="#f5821f" />

          {/* Cab Door Handle & Silver MINT Emblem */}
          <rect x="250" y="90" width="9" height="3" rx="1.5" fill="#5e5347" />
          <text
            x="324"
            y="95"
            textAnchor="end"
            fill="#e5ded2"
            fontFamily="DM Mono, monospace"
            fontWeight="700"
            fontSize="6.4"
            letterSpacing="0.9"
          >
            MINT
          </text>

          {/* Front Headlight & Chrome Grille Accent */}
          <rect x="331" y="99" width="8" height="12" rx="2" fill="#fff7d1" stroke="#f59e0b" strokeWidth="1" />
          <rect x="319" y="114" width="22" height="8" rx="2" fill="#1e1915" stroke="#3f362e" strokeWidth="0.8" />

          {/* Chassis Frame & Wheel Wells */}
          <rect x="39" y="114" width="195" height="8" fill="#161310" />
          <path d="M53 124 A29 29 0 0 1 111 124 Z" fill="#0b0908" />
          <path d="M253 124 A29 29 0 0 1 311 124 Z" fill="#0b0908" />

          <defs>
            <linearGradient id="truckBoxGrad" x1="126" y1="18" x2="126" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b1612" />
              <stop offset="100%" stopColor="#090807" />
            </linearGradient>
            <linearGradient id="cabGrad" x1="286" y1="52" x2="286" y2="124" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#241e19" />
              <stop offset="100%" stopColor="#0b0907" />
            </linearGradient>
            <linearGradient id="orangeWave" x1="21" y1="74" x2="233" y2="106" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
        </svg>

        {/* Spinning Tata Ace Black & Silver Alloy Wheels */}
        <div ref={wheelBackRef} className="eeco-wheel" style={{ left: '22.8%', top: '79%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#14110e" stroke="#3b342c" strokeWidth="6" />
            <circle cx="50" cy="50" r="27" fill="#d6cab8" />
            <circle cx="50" cy="50" r="20" fill="#8b7f70" />
            <g fill="#1c1814">
              <circle cx="50" cy="50" r="6.5" />
              <circle cx="50" cy="31" r="4" />
              <circle cx="68" cy="44" r="4" />
              <circle cx="61" cy="65" r="4" />
              <circle cx="39" cy="65" r="4" />
              <circle cx="32" cy="44" r="4" />
            </g>
          </svg>
        </div>

        <div ref={wheelFrontRef} className="eeco-wheel" style={{ left: '78.4%', top: '79%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#14110e" stroke="#3b342c" strokeWidth="6" />
            <circle cx="50" cy="50" r="27" fill="#d6cab8" />
            <circle cx="50" cy="50" r="20" fill="#8b7f70" />
            <g fill="#1c1814">
              <circle cx="50" cy="50" r="6.5" />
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
