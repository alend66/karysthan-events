import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HOUSE_PROMISES } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function PromiseCarousel() {
  const [idx, setIdx] = useState(0);
  const [sectionRef, visible] = useReveal(0.12);
  const current = HOUSE_PROMISES[idx];

  const prev = () => setIdx((i) => (i - 1 + HOUSE_PROMISES.length) % HOUSE_PROMISES.length);
  const next = () => setIdx((i) => (i + 1) % HOUSE_PROMISES.length);

  return (
    <section
      ref={sectionRef}
      className="promise-section"
      aria-label="Karyasthan Catering Promises"
    >
      <div className="container">
        <div className={`mono-eyebrow reveal ${visible ? 'is-visible' : ''}`}>
          <span className="mono-accent">07</span> — HOUSE PROMISES
        </div>

        <div className={`promise-quote-wrap reveal ${visible ? 'is-visible' : ''}`}>
          <blockquote key={current.num} className="promise-text">
            <span className="promise-mark" aria-hidden="true">
              “
            </span>
            {current.quote}
          </blockquote>

          <div className="promise-controls">
            <div className="mono-eyebrow" style={{ color: 'var(--accent-gold)' }}>
              {current.label}
            </div>

            <div className="promise-nav">
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={prev}
                aria-label="Previous promise"
              >
                <ArrowLeft size={16} />
              </button>

              <div className="promise-dots" role="tablist" aria-label="Select promise">
                {HOUSE_PROMISES.map((item, i) => (
                  <button
                    key={item.num}
                    type="button"
                    className={`promise-dot ${i === idx ? 'active' : ''}`}
                    onClick={() => setIdx(i)}
                    aria-label={`Promise ${i + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="circle-arrow-btn"
                onClick={next}
                aria-label="Next promise"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
