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

        {/* Custom Karyasthan Black & Orange Force Traveller Van (KL 07 CR 1828) */}
        <svg
          className="eeco-svg"
          viewBox="0 0 380 156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Karyasthan Events and Caterers Force Traveller KL 07 CR 1828"
        >
          <defs>
            <linearGradient id="travBodyGrad" x1="185" y1="22" x2="185" y2="128" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#26201a" />
              <stop offset="48%" stopColor="#14100d" />
              <stop offset="100%" stopColor="#090807" />
            </linearGradient>
            <linearGradient id="travGlassGrad" x1="170" y1="36" x2="170" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b1917" />
              <stop offset="100%" stopColor="#090807" />
            </linearGradient>
            <linearGradient id="travOrangeWave" x1="20" y1="74" x2="340" y2="118" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>

          {/* Low-Profile Commercial Roof Rack Rail + 4 Glowing Roof Marker Lights */}
          <path d="M40 22 L44 15 H238 L244 22" stroke="#96856c" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="88" y1="15" x2="88" y2="22" stroke="#756651" strokeWidth="1.4" />
          <line x1="142" y1="15" x2="142" y2="22" stroke="#756651" strokeWidth="1.4" />
          <line x1="196" y1="15" x2="196" y2="22" stroke="#756651" strokeWidth="1.4" />
          <rect x="242" y="17" width="40" height="4.5" rx="1.8" fill="#181411" />
          <rect x="245" y="14.5" width="6.5" height="4" rx="1.2" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.5" />
          <rect x="254" y="14.5" width="6.5" height="4" rx="1.2" fill="#f97316" stroke="#fed7aa" strokeWidth="0.5" />
          <rect x="263" y="14.5" width="6.5" height="4" rx="1.2" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.5" />
          <rect x="272" y="14.5" width="6.5" height="4" rx="1.2" fill="#f97316" stroke="#fed7aa" strokeWidth="0.5" />

          {/* Monocoque Force Traveller High-Roof Body Silhouette */}
          <path
            d="M21 120 L23 36 C24 25 31 22 44 22 H242 C264 22 280 28 292 42 L318 72 C332 76 344 82 348 92 L352 114 C353 121 348 126 338 126 H321 C319 108 308 97 294 97 C280 97 269 108 267 126 H115 C113 108 102 97 88 97 C74 97 63 108 61 126 H27 C22 126 21 124 21 120 Z"
            fill="url(#travBodyGrad)"
            stroke="#4c4034"
            strokeWidth="1.7"
          />

          {/* Aerodynamic Saffron-Orange Traveller Flank Swoosh & Livery */}
          <path
            d="M22 72 Q98 62 178 88 T272 78 L272 118 H21 Z"
            fill="url(#travOrangeWave)"
            opacity="0.94"
          />
          <path
            d="M21 89 Q110 108 192 86 T272 95 L272 121 H21 Z"
            fill="#0d0b09"
          />
          {/* Rear-top corner accent swoosh */}
          <path d="M22 36 C23 26 30 23 42 23 H80 Q52 25 22 46 Z" fill="#f5821f" opacity="0.88" />

          {/* Iconic Force Traveller Continuous Smoked Glass Window Band (3 Rear Bays) */}
          <rect
            x="33"
            y="36"
            width="202"
            height="28"
            rx="4"
            fill="url(#travGlassGrad)"
            stroke="#594d40"
            strokeWidth="1.2"
          />
          {/* Window Bay Pillars */}
          <rect x="98" y="36" width="4" height="28" fill="#231d17" />
          <rect x="166" y="36" width="4" height="28" fill="#231d17" />
          {/* Sliding Door Seam Line */}
          <line x1="168" y1="35" x2="168" y2="122" stroke="#372e26" strokeWidth="1.1" />
          <line x1="238" y1="35" x2="238" y2="123" stroke="#372e26" strokeWidth="1.2" />

          {/* Force Traveller Stepped Front Door Glass + Raked Panoramic Windshield */}
          <path
            d="M244 37 H278 C286 37 293 41 299 49 L314 68 H244 V37 Z"
            fill="url(#travGlassGrad)"
            stroke="#615446"
            strokeWidth="1.2"
          />
          {/* Signature Dipped Forward Sightline Window Edge */}
          <path d="M244 68 L280 68 L294 74 L314 74 L314 68" fill="#13100e" stroke="#4f4338" strokeWidth="1" />
          <line x1="286" y1="39" x2="286" y2="68" stroke="#2c241d" strokeWidth="2" />

          {/* KARYASTHAN Sunstrip Visor Banner atop Windshield */}
          <path d="M245 37 H280 L287 43 H245 Z" fill="#f5efe3" />
          <text
            x="265"
            y="41.8"
            textAnchor="middle"
            fill="#14110e"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="900"
            fontSize="4.6"
            letterSpacing="0.7"
          >
            KARYASTHAN
          </text>
          {/* Windshield glass reflection highlight */}
          <path d="M294 49 L304 64" stroke="rgba(255,245,220,0.22)" strokeWidth="2.2" strokeLinecap="round" />

          {/* Force Traveller Vertical ORVM Mirror with Orange Brand Dot */}
          <path d="M300 50 L309 48 M302 63 L309 61" stroke="#7d6e5e" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="307" y="47" width="8.5" height="15" rx="2.5" fill="#120f0d" stroke="#8b7a68" strokeWidth="1" />
          <circle cx="311.2" cy="54.5" r="2.4" fill="#f5821f" />

          {/* Karyasthan Gold Malayalam & White Events Title Centered Clear of Wheel Arches */}
          <text
            x="184"
            y="90"
            textAnchor="middle"
            fill="#f7dc1b"
            fontFamily="Manjari, Noto Sans Malayalam, sans-serif"
            fontWeight="700"
            fontSize="17"
          >
            കാര്യസ്ഥൻ
          </text>
          <text
            x="184"
            y="102"
            textAnchor="middle"
            fill="#f5efe3"
            fontFamily="DM Mono, monospace"
            fontWeight="600"
            fontSize="6.2"
            letterSpacing="1.15"
          >
            EVENTS &amp; CATERERS
          </text>

          {/* Yellow Commercial Plate Badge Centered Between Wheels */}
          <rect x="158" y="109" width="52" height="10" rx="1.8" fill="#f59e0b" stroke="#fde68a" strokeWidth="0.6" />
          <text
            x="184"
            y="116.5"
            textAnchor="middle"
            fill="#120e0a"
            fontFamily="DM Mono, monospace"
            fontWeight="700"
            fontSize="6.1"
            letterSpacing="0.5"
          >
            KL07CR1828
          </text>

          {/* Door Handles & Traveller Badge */}
          <rect x="176" y="76" width="8" height="2.8" rx="1.4" fill="#6b5e50" />
          <rect x="246" y="79" width="8" height="2.8" rx="1.4" fill="#6b5e50" />
          <text
            x="333"
            y="84"
            textAnchor="end"
            fill="#d9cebd"
            fontFamily="DM Mono, monospace"
            fontWeight="700"
            fontSize="5.2"
            letterSpacing="0.8"
          >
            TRAVELLER
          </text>

          {/* Sculpted Force Traveller Front Nose Grille, Swept Headlamp & Aero Chin Bumper */}
          <path
            d="M337 91 L347 93 L349 104 L336 105 Z"
            fill="#fff8d6"
            stroke="#f59e0b"
            strokeWidth="1"
          />
          <rect x="331" y="109" width="22" height="12" rx="2.5" fill="#1e1915" stroke="#473c32" strokeWidth="0.9" />
          <line x1="334" y1="113" x2="349" y2="113" stroke="#5b4e42" strokeWidth="1" />
          <line x1="334" y1="117" x2="349" y2="117" stroke="#5b4e42" strokeWidth="1" />
          {/* Rear Traveller LED Taillight + Mudflaps */}
          <rect x="19" y="84" width="4.5" height="20" rx="1.5" fill="#dc2626" />
          <rect x="17" y="114" width="14" height="7" rx="2" fill="#231e1a" />
          <path d="M55 126 L58 134 L63 134 L61 126 Z" fill="#181410" />
          <path d="M261 126 L264 134 L269 134 L267 126 Z" fill="#181410" />

          {/* Deep Wheel Well Arches & Body Skirt Trim */}
          <path d="M61 126 A27 27 0 0 1 115 126 Z" fill="#0b0908" />
          <path d="M267 126 A27 27 0 0 1 321 126 Z" fill="#0b0908" />
          <line x1="116" y1="121" x2="266" y2="121" stroke="#3d342b" strokeWidth="1.2" />
        </svg>

        {/* Balanced Force Traveller Commercial Alloy Wheels */}
        <div ref={wheelBackRef} className="eeco-wheel" style={{ left: '23.2%', top: '80%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#14110e" stroke="#3b342c" strokeWidth="6" />
            <circle cx="50" cy="50" r="28" fill="#d8ccba" />
            <circle cx="50" cy="50" r="21" fill="#8b7f70" />
            <g fill="#1c1814">
              <circle cx="50" cy="50" r="6.5" />
              <circle cx="50" cy="30" r="4.2" />
              <circle cx="69" cy="44" r="4.2" />
              <circle cx="62" cy="66" r="4.2" />
              <circle cx="38" cy="66" r="4.2" />
              <circle cx="31" cy="44" r="4.2" />
            </g>
          </svg>
        </div>

        <div ref={wheelFrontRef} className="eeco-wheel" style={{ left: '77.4%', top: '80%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#14110e" stroke="#3b342c" strokeWidth="6" />
            <circle cx="50" cy="50" r="28" fill="#d8ccba" />
            <circle cx="50" cy="50" r="21" fill="#8b7f70" />
            <g fill="#1c1814">
              <circle cx="50" cy="50" r="6.5" />
              <circle cx="50" cy="30" r="4.2" />
              <circle cx="69" cy="44" r="4.2" />
              <circle cx="62" cy="66" r="4.2" />
              <circle cx="38" cy="66" r="4.2" />
              <circle cx="31" cy="44" r="4.2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
