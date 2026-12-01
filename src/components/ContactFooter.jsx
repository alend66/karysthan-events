import React from 'react';
import { Phone, MapPin, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, SERVICE_AREAS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function ContactFooter({ onOpenBooking }) {
  const [sectionRef, visible] = useReveal(0.08);

  const directWhatsAppUrl = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Karyasthan Events & Caterers, I would like to inquire about catering and events for an upcoming celebration.'
  )}`;

  return (
    <footer id="contact" ref={sectionRef} className="contact-section">
      <div className="container">
        <div className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="mono-eyebrow">
            <span className="mono-accent">07</span> — CONSULTATION &amp; BOOKING · ബന്ധപ്പെടുക
          </div>

          <h2 className="section-title" style={{ maxWidth: 820 }}>
            Reserve your <span className="editorial-italic">celebration date.</span>
          </h2>
        </div>

        {/* 4-COLUMN FACTUAL CAPABILITY HIGHLIGHTS */}
        <div className="stats-strip">
          <div className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}>
            <div className="stat-val tabular-nums">
              50–5K<span className="stat-unit"> guests</span>
            </div>
            <div className="stat-label">INTIMATE TO GRAND EVENTS</div>
          </div>

          <div
            className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '70ms' }}
          >
            <div className="stat-val tabular-nums">
              4<span className="stat-unit"> pillars</span>
            </div>
            <div className="stat-label">WEDDINGS · PRIVATE · DECOR · CORP</div>
          </div>

          <div
            className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '140ms' }}
          >
            <div className="stat-val tabular-nums">
              Veg &amp; <span className="stat-unit">Non-Veg</span>
            </div>
            <div className="stat-label">SEPARATE PREP &amp; COUNTERS</div>
          </div>

          <div
            className={`stat-cell reveal ${visible ? 'is-visible' : ''}`}
            style={{ '--reveal-delay': '210ms' }}
          >
            <div className="stat-val tabular-nums">
              100<span className="stat-unit">% bespoke</span>
            </div>
            <div className="stat-label">AVITTATHUR KITCHEN TASTINGS</div>
          </div>
        </div>

        {/* LUXURY CONTACT CARD */}
        <div className={`contact-card reveal ${visible ? 'is-visible' : ''}`}>
          <div className="contact-card-grid">
            {/* Left Booking Status Card */}
            <div className="live-clock-card">
              <div
                className="mono-eyebrow"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4ade80' }}
              >
                <span className="status-dot" />
                <span>BOOKING ENQUIRIES WELCOME</span>
              </div>
              <div className="live-time-big" style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2rem)' }}>
                Weddings, Sadhya &amp; Events
              </div>
              <div className="mono-eyebrow" style={{ marginTop: '0.6rem' }}>
                AVITTATHUR · IRINJALAKUDA · THRISSUR
              </div>
              <p
                style={{
                  marginTop: '1rem',
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  fontSize: '1.16rem',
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
                <div className="mono-eyebrow" style={{ marginTop: '0.35rem', fontSize: '0.68rem' }}>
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

            {/* Right Services & WhatsApp Desk */}
            <div className="contact-info-group">
              <div>
                <div className="mono-eyebrow">EVENTS &amp; SERVICES</div>
                <div className="contact-value-lg" style={{ fontSize: '1.14rem', lineHeight: 1.55 }}>
                  Weddings · Receptions · Baptisms · Engagements · Sadhya · Charcoal Tandoori ·
                  Live Counters &amp; Stage Decor
                </div>
              </div>

              <div>
                <div className="mono-eyebrow">WHATSAPP DESK</div>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-value-lg"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: '#4ade80',
                  }}
                >
                  <MessageCircle size={17} />
                  <span>{BRAND.leadContact.phoneDisplay}</span>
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
            <span className="mono-eyebrow" style={{ color: 'var(--accent-gold)', fontSize: '0.68rem' }}>
              SERVING ACROSS KERALA:
            </span>
            {SERVICE_AREAS.map((area, idx) => (
              <React.Fragment key={area}>
                <span className="mono-eyebrow" style={{ fontSize: '0.7rem', color: 'var(--text-warm)' }}>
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
              <span style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                {BRAND.branches}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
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
                style={{ color: '#4ade80', fontSize: '0.86rem' }}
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
              <span style={{ color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                “{BRAND.tagline}”
              </span>
            </div>
          </div>

          <div>
            <div className="footer-col-title">EXPLORE</div>
            <div className="footer-col-body">
              <a href="#services">Services &amp; Stage Decor ↗</a>
              <a href="#menu">Full Catering Menu ↗</a>
              <a href="#packages">Event Packages ↗</a>
              <a href="#videos">Event Videos &amp; Reviews ↗</a>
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
