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

        {/* Classic White, Grey & Saffron-Orange Force Traveller with Basket Rack — KARYASTHAN */}
        <svg
          className="eeco-svg"
          viewBox="0 0 400 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Karyasthan Events and Caterers Force Traveller"
        >
          <defs>
            <linearGradient id="ftBodyWhite" x1="190" y1="36" x2="190" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fcfbf9" />
              <stop offset="56%" stopColor="#efece6" />
              <stop offset="86%" stopColor="#dedad2" />
              <stop offset="100%" stopColor="#c6c1b7" />
            </linearGradient>
            <linearGradient id="ftGlass" x1="170" y1="50" x2="170" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3c4249" />
              <stop offset="52%" stopColor="#262b30" />
              <stop offset="100%" stopColor="#1b1e22" />
            </linearGradient>
            <linearGradient id="ftBumperDark" x1="350" y1="136" x2="350" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2c2f33" />
              <stop offset="100%" stopColor="#151618" />
            </linearGradient>
          </defs>

          {/* Subtle Underbody Chassis Rail, Diff & Tyres Depth */}
          <rect x="34" y="156" width="320" height="8" fill="#18191c" />
          <ellipse cx="114" cy="166" rx="18" ry="12" fill="#141518" />
          <ellipse cx="305" cy="166" rx="16" ry="11" fill="#141518" />

          {/* Black Metal Roof Luggage Basket Rack with 4 Rain-Gutter Clamps */}
          <path d="M52 13 H240 L244 27 H49 Z" stroke="#22252a" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="51" y1="20" x2="242" y2="20" stroke="#363a40" strokeWidth="1.5" />
          <line x1="80" y1="13" x2="80" y2="27" stroke="#2b2e33" strokeWidth="1.4" />
          <line x1="114" y1="13" x2="114" y2="27" stroke="#2b2e33" strokeWidth="1.4" />
          <line x1="148" y1="13" x2="148" y2="27" stroke="#2b2e33" strokeWidth="1.4" />
          <line x1="182" y1="13" x2="182" y2="27" stroke="#2b2e33" strokeWidth="1.4" />
          <line x1="214" y1="13" x2="214" y2="27" stroke="#2b2e33" strokeWidth="1.4" />
          {/* 4 Heavy Clamp Legs Sitting Cleanly on Roof Gutter */}
          {[70, 118, 174, 232].map((cx) => (
            <g key={cx}>
              <rect x={cx - 1.8} y="27" width="3.6" height="12" fill="#23262b" />
              <circle cx={cx} cy="39" r="3.4" fill="#17191d" stroke="#52565e" strokeWidth="0.7" />
            </g>
          ))}

          {/* Silver Metallic Side Entry Footstep Behind Front Wheel */}
          <rect x="266" y="158" width="22" height="9" rx="1.2" fill="#d4d7dc" stroke="#5c6168" strokeWidth="1" />
          <rect x="268" y="160" width="18" height="3.5" fill="#70757c" />

          {/* Main Crisp Ivory-White High-Roof Force Traveller Body Shell */}
          <path
            d="M27 161 L23 155 V122 L25 46 Q25 38 33 38 H266 C289 38 300 41 307 51 L334 102 L364 105 Q372 107 374 116 L375 154 Q375 162 366 163 H351 C349 144 338 131 324 131 C309 131 298 144 296 163 H124 C122 144 111 131 96 131 C81 131 70 144 68 163 H27 Z"
            fill="url(#ftBodyWhite)"
            stroke="#b5b0a6"
            strokeWidth="1"
          />

          {/* Roof Rain Gutter Crease & Lower Body Sculpting Line */}
          <path d="M26 42 H288" stroke="#c3beb4" strokeWidth="1.2" />
          <line x1="27" y1="150" x2="69" y2="150" stroke="#c8c3b9" strokeWidth="0.9" />
          <line x1="123" y1="150" x2="297" y2="150" stroke="#c8c3b9" strokeWidth="0.9" />

          {/* Upper Charcoal-Slate Horizontal Band */}
          <rect x="33" y="100" width="222" height="8" fill="#5a5e63" />

          {/* Vivid Saffron-Orange Livery Stripe + Vertical Door-Post Accent + Clean White KARYASTHAN Center Box */}
          <rect x="33" y="111" width="69" height="19" fill="#ea5f07" />
          <rect x="200" y="111" width="55" height="19" fill="#ea5f07" />
          <rect x="249" y="51" width="6" height="79" fill="#ea5f07" />
          {/* Inset White Livery Panel Reading Bold KARYASTHAN */}
          <rect x="102" y="111" width="98" height="19" fill="#f7f5f0" />
          <text
            x="151"
            y="125"
            textAnchor="middle"
            fill="#141312"
            fontFamily="Inter, Arial Black, sans-serif"
            fontWeight="900"
            fontSize="12.2"
            letterSpacing="0.45"
          >
            KARYASTHAN
          </text>

          {/* Signature Golden-Yellow Bottom Pinstripe Running Rear to Nose */}
          <path d="M33 133 H268 L280 135 H370 V138 H279 L268 136 H33 Z" fill="#e5a919" />

          {/* Vertical Panel Seams & Cab Door Outline */}
          <line x1="164" y1="43" x2="164" y2="159" stroke="#bab5ac" strokeWidth="0.9" />
          <path
            d="M256 44 H295 L322 101 L322 132 L299 138 L294 159 H256 Z"
            stroke="#9a958c"
            strokeWidth="1.1"
            fill="none"
          />
          <rect x="259" y="104" width="11" height="3.2" rx="1.3" fill="#202226" />
          <rect x="61" y="118" width="8" height="4.5" rx="1" fill="#26282c" />

          {/* Rear Compact Passenger Window */}
          <rect x="40" y="51" width="29" height="43" rx="4" fill="#181a1d" />
          <rect x="42.5" y="53.5" width="24" height="38" rx="2.5" fill="url(#ftGlass)" />
          <path d="M47 91 C48 80 56 80 57 91 Z" fill="#464b52" opacity="0.65" />

          {/* Wide Central-Rear Twin Sliding Passenger Window */}
          <rect x="73" y="51" width="88" height="43" rx="4" fill="#181a1d" />
          <rect x="75.5" y="53.5" width="83" height="38" rx="2.5" fill="url(#ftGlass)" />
          <path d="M84 91 C85 80 94 80 95 91 Z" fill="#464b52" opacity="0.65" />
          <path d="M124 91 C125 80 134 80 135 91 Z" fill="#464b52" opacity="0.65" />
          <rect x="115" y="53" width="3.5" height="39" fill="#5b6068" />
          <circle cx="154" cy="72" r="1.4" fill="#0d0e10" />

          {/* Wide Front Passenger Sliding Window */}
          <rect x="169" y="51" width="77" height="43" rx="4" fill="#181a1d" />
          <rect x="171.5" y="53.5" width="72" height="38" rx="2.5" fill="url(#ftGlass)" />
          <path d="M206 91 C207 80 216 80 217 91 Z" fill="#464b52" opacity="0.65" />
          <rect x="206" y="53" width="3.5" height="39" fill="#5b6068" />
          <circle cx="176" cy="72" r="1.4" fill="#0d0e10" />

          {/* Front Driver Door Window with Wing Vent Triangle & Tall Side Mirror */}
          <path d="M261 50 H292 L310 94 H261 Z" fill="#181a1d" />
          <path d="M263.5 52.5 H290.5 L306.5 91.5 H263.5 Z" fill="url(#ftGlass)" />
          <line x1="291" y1="51" x2="291" y2="93" stroke="#181a1d" strokeWidth="2.8" />
          <path d="M294 56 L301 76" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />

          {/* Raked Front Windshield Glass Edge */}
          <path d="M303 50 L328 100 L333 101 L306 50 Z" fill="#32373e" stroke="#17191c" strokeWidth="0.9" />

          {/* Dual-Arm Tall Black Traveller ORVM Side Mirror */}
          <path d="M305 79 L314 78 M306 92 L314 91" stroke="#2b2e33" strokeWidth="1.6" />
          <rect x="311" y="74" width="8.5" height="22" rx="3" fill="#1c1e21" stroke="#4f545c" strokeWidth="0.8" />

          {/* Front Hood Air Scoop Vents & TRAVELLER Emblem */}
          <rect x="342" y="114" width="12" height="5" rx="1" fill="#8b9096" opacity="0.55" />
          <text
            x="337"
            y="112"
            textAnchor="middle"
            fill="#34383e"
            fontFamily="DM Mono, monospace"
            fontWeight="700"
            fontSize="4.6"
            letterSpacing="0.4"
          >
            TRAVELLER
          </text>

          {/* Front Square Clear Force Traveller Headlamp & Corner Turn Signal */}
          <path d="M360 116 L373 118 L374 132 L359 131 Z" fill="#f7f5eb" stroke="#9aa0a6" strokeWidth="1" />
          <rect x="357" y="124" width="4" height="7" rx="1" fill="#f59e0b" />

          {/* Matte Black Front & Rear Wraparound Bumpers + Rear Step + Ruby Taillight */}
          <path
            d="M324 138 H374 L375 156 Q375 163 366 164 H350 C347 146 337 139 324 138 Z"
            fill="url(#ftBumperDark)"
          />
          <line x1="333" y1="145" x2="374" y2="145" stroke="#c8cdd4" strokeWidth="1.4" />
          <rect x="23" y="113" width="5" height="27" rx="1.5" fill="#b91c1c" stroke="#450a0a" strokeWidth="0.6" />
          <rect x="20" y="140" width="16" height="22" rx="2" fill="#1a1c1e" />
          <rect x="9" y="156" width="15" height="4" rx="1" fill="#2b2e33" />

          {/* Sculpted Flared Black Wheel Wells */}
          <path d="M64 163 A32 32 0 0 1 128 163 Z" fill="#0b0908" />
          <path d="M292 163 A32 32 0 0 1 356 163 Z" fill="#0b0908" />
        </svg>

        {/* Authentic Force Traveller 5-Lug Silver/Grey Dish Wheels */}
        <div ref={wheelBackRef} className="eeco-wheel" style={{ left: '24%', top: '80.5%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#17191c" stroke="#36393f" strokeWidth="4.5" />
            <circle cx="50" cy="50" r="33" fill="#d5d8dc" stroke="#a6abb2" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="24" fill="#9ea3aa" />
            <g fill="#26282b">
              <circle cx="50" cy="50" r="7.5" />
              <circle cx="50" cy="31" r="3.8" />
              <circle cx="68" cy="44" r="3.8" />
              <circle cx="61" cy="65" r="3.8" />
              <circle cx="39" cy="65" r="3.8" />
              <circle cx="32" cy="44" r="3.8" />
            </g>
          </svg>
        </div>

        <div ref={wheelFrontRef} className="eeco-wheel" style={{ left: '81%', top: '80.5%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="47" fill="#17191c" stroke="#36393f" strokeWidth="4.5" />
            <circle cx="50" cy="50" r="33" fill="#d5d8dc" stroke="#a6abb2" strokeWidth="1.5" />
            <circle cx="50" cy="50" r="24" fill="#9ea3aa" />
            <g fill="#26282b">
              <circle cx="50" cy="50" r="7.5" />
              <circle cx="50" cy="31" r="3.8" />
              <circle cx="68" cy="44" r="3.8" />
              <circle cx="61" cy="65" r="3.8" />
              <circle cx="39" cy="65" r="3.8" />
              <circle cx="32" cy="44" r="3.8" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
