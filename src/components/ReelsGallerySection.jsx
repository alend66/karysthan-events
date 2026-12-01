import React, { useState, useRef, useEffect } from 'react';
import { Play, X, MapPin, Volume2, Sparkles, MessageCircle } from 'lucide-react';
import { BRAND, FEATURED_REELS, CLIENT_STORY_REELS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

function ReelCardVideo({ src, posterTime = 1.2, playing }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing]);

  return (
    <video
      ref={videoRef}
      src={`${src}#t=${posterTime}`}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}

export default function ReelsGallerySection({ onModalChange }) {
  const [activeReel, setActiveReel] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [sectionRef, visible] = useReveal(0.08);

  useEffect(() => {
    onModalChange?.(Boolean(activeReel));
    if (!activeReel) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeReel, onModalChange]);

  const getReelWaLink = (reel) =>
    `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
      `Hello Karyasthan Events & Caterers, I just watched "${reel.title}" on your website and would like to inquire for an upcoming celebration.`
    )}`;

  return (
    <section id="reels" ref={sectionRef} className="reels-section">
      <div className="container">
        <div className={`reels-header reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">03</span> — REAL CELEBRATIONS · ON FILM
            </div>
            <h2 className="section-title">
              Seen at the <span className="editorial-italic">feast.</span>
            </h2>
          </div>

          <p className="reels-sub">
            Real weddings, baptisms, live counters, and unscripted family reviews across
            Irinjalakuda, Thrissur, and Angamaly.
          </p>
        </div>

        {/* TOP 2 FEATURED SHOWREELS */}
        <div className="featured-reels-grid">
          {FEATURED_REELS.map((reel, idx) => (
            <article
              key={reel.id}
              className={`featured-reel-card reveal ${visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': `${idx * 100}ms` }}
            >
              <div
                className="featured-video-shell"
                onClick={() => setActiveReel(reel)}
                onMouseEnter={() => setHoveredId(reel.id)}
                onMouseLeave={() => setHoveredId(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveReel(reel)}
                aria-label={`Play ${reel.title}`}
              >
                <ReelCardVideo
                  src={reel.videoSrc}
                  posterTime={reel.id === 'showcase' ? 6.2 : 2.8}
                  playing={hoveredId === reel.id}
                />
                <div className="video-overlay-grad" />
                <span className="video-tag-badge">{reel.tag}</span>
                <div className="video-play-fab">
                  <Play size={26} fill="#090807" style={{ marginLeft: 3 }} />
                </div>
              </div>

              <div className="featured-reel-body">
                <div
                  className="mono-eyebrow"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.64rem' }}
                >
                  <MapPin size={12} color="#e8a838" />
                  <span>{reel.location}</span>
                </div>
                <h3 className="featured-reel-title">{reel.title}</h3>
                <p className="featured-reel-desc">{reel.subtitle}</p>
                <div className="highlight-chips">
                  {reel.highlights.map((chip) => (
                    <span key={chip} className="highlight-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM 3 VERTICAL CLIENT TESTIMONIAL STORIES */}
        <div className="stories-subhead">
          <div className="mono-eyebrow">
            <span className="mono-accent">HEARD AT THE TABLE</span> — REAL FAMILY REVIEWS
          </div>
          <div className="mono-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Sparkles size={13} color="#e8a838" />
            <span>TAP ANY REEL FOR AUDIO</span>
          </div>
        </div>

        <div className="stories-grid">
          {CLIENT_STORY_REELS.map((story, idx) => (
            <article
              key={story.id}
              className={`story-card reveal ${visible ? 'is-visible' : ''}`}
              style={{ '--reveal-delay': `${idx * 90}ms` }}
            >
              <div
                className="story-video-shell"
                onClick={() => setActiveReel(story)}
                onMouseEnter={() => setHoveredId(story.id)}
                onMouseLeave={() => setHoveredId(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveReel(story)}
                aria-label={`Play ${story.title}`}
              >
                <ReelCardVideo
                  src={story.videoSrc}
                  posterTime={0.8}
                  playing={hoveredId === story.id}
                />
                <div className="video-overlay-grad" />
                <span className="video-tag-badge">{story.tag}</span>
                <div className="video-play-fab story-play-fab">
                  <Play size={22} fill="#090807" style={{ marginLeft: 3 }} />
                </div>
                <span className="story-duration">{story.duration}</span>
              </div>

              <div className="story-body">
                <div className="story-meta">{story.location}</div>
                <h3 className="story-title">{story.title}</h3>
                <p className="story-quote">{story.quote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN THEATER LIGHTBOX MODAL WITH POST-WATCH WHATSAPP STRIP */}
      {activeReel && (
        <div
          className="theater-backdrop"
          onClick={() => setActiveReel(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
        >
          <div className="theater-box" onClick={(e) => e.stopPropagation()}>
            <div className="theater-top">
              <div>
                <div className="mono-eyebrow" style={{ color: 'var(--accent-gold)' }}>
                  {activeReel.tag}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    marginTop: '0.15rem',
                  }}
                >
                  {activeReel.title}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span className="mono-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Volume2 size={14} color="#e8a838" /> AUDIO ON
                </span>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="circle-arrow-btn"
                  aria-label="Close video player"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="theater-video-wrap">
              <video
                key={activeReel.videoSrc}
                src={activeReel.videoSrc}
                controls
                autoPlay
                playsInline
              />
            </div>

            <div className="theater-footer">
              <span className="mono-eyebrow" style={{ fontSize: '0.64rem' }}>
                WANT A SETUP LIKE THIS FOR YOUR CELEBRATION?
              </span>
              <a
                href={getReelWaLink(activeReel)}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-pill"
                style={{ padding: '0.62rem 1.2rem', fontSize: '0.64rem' }}
              >
                <MessageCircle size={14} />
                <span>CHECK DATE ON WHATSAPP · {BRAND.leadContact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
