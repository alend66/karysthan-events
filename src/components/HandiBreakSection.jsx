import React from 'react';

// Each letter is a tight crop on the DENSEST food area of a studio photo
// (rice + chicken pile, curry splash interior, beef pile, fish body...), so letters
// read as real food instead of black studio background.
const LETTERS = [
  { char: 'K', img: '/images/hero-biriyani-explode.jpg', pos: '50% 43%', size: '320%' },
  { char: 'A', img: '/images/hero-mappas-splash.jpg', pos: '50% 50%', size: '320%' },
  { char: 'R', img: '/images/hero-tandoori-explode.jpg', pos: '39% 63%', size: '400%' },
  { char: 'Y', img: '/images/hero-biriyani-explode.jpg', pos: '62% 35%', size: '320%' },
  { char: 'A', img: '/images/hero-beef-porotta.jpg', pos: '70% 70%', size: '400%' },
  { char: 'S', img: '/images/hero-mappas-splash.jpg', pos: '43% 57%', size: '320%' },
  { char: 'T', img: '/images/hero-biriyani-explode.jpg', pos: '43% 50%', size: '320%' },
  { char: 'H', img: '/images/hero-payasam-splash.jpg', pos: '50% 50%', size: '320%' },
  { char: 'A', img: '/images/hero-fish-roast.jpg', pos: '50% 66%', size: '400%' },
  { char: 'N', img: '/images/hero-biriyani-explode.jpg', pos: '50% 65%', size: '320%' },
];

const AMBER_UNDERLAY = 'linear-gradient(180deg, #a35a14 0%, #d9892a 55%, #8c4a10 100%)';

export default function HandiBreakSection() {
  return (
    <section className="handi-break" aria-label="Sealed in copper interlude">
      <div className="handi-masked-word" aria-label="KARYASTHAN">
        {LETTERS.map((item, idx) => (
          <span
            key={idx}
            className="handi-letter"
            style={{
              backgroundImage: `url('${item.img}'), ${AMBER_UNDERLAY}`,
              backgroundPosition: `${item.pos}, center`,
              backgroundSize: `${item.size} auto, 100% 100%`,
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
