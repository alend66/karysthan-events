import React, { useEffect, useRef, useState } from 'react';

const TOKENS = [
  { type: 'word', text: 'Every' },
  { type: 'word', text: 'grand' },
  { type: 'word', text: 'feast' },
  { type: 'word', text: 'begins' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'night' },
  { type: 'word', text: 'before' },
  { type: 'word', text: 'in' },
  { type: 'word', text: 'Avittathur.' },
  { type: 'thumb', src: '/images/editorial-spices-float.jpg', alt: 'Whole Kerala spices' },
  { type: 'word', text: 'Whole' },
  { type: 'word', text: 'Malabar' },
  { type: 'word', text: 'spices' },
  { type: 'word', text: 'are' },
  { type: 'word', text: 'toasted' },
  { type: 'word', text: 'until' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'kitchen' },
  { type: 'word', text: 'smells' },
  { type: 'word', text: 'like' },
  { type: 'word', text: 'a' },
  { type: 'word', text: 'Thrissur' },
  { type: 'word', text: 'wedding.' },
  { type: 'thumb', src: '/images/hero-biriyani-sealed.jpg', alt: 'Copper dum handi' },
  { type: 'word', text: 'We' },
  { type: 'word', text: 'layer' },
  { type: 'word', text: 'kaima' },
  { type: 'word', text: 'rice,' },
  { type: 'word', text: 'seal' },
  { type: 'word', text: 'the' },
  { type: 'word', text: 'copper' },
  { type: 'word', text: 'lid' },
  { type: 'word', text: 'with' },
  { type: 'word', text: 'dough,' },
  { type: 'word', text: 'and' },
  { type: 'word', text: 'craft' },
  { type: 'word', text: 'every' },
  { type: 'word', text: 'plate' },
  { type: 'word', text: 'under' },
  { type: 'word', text: 'one' },
  { type: 'word', text: 'promise:' },
  { type: 'word', text: '“Make', gold: true },
  { type: 'word', text: 'yours', gold: true },
  { type: 'word', text: 'dreams', gold: true },
  { type: 'word', text: 'happen.”', gold: true },
];

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const [litRatio, setLitRatio] = useState(0.25);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh * 0.82 - rect.top) / (rect.height + vh * 0.2);
      setLitRatio(Math.min(Math.max(progress, 0.08), 1));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const wordTokens = TOKENS.filter((t) => t.type === 'word');
  const litCount = Math.ceil(litRatio * wordTokens.length);
  let wordCounter = 0;

  return (
    <section id="craft" ref={sectionRef} className="manifesto-section">
      <div className="container">
        <div className="mono-eyebrow">
          <span className="mono-accent">01</span> — THE CRAFT · IRINJALAKUDA
        </div>

        <p className="manifesto-copy">
          {TOKENS.map((tok, idx) => {
            if (tok.type === 'thumb') {
              return (
                <span key={idx} className="manifesto-inline-thumb">
                  <img src={tok.src} alt={tok.alt} />
                </span>
              );
            }
            const isLit = wordCounter < litCount;
            wordCounter += 1;
            return (
              <span
                key={idx}
                className={`manifesto-word ${tok.gold ? 'gold' : ''} ${isLit ? 'lit' : ''}`}
              >
                {tok.text}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
