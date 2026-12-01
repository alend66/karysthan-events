import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS, EXECUTION_STANDARDS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function ProcessSection() {
  const trackRef = useRef(null);
  const [sectionRef, visible] = useReveal(0.1);
  const [scrollState, setScrollState] = useState({ atStart: true, atEnd: false, pct: 20 });

  const updateTrackState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;
    const pct = maxScroll > 0 ? Math.max(18, Math.min(100, ((current + el.clientWidth) / el.scrollWidth) * 100)) : 100;
    setScrollState({
      atStart: current <= 4,
      atEnd: maxScroll <= 4 || current >= maxScroll - 4,
      pct,
    });
  };

  useEffect(() => {
    updateTrackState();
    window.addEventListener('resize', updateTrackState, { passive: true });
    return () => window.removeEventListener('resize', updateTrackState);
  }, []);

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="process-section">
      <div className="container">
        <div className={`process-header reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">02</span> — FIVE STEPS · ONE PROMISE
            </div>
            <h2 className="section-title">
              Every detail you will <br />
              <span className="editorial-italic">never</span> see us skip.
            </h2>
          </div>

          <div className="process-intro">
            <p>
              From stone-roasted whole Malabar spices to uniformed service captains and
              live wedding counters — zero shortcuts, zero compromises, every celebration.
            </p>
            <div className="process-nav-arrows">
              <button
                type="button"
                className="circle-arrow-btn"
                aria-label="Scroll steps left"
                disabled={scrollState.atStart}
                onClick={() => scrollTrack(-1)}
              >
                <ArrowLeft size={17} />
              </button>
              <button
                type="button"
                className="circle-arrow-btn"
                aria-label="Scroll steps right"
                disabled={scrollState.atEnd}
                onClick={() => scrollTrack(1)}
              >
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="process-track-shell">
        <div ref={trackRef} className="process-track" onScroll={updateTrackState}>
          {PROCESS_STEPS.map((step, idx) => (
            <article
              key={step.num}
              className={`process-card reveal ${visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': `${idx * 70}ms` }}
            >
              <div className="process-img-box">
                <img src={step.image} alt={step.title} loading="lazy" />
              </div>
              <div className="process-card-head">
                <span className="process-num">{step.num}</span>
                <div>
                  <h3 className="process-title">{step.title}</h3>
                  <span className="process-ml">{step.malayalam}</span>
                </div>
              </div>
              <p className="process-desc">{step.desc}</p>
            </article>
          ))}
        </div>

        <div className="process-progress-bar" aria-hidden="true">
          <div className="process-progress-fill" style={{ width: `${scrollState.pct}%` }} />
        </div>
      </div>

      {/* COMPETITOR-BENCHMARKED 4 EXECUTION STANDARDS CARDS */}
      <div className="container">
        <div className="standards-grid">
          {EXECUTION_STANDARDS.map((item) => (
            <div key={item.num} className="standard-card">
              <span className="mono-eyebrow mono-accent" style={{ fontSize: '0.64rem' }}>
                STANDARD {item.num}
              </span>
              <h3 className="standard-title">{item.title}</h3>
              <p className="standard-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
