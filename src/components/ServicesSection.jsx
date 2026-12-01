import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { EVENT_SERVICES } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function ServicesSection({ onSelectService }) {
  const [sectionRef, visible] = useReveal(0.06);

  return (
    <section id="services" ref={sectionRef} className="services-section">
      <div className="container">
        <div className={`menu-head-row reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">01</span> — EVENT &amp; CATERING SERVICES · ഞങ്ങളുടെ സേവനങ്ങൾ
            </div>
            <h2 className="section-title">
              End-to-end catering &amp; <br />
              <span className="editorial-italic">event management.</span>
            </h2>
          </div>

          <p className="reels-sub">
            From intimate home baptisms and traditional Kerala Sadhyas to 5,000-guest wedding
            receptions, floral stage decor, and punctual corporate dining.
          </p>
        </div>

        <div className="services-grid">
          {EVENT_SERVICES.map((svc, idx) => (
            <article
              key={svc.id}
              className={`service-card reveal ${visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': `${idx * 65}ms` }}
            >
              <div className="service-card-top">
                <span className="package-num">{svc.num}</span>
                <span className="package-tier-pill">{svc.capacity}</span>
              </div>

              <h3 className="service-title">{svc.title}</h3>
              <div className="service-ml">{svc.malayalam}</div>
              <p className="service-summary">{svc.summary}</p>

              <ul className="service-list">
                {svc.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={14} color="#e8a838" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectService(svc.modalPreset)}
                className="service-cta-btn"
              >
                <span>{svc.ctaLabel}</span>
                <ArrowRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
