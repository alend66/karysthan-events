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

        {/* Photorealistic KARYASTHAN Force Traveller with Basket Rack */}
        <img
          src="/images/karyasthan-traveller.png"
          alt="Karyasthan Events and Caterers Force Traveller"
          className="eeco-svg eeco-traveller-img"
          decoding="async"
        />

        {/* Subtle spinning 5-lug metallic hub rings aligned over photorealistic Traveller wheels */}
        <div ref={wheelBackRef} className="eeco-wheel" style={{ left: '23.8%', top: '85.8%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4" strokeDasharray="16 12" />
            <g fill="rgba(24,25,28,0.55)">
              <circle cx="50" cy="24" r="5" />
              <circle cx="75" cy="42" r="5" />
              <circle cx="65" cy="71" r="5" />
              <circle cx="35" cy="71" r="5" />
              <circle cx="25" cy="42" r="5" />
            </g>
          </svg>
        </div>

        <div ref={wheelFrontRef} className="eeco-wheel" style={{ left: '84.3%', top: '85.2%' }}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4" strokeDasharray="16 12" />
            <g fill="rgba(24,25,28,0.55)">
              <circle cx="50" cy="24" r="5" />
              <circle cx="75" cy="42" r="5" />
              <circle cx="65" cy="71" r="5" />
              <circle cx="35" cy="71" r="5" />
              <circle cx="25" cy="42" r="5" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
