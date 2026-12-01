import React, { useState } from 'react';
import { Plus, MessageCircle } from 'lucide-react';
import { BRAND, CLIENT_FAQS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

export default function FaqSection() {
  const [openId, setOpenId] = useState(CLIENT_FAQS[0].id);
  const [sectionRef, visible] = useReveal(0.1);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const waUrl = `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
    'Hello Karyasthan Events & Caterers, I have a question about booking catering for an upcoming event.'
  )}`;

  const leftItems = CLIENT_FAQS.filter((_, i) => i % 2 === 0);
  const rightItems = CLIENT_FAQS.filter((_, i) => i % 2 === 1);

  const renderItem = (item, delayMs) => {
    const isOpen = openId === item.id;
    const panelId = `${item.id}-panel`;

    return (
      <div
        key={item.id}
        className={`faq-item ${isOpen ? 'open' : ''} reveal ${visible ? 'is-visible' : ''}`}
        style={{ '--reveal-delay': `${delayMs}ms` }}
      >
        <button
          type="button"
          className="faq-trigger"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => toggle(item.id)}
        >
          <span className="faq-q-left">
            <span className="faq-num">{item.num}</span>
            <span className="faq-question">{item.q}</span>
          </span>
          <Plus size={18} className="faq-plus" aria-hidden="true" />
        </button>

        <div id={panelId} className="faq-answer-wrap" role="region">
          <div className="faq-answer-inner">
            <p className="faq-answer-text">{item.a}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="faq" ref={sectionRef} className="faq-section">
      <div className="container">
        <div className={`faq-head-row reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">07</span> — FREQUENTLY ASKED
            </div>
            <h2 className="section-title">
              Questions families <br />
              <span className="editorial-italic">always ask.</span>
            </h2>
          </div>

          <div style={{ maxWidth: 420 }}>
            <p className="reels-sub" style={{ marginBottom: '1rem' }}>
              Everything you need to know about guest capacities, menu tastings, stage decor
              bundles, and Kerala service coverage.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="wa-inline-badge"
              style={{ padding: '0.45rem 0.95rem', fontSize: '0.68rem' }}
            >
              <MessageCircle size={13} />
              <span>ASK ON WHATSAPP · {BRAND.leadContact.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="faq-grid">
          <div className="faq-col">
            {leftItems.map((item, idx) => renderItem(item, idx * 60))}
          </div>
          <div className="faq-col">
            {rightItems.map((item, idx) => renderItem(item, 60 + idx * 60))}
          </div>
        </div>
      </div>
    </section>
  );
}
