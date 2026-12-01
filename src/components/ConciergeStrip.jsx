import React from 'react';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/cateringData';

export default function ConciergeStrip({ onBookTasting }) {
  const waUrl = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Karyasthan Events & Caterers, I would like to check 2026–2027 date availability and request a per-plate catering quote.'
  )}`;

  return (
    <section className="concierge-strip" aria-label="Quick booking and kitchen tasting actions">
      <div className="container concierge-strip-inner">
        <div className="concierge-strip-copy">
          <div className="concierge-strip-eyebrow">
            <span className="status-dot" />
            <span>SEASON 2026–27 BOOKINGS OPEN · {BRAND.locationShort.toUpperCase()}</span>
          </div>
          <p className="concierge-strip-line">
            Reserve Wedding, Sadhya &amp; Baptism Dates —{' '}
            <span className="editorial-italic">“{BRAND.tagline}”</span>
          </p>
        </div>

        <div className="concierge-strip-actions">
          <div className="concierge-btn-pair">
            <a href={BRAND.leadContact.phoneHref} className="concierge-call-btn">
              <Phone size={14} />
              <span>CALL {BRAND.leadContact.phoneDisplay}</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="concierge-wa-btn"
            >
              <MessageCircle size={14} color="#4ade80" />
              <span>WHATSAPP DATE</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onBookTasting}
            className="concierge-tasting-link"
          >
            <span>Book Kitchen Tasting</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </section>
  );
}
