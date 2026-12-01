import React, { useEffect, useState } from 'react';
import { Phone, MapPin, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, SERVICE_AREAS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

function getKeralaTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'Open Daily';
  }
}

export default function ContactFooter({ onOpenBooking }) {
  const [istTime, setIstTime] = useState(getKeralaTime);
  const [sectionRef, visible] = useReveal(0.08);

  useEffect(() => {
    const t = setInterval(() => setIstTime(getKeralaTime()), 30000);
    return () => clearInterval(t);
  }, []);

  const directWhatsAppUrl = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Karyasthan Events & Caterers, I would like to inquire about catering and events for an upcoming celebration.'
  )}`;

  return (
    <footer id="contact" ref={sectionRef} className="contact-section">
      <div className="container">
        <div className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="mono-eyebrow">
            <span className="mono-accent">09</span> — VISIT &amp; BOOKING
          </div>

          <h2 className="section-title" style={{ maxWidth: 820 }}>
            Reserve your <span className="editorial-italic">celebration date.</span>
          </h2>
        </div>

        {/* 4-COLUMN EDITORIAL STATS WITH VERTICAL DIVIDERS & TABULAR NUMS */}
        <div className="stats-strip">
          <div className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}>
            <div className="stat-val tabular-nums">
              500<span className="stat-unit">+</span>
            </div>
            <div className="stat-label">WEDDINGS &amp; CELEBRATIONS</div>
          </div>

          <div
            className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '70ms' }}
          >
            <div className="stat-val tabular-nums">
              11<span className="stat-unit"> spices</span>
            </div>
            <div className="stat-label">FRESHLY ROASTED DAILY</div>
          </div>

          <div
            className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '140ms' }}
          >
            <div className="stat-val tabular-nums">
              10<span className="stat-unit">+</span>
            </div>
            <div className="stat-label">LIVE VENUE COUNTERS</div>
          </div>

          <div
            className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '210ms' }}
          >
            <div className="stat-val tabular-nums">
              50–5K<span className="stat-unit"> guests</span>
            </div>
            <div className="stat-label">BESPOKE EVENT SCALE</div>
          </div>
        </div>

        {/* LUXURY CONTACT CARD */}
        <div className={`contact-card reveal ${visible ? 'is-visible' : ''}`}>
          <div className="contact-card-grid">
            {/* Left Live Kerala Clock */}
            <div className="live-clock-card">
              <div
                className="mono-eyebrow"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4ade80' }}
              >
                <span className="status-dot" />
                <span>OPEN FOR BOOKINGS</span>
              </div>
              <div className="live-time-big tabular-nums">{istTime}</div>
              <div className="mono-eyebrow" style={{ marginTop: '0.5rem' }}>
                KERALA TIME · IST
              </div>
              <p
                style={{
                  marginTop: '1rem',
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '1.14rem',
                  color: 'var(--accent-yellow)',
                }}
              >
                “{BRAND.tagline}”
              </p>
            </div>

            {/* Middle Location & Decoupled Primary Call / WhatsApp / Secondary Call */}
            <div className="contact-info-group">
              <div>
                <div className="mono-eyebrow">LOCATION</div>
                <div
                  className="contact-value-lg"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <MapPin size={18} color="#e8a838" />
                  <span>{BRAND.locationShort}</span>
                </div>
                <div className="mono-eyebrow" style={{ marginTop: '0.35rem', fontSize: '0.64rem' }}>
                  {BRAND.branches.toUpperCase()} · THRISSUR, KERALA
                </div>
              </div>

              <div>
                <div className="mono-eyebrow">FOR MORE DETAILS CONTACT</div>
                <div className="contact-phone-list">
                  <div className="contact-phone-row">
                    <a href={BRAND.leadContact.phoneHref} className="contact-phone-link primary">
                      <Phone size={15} />
                      <span>{BRAND.leadContact.phoneDisplay}</span>
                    </a>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="wa-inline-badge"
                    >
                      <MessageCircle size={12} />
                      <span>WHATSAPP ↗</span>
                    </a>
                  </div>

                  <div className="contact-phone-row">
                    {BRAND.additionalPhones.map((p) => (
                      <a key={p.display} href={p.href} className="contact-phone-link">
                        <Phone size={14} color="#e8a838" />
                        <span>{p.display}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Services & Instagram */}
            <div className="contact-info-group">
              <div>
                <div className="mono-eyebrow">EVENTS &amp; SERVICES</div>
                <div className="contact-value-lg" style={{ fontSize: '1.14rem', lineHeight: 1.55 }}>
                  Weddings · Receptions · Baptisms · Engagements · Sadhya · Charcoal Tandoori ·
                  Live Counters &amp; Stage Decor
                </div>
              </div>

              <div>
                <div className="mono-eyebrow">INSTAGRAM</div>
                <a
                  href="https://www.instagram.com/karyasthan_events/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-value-lg"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: 'var(--accent-gold)',
                  }}
                >
                  <span>{BRAND.instagram}</span>
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* CTA PILLS */}
          <div className="contact-cta-row">
            <a href={BRAND.leadContact.phoneHref} className="btn-gold-pill">
              <Phone size={14} />
              <span>CALL {BRAND.leadContact.phoneDisplay}</span>
            </a>

            <button type="button" onClick={onOpenBooking} className="btn-outline-pill">
              <Sparkles size={14} color="#e8a838" />
              <span>CHECK DATE &amp; MENU QUOTE</span>
            </button>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-pill"
            >
              <MessageCircle size={14} color="#4ade80" />
              <span>WHATSAPP BOOKING DESK</span>
            </a>

            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-pill"
            >
              <span>AVITTATHUR DIRECTIONS</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* TYPOGRAPHIC KERALA SERVICE-AREA STRIP */}
          <div className="service-areas-strip">
            <span className="mono-eyebrow" style={{ color: 'var(--accent-gold)', fontSize: '0.62rem' }}>
              SERVING ACROSS KERALA:
            </span>
            {SERVICE_AREAS.map((area, idx) => (
              <React.Fragment key={area}>
                <span className="mono-eyebrow" style={{ fontSize: '0.64rem', color: 'var(--text-warm)' }}>
                  {area}
                </span>
                {idx < SERVICE_AREAS.length - 1 && (
                  <span className="service-area-dot" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 4-COLUMN MINIMAL FOOTER LINKS */}
        <div className="footer-meta-grid">
          <div>
            <div className="footer-col-title">FIND US</div>
            <div className="footer-col-body">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} color="#e8a838" />
                <span>{BRAND.locationShort}</span>
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                {BRAND.branches}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                Thrissur, Kerala
              </span>
            </div>
          </div>

          <div>
            <div className="footer-col-title">WHATSAPP &amp; BOOKING</div>
            <div className="footer-col-body">
              <a href={BRAND.leadContact.phoneHref} style={{ color: 'var(--accent-gold)' }}>
                {BRAND.leadContact.phoneDisplay}
              </a>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#4ade80', fontSize: '0.84rem' }}
              >
                WhatsApp Chat ↗
              </a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">ADDITIONAL CONTACT</div>
            <div className="footer-col-body">
              {BRAND.additionalPhones.map((p) => (
                <a key={p.display} href={p.href}>
                  {p.display}
                </a>
              ))}
              <span style={{ color: 'var(--text-muted)', fontSize: '0.84rem' }}>
                “{BRAND.tagline}”
              </span>
            </div>
          </div>

          <div>
            <div className="footer-col-title">EXPLORE</div>
            <div className="footer-col-body">
              <a href="#top">The Feast ↗</a>
              <a href="#reels">Celebration Reels ↗</a>
              <a href="#menu">Full Catering Menu ↗</a>
              <a href="#packages">Signature Packages ↗</a>
              <a href="#faq">Common Questions ↗</a>
            </div>
          </div>
        </div>
      </div>

      {/* MONUMENTAL FULL-BLEED KARYASTHAN WORDMARK */}
      <div className="footer-monument">
        <img
          src="/images/karyasthan-logo.jpg"
          alt="കാര്യസ്ഥൻ Karyasthan Calligraphy Logo"
          className="karyasthan-logo-img footer-monument-logo"
        />
        <div className="footer-monument-word">KARYASTHAN</div>
      </div>
    </footer>
  );
}
