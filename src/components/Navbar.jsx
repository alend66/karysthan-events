import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, Sparkles, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/cateringData';

const NAV_ITEMS = [
  { label: 'CRAFT', id: 'craft', href: '#craft' },
  { label: 'REELS', id: 'reels', href: '#reels' },
  { label: 'SPICES', id: 'spices', href: '#spices' },
  { label: 'MENU', id: 'menu', href: '#menu' },
  { label: 'PACKAGES', id: 'packages', href: '#packages' },
  { label: 'FAQ', id: 'faq', href: '#faq' },
  { label: 'CONTACT', id: 'contact', href: '#contact' },
];

export default function Navbar({ shortlistCount, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = null;
    const update = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 40);
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(Math.max(y / docHeight, 0), 1));
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const directWa = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Karyasthan Events & Caterers, I would like to check availability for an upcoming celebration.'
  )}`;

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="nav-brand" aria-label="Karyasthan Catering Home">
          <div className="nav-logo-wrap">
            <img
              src="/images/karyasthan-logo.jpg"
              alt="കാര്യസ്ഥൻ Karyasthan Logo"
              className="karyasthan-logo-img"
            />
          </div>
          <div className="nav-brand-text">
            <span className="nav-brand-name">KARYASTHAN CATERING</span>
            <span className="nav-brand-sub">{BRAND.tagline}</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="nav-status" title="Irinjalakuda, Avittathur — Open for Event Bookings">
            <span className="status-dot" />
            <span>AVITTATHUR · OPEN</span>
          </div>

          {shortlistCount > 0 && (
            <button
              type="button"
              onClick={onOpenBooking}
              className="nav-shortlist-btn"
              title="View your custom event menu shortlist"
            >
              <Sparkles size={13} />
              <span>MENU ({shortlistCount})</span>
            </button>
          )}

          <button type="button" onClick={onOpenBooking} className="nav-cta">
            BOOK EVENT
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div
          className="nav-scroll-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      {mobileOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-nav-drawer" role="dialog" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeId === item.id ? 'active' : ''}`}
                style={{ fontSize: '0.84rem', padding: '0.35rem 0' }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
              <a
                href={BRAND.leadContact.phoneHref}
                className="btn-gold-pill"
                style={{ justifyContent: 'center' }}
              >
                <Phone size={14} />
                <span>CALL · {BRAND.leadContact.phoneDisplay}</span>
              </a>
              <a
                href={directWa}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-pill"
                style={{ justifyContent: 'center', borderColor: 'rgba(74, 222, 128, 0.4)', color: '#bbf7d0' }}
              >
                <MessageCircle size={14} color="#4ade80" />
                <span>WHATSAPP · {BRAND.leadContact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
