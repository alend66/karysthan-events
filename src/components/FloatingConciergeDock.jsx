import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND } from '../data/cateringData';

export default function FloatingConciergeDock({ shortlist, isModalOpen, onOpenBooking }) {
  const [pastHeroFold, setPastHeroFold] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHeroFold(window.scrollY >= window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-hide the floating dock once the Contact section is visible so it never covers contact links
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactInView(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  if (isModalOpen || !pastHeroFold || contactInView) return null;

  const waText =
    shortlist.length > 0
      ? `Hello Karyasthan Events & Caterers, I would like a catering quote for these shortlisted dishes (${shortlist.length}): ${shortlist.join(', ')}.`
      : `Hello Karyasthan Events & Caterers, I would like to check availability and catering packages for an upcoming event.`;

  const waHref = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    waText
  )}`;

  return (
    <aside className="concierge-dock" aria-label="Quick contact and menu quote dock">
      <a href={BRAND.leadContact.phoneHref} className="dock-btn" aria-label={`Call ${BRAND.leadContact.phoneDisplay}`}>
        <Phone size={14} color="#e8a838" />
        <span>CALL</span>
      </a>

      <span className="dock-divider" aria-hidden="true" />

      <button type="button" onClick={onOpenBooking} className="dock-btn gold">
        <Sparkles size={13} />
        <span>{shortlist.length > 0 ? `QUOTE (${shortlist.length})` : 'PLAN EVENT'}</span>
      </button>

      <span className="dock-divider" aria-hidden="true" />

      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className="dock-btn whatsapp"
        aria-label={`WhatsApp ${BRAND.leadContact.phoneDisplay}`}
      >
        <MessageCircle size={14} color="#4ade80" />
        <span>WHATSAPP</span>
      </a>
    </aside>
  );
}
