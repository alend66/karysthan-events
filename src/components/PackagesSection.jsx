import React from 'react';
import { Check, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, EVENT_PACKAGES } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function PackagesSection({ onConfigurePackage }) {
  const [sectionRef, visible] = useReveal(0.08);

  return (
    <section id="packages" ref={sectionRef} className="packages-section">
      <div className="container">
        <div className={`menu-head-row reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">06</span> — SIGNATURE PACKAGES
            </div>
            <h2 className="section-title">
              Curated for every <br />
              <span className="editorial-italic">milestone.</span>
            </h2>
          </div>

          <p className="reels-sub">
            Three Kerala celebration menus — Custom Per-Plate Quote · Zero Hidden Costs ·
            Pre-Event Tasting available at our Avittathur kitchen.
          </p>
        </div>

        <div className="packages-grid">
          {EVENT_PACKAGES.map((pkg, idx) => {
            const waUrl = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
              pkg.whatsappPrefill
            )}`;

            return (
              <article
                key={pkg.id}
                className={`package-card ${pkg.featured ? 'featured' : ''} reveal ${
                  visible ? 'is-visible' : ''
                }`}
                style={{ '--reveal-delay': `${idx * 95}ms` }}
              >
                <div className="package-top-row">
                  <span className="package-num">{pkg.num}</span>
                  <span className="package-tier-pill">{pkg.tier}</span>
                </div>

                <h3 className="package-title">{pkg.title}</h3>
                <div className="package-ml">{pkg.malayalam}</div>
                <div className="package-ideal">{pkg.idealFor}</div>
                <p className="package-summary">{pkg.summary}</p>

                <ul className="package-list">
                  {pkg.highlights.map((line) => (
                    <li key={line}>
                      <Check
                        size={15}
                        color="#e8a838"
                        style={{ flexShrink: 0, marginTop: '0.2rem' }}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="package-actions">
                  <button
                    type="button"
                    onClick={() => onConfigurePackage(pkg.modalPreset)}
                    className={pkg.featured ? 'btn-gold-pill' : 'btn-outline-pill'}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <Sparkles size={14} />
                    <span>{pkg.ctaLabel}</span>
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="package-wa-link"
                  >
                    <MessageCircle size={13} color="#4ade80" />
                    <span>1-TAP WHATSAPP QUOTE ↗</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onConfigurePackage({
                        ...pkg.modalPreset,
                        addons: Array.from(
                          new Set([...(pkg.modalPreset.addons || []), 'Request Kitchen Tasting'])
                        ),
                      })
                    }
                    className="package-tasting-link"
                  >
                    Request Kitchen Tasting →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
