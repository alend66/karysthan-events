import React from 'react';

const LETTERS = [
  { char: 'K', img: '/images/hero-biriyani-explode.jpg', pos: '50% 48%', size: '300% auto' },
  { char: 'A', img: '/images/hero-mappas-splash.jpg', pos: '50% 62%', size: '320% auto' },
  { char: 'R', img: '/images/hero-tandoori-explode.jpg', pos: '50% 52%', size: '360% auto' },
  { char: 'Y', img: '/images/hero-biriyani-explode.jpg', pos: '46% 52%', size: '300% auto' },
  { char: 'A', img: '/images/hero-beef-porotta.jpg', pos: '44% 58%', size: '350% auto' },
  { char: 'S', img: '/images/hero-mappas-splash.jpg', pos: '50% 64%', size: '330% auto' },
  { char: 'T', img: '/images/hero-biriyani-explode.jpg', pos: '54% 50%', size: '300% auto' },
  { char: 'H', img: '/images/hero-payasam-splash.jpg', pos: '50% 56%', size: '310% auto' },
  { char: 'A', img: '/images/hero-fish-roast.jpg', pos: '48% 55%', size: '380% auto' },
  { char: 'N', img: '/images/hero-biriyani-explode.jpg', pos: '50% 54%', size: '300% auto' },
];

export default function HandiBreakSection() {
  return (
    <section className="handi-break" aria-label="Sealed in copper interlude">
      <div className="handi-masked-word" aria-label="KARYASTHAN">
        {LETTERS.map((item, idx) => (
          <span
            key={idx}
            className="handi-letter"
            style={{
              backgroundImage: `url('${item.img}'), linear-gradient(180deg, #f3c460 0%, #c97724 100%)`,
              backgroundPosition: `${item.pos}, center`,
              backgroundSize: `${item.size}, 100% 100%`,
            }}
          >
            {item.char}
          </span>
        ))}
      </div>

      <div className="handi-pot-stage">
        <div className="hero-steam-layer" />
        <img
          src="/images/hero-biriyani-sealed.jpg"
          alt="Hammered copper dum handi sealed with dough"
          className="studio-blend"
          loading="lazy"
        />
      </div>

      <p className="handi-caption">
        Opened at your celebration. <span className="editorial-italic">Never before.</span>
      </p>
    </section>
  );
}
