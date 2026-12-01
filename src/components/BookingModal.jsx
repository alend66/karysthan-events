import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Phone, Trash2, Sparkles, Check } from 'lucide-react';
import { BRAND, BOOKING_ADDONS } from '../data/cateringData';

export default function BookingModal({
  isOpen,
  onClose,
  shortlist,
  onRemoveDish,
  onClearShortlist,
  preset,
}) {
  const [form, setForm] = useState({
    name: '',
    eventType: 'Wedding Reception',
    date: '',
    guests: '300 - 500',
    venue: 'Irinjalakuda / Thrissur',
    notes: '',
  });
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState('');

  // Apply package preset when opened from PackagesSection
  useEffect(() => {
    if (!preset) return;
    setSelectedPackage(preset.packageName || '');
    setForm((prev) => ({
      ...prev,
      eventType: preset.eventType || prev.eventType,
      guests: preset.guests || prev.guests,
    }));
    if (Array.isArray(preset.addons)) {
      setSelectedAddons(preset.addons);
    }
  }, [preset]);

  // Body scroll-lock + Escape key dismiss
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const lines = [
      `Hello Karyasthan Events & Caterers,`,
      `I would like to book / request a quote for an upcoming event:`,
      ``,
      `• Name: ${form.name || 'Guest'}`,
      `• Event Type: ${form.eventType}`,
    ];

    if (selectedPackage) {
      lines.push(`• Selected Package: ${selectedPackage}`);
    }

    lines.push(
      `• Event Date: ${form.date || 'Flexible'}`,
      `• Estimated Guests: ${form.guests}`,
      `• Venue / Location: ${form.venue}`
    );

    if (selectedAddons.length > 0) {
      lines.push(``, `• Requested Add-Ons: ${selectedAddons.join(', ')}`);
    }

    if (shortlist.length > 0) {
      lines.push(``, `• Shortlisted Dishes (${shortlist.length}):`);
      shortlist.forEach((dish, i) => lines.push(`  ${i + 1}. ${dish}`));
    }

    if (form.notes.trim()) {
      lines.push(``, `• Notes: ${form.notes.trim()}`);
    }

    const url = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="theater-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book Karyasthan Catering"
    >
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1rem',
            paddingBottom: '1.1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <div className="mono-eyebrow" style={{ color: 'var(--accent-gold)' }}>
              KARYASTHAN EVENTS &amp; CATERERS · IRINJALAKUDA
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                fontWeight: 500,
                marginTop: '0.25rem',
                lineHeight: 1.12,
              }}
            >
              Plan your <span className="editorial-italic">feast.</span>
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              “{BRAND.tagline}” — Share your date &amp; guest count for a tailored WhatsApp quote.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="circle-arrow-btn"
            aria-label="Close booking dialog"
          >
            <X size={18} />
          </button>
        </div>

        {/* SELECTED PACKAGE BANNER */}
        {selectedPackage && (
          <div
            style={{
              marginTop: '1rem',
              padding: '0.6rem 0.9rem',
              borderRadius: 10,
              background: 'rgba(244, 196, 48, 0.1)',
              border: '1px solid rgba(244, 196, 48, 0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <span className="mono-eyebrow" style={{ color: 'var(--accent-yellow)', fontSize: '0.62rem' }}>
              PACKAGE: {selectedPackage.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => setSelectedPackage('')}
              className="mono-eyebrow"
              style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}
            >
              CLEAR
            </button>
          </div>
        )}

        {/* SHORTLISTED DISHES PREVIEW */}
        {shortlist.length > 0 && (
          <div
            style={{
              marginTop: '1rem',
              padding: '0.9rem 1rem',
              borderRadius: 12,
              background: 'rgba(232, 168, 56, 0.06)',
              border: '1px solid rgba(232, 168, 56, 0.24)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.6rem',
              }}
            >
              <div
                className="mono-eyebrow"
                style={{
                  color: 'var(--accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <Sparkles size={13} />
                <span>YOUR SHORTLISTED MENU ({shortlist.length})</span>
              </div>
              <button
                type="button"
                onClick={onClearShortlist}
                className="mono-eyebrow"
                style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}
              >
                CLEAR ALL
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {shortlist.map((dish) => (
                <span
                  key={dish}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '0.32rem 0.65rem',
                    borderRadius: 999,
                    background: 'rgba(10, 8, 6, 0.75)',
                    border: '1px solid rgba(244, 196, 48, 0.28)',
                    fontSize: '0.78rem',
                    color: 'var(--text-cream)',
                  }}
                >
                  <span>{dish}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveDish(dish)}
                    aria-label={`Remove ${dish}`}
                    style={{ color: 'var(--text-muted)', display: 'inline-flex' }}
                  >
                    <Trash2 size={12} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 1-TAP SERVICE ADD-ON TOGGLE CHIPS */}
        <div style={{ marginTop: '1.15rem' }}>
          <div className="mono-eyebrow" style={{ fontSize: '0.62rem' }}>
            OPTIONAL LIVE COUNTERS &amp; EVENT ADD-ONS
          </div>
          <div className="addon-chips-grid">
            {BOOKING_ADDONS.map((addon) => {
              const active = selectedAddons.includes(addon);
              return (
                <button
                  key={addon}
                  type="button"
                  onClick={() => toggleAddon(addon)}
                  className={`addon-chip-btn ${active ? 'selected' : ''}`}
                >
                  {active && <Check size={12} />}
                  <span>{addon}</span>
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmitWhatsApp}>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="bk-name">YOUR NAME</label>
              <input
                id="bk-name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="bk-type">CELEBRATION TYPE</label>
              <select
                id="bk-type"
                value={form.eventType}
                onChange={(e) => setForm({ ...form, eventType: e.target.value })}
              >
                <option>Wedding Reception</option>
                <option>Traditional Sadhya</option>
                <option>Baptism Celebration</option>
                <option>Engagement Ceremony</option>
                <option>Housewarming Feast</option>
                <option>Corporate Banquet</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="bk-date">EVENT DATE</label>
              <input
                id="bk-date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label htmlFor="bk-guests">ESTIMATED GUESTS</label>
              <select
                id="bk-guests"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
              >
                <option>50 - 150</option>
                <option>150 - 300</option>
                <option>300 - 500</option>
                <option>500 - 1,000</option>
                <option>1,000 - 2,500</option>
                <option>2,500+</option>
              </select>
            </div>

            <div className="form-field full">
              <label htmlFor="bk-venue">VENUE / LOCATION</label>
              <input
                id="bk-venue"
                type="text"
                placeholder="e.g. Avittathur / Irinjalakuda / Angamaly / Thrissur"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
              />
            </div>

            <div className="form-field full">
              <label htmlFor="bk-notes">SPECIAL REQUESTS OR TIMING NOTES</label>
              <textarea
                id="bk-notes"
                rows={2}
                placeholder="Any preferences on spice level, morning Sadhya + evening reception combo, or decor theme..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.35rem' }}>
            <button type="submit" className="btn-gold-pill" style={{ width: '100%', justifyContent: 'center' }}>
              <MessageCircle size={15} />
              <span>SEND TO WHATSAPP DESK ({BRAND.leadContact.phoneDisplay})</span>
            </button>
            <div
              className="mono-eyebrow"
              style={{ textAlign: 'center', marginTop: '0.65rem', fontSize: '0.64rem' }}
            >
              WE REPLY ON WHATSAPP AS SOON AS WE CAN
            </div>
          </div>
        </form>

        {/* DIRECT PHONE LINES */}
        <div
          style={{
            marginTop: '1.25rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div className="mono-eyebrow">OR CALL DIRECTLY · IRINJALAKUDA, AVITTATHUR</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', fontSize: '0.92rem' }}>
            <a
              href={BRAND.leadContact.phoneHref}
              style={{ color: 'var(--accent-yellow)', display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <Phone size={13} /> {BRAND.leadContact.phoneDisplay} (WhatsApp)
            </a>
            {BRAND.additionalPhones.map((p) => (
              <a
                key={p.display}
                href={p.href}
                style={{ color: 'var(--text-warm)', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Phone size={13} color="#e8a838" /> {p.display}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
