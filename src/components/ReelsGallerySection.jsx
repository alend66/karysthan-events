import React, { useState, useRef, useEffect } from 'react';
import { Play, X, MapPin, Volume2, MessageCircle, Film, Users } from 'lucide-react';
import { BRAND, FEATURED_REELS, CLIENT_STORY_REELS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

const EVENT_VIDEOS = FEATURED_REELS.map((r, i) => ({
  ...r,
  category: 'EVENT',
  poster: i === 0 ? '/images/poster-showcase.jpg' : '/images/poster-wedding.jpg',
  caption: i === 0 ? 'grand live counters in motion ✦' : 'royal wedding feast walkthrough ✦',
  posterTime: r.id === 'showcase' ? 6.2 : 2.8,
  isPortrait: false,
  tilt: i === 0 ? '-2.1deg' : '1.8deg',
}));

const REVIEW_VIDEOS = CLIENT_STORY_REELS.map((s, i) => ({
  ...s,
  category: 'REVIEW',
  poster:
    i === 0
      ? '/images/poster-baptism.jpg'
      : i === 1
      ? '/images/poster-family.jpg'
      : '/images/poster-couple.jpg',
  caption:
    i === 0
      ? 'happy baptism moments ✦'
      : i === 1
      ? 'wedding & floral stage craft ✦'
      : 'celebrations remembered forever ✦',
  posterTime: 1.5,
  isPortrait: true,
  tilt: i === 0 ? '-1.6deg' : i === 1 ? '2.2deg' : '-1.9deg',
}));

const ALL_VIDEOS = [...EVENT_VIDEOS, ...REVIEW_VIDEOS];

function LazyPolaroidVideo({ src, poster, posterTime, shouldLoad, playing }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !shouldLoad) return;
    if (playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing, shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? `${src}#t=${posterTime}` : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={shouldLoad ? 'metadata' : 'none'}
    />
  );
}

export default function ReelsGallerySection({ onModalChange }) {
  const [filter, setFilter] = useState('ALL');
  const [activeVideo, setActiveVideo] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [sectionRef, visible] = useReveal(0.06);

  // Lazy-activate video metadata only when the user scrolls within 500px of the gallery
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    onModalChange?.(Boolean(activeVideo));
    if (!activeVideo) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeVideo, onModalChange]);

  const items =
    filter === 'EVENTS'
      ? EVENT_VIDEOS
      : filter === 'REVIEWS'
      ? REVIEW_VIDEOS
      : ALL_VIDEOS;

  const getMediaWaLink = (video) =>
    `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
      `Hello Karyasthan Events & Caterers, I watched "${video.title}" in your event films and would like to inquire for an upcoming celebration.`
    )}`;

  return (
    <section id="reels" ref={sectionRef} className="reels-section">
      <div className="container">
        <div className={`reels-header reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">03</span> — REAL CELEBRATIONS · EVENT VIDEOS
            </div>
            <h2 className="section-title">
              Celebrations on <span className="editorial-italic">film.</span>
            </h2>
          </div>

          <p className="reels-sub">
            Real weddings, baptisms, live counters, and family stories captured across
            Irinjalakuda, Thrissur, and Angamaly — tap any video to watch.
          </p>
        </div>

        {/* VIDEO FILTER TABS */}
        <div className="menu-tabs" role="tablist" aria-label="Filter celebration videos">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'ALL'}
            className={`menu-tab-btn ${filter === 'ALL' ? 'active' : ''}`}
            onClick={() => setFilter('ALL')}
          >
            <span>ALL VIDEOS</span>
            <span className="menu-tab-count">0{ALL_VIDEOS.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'EVENTS'}
            className={`menu-tab-btn ${filter === 'EVENTS' ? 'active' : ''}`}
            onClick={() => setFilter('EVENTS')}
          >
            <Film size={13} />
            <span>LIVE EVENTS</span>
            <span className="menu-tab-count">0{EVENT_VIDEOS.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'REVIEWS'}
            className={`menu-tab-btn ${filter === 'REVIEWS' ? 'active' : ''}`}
            onClick={() => setFilter('REVIEWS')}
          >
            <Users size={13} />
            <span>CLIENT REVIEWS</span>
            <span className="menu-tab-count">0{REVIEW_VIDEOS.length}</span>
          </button>
        </div>

        {/* TAPED POLAROID VIDEO REEL GRID */}
        <div className="polaroid-grid">
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className={`polaroid-card reveal ${visible ? 'is-visible' : ''}`}
              style={{ '--r': item.tilt, '--reveal-delay': `${(idx % 3) * 70}ms` }}
            >
              <span className="polaroid-tape" aria-hidden="true" />

              <div
                className={`polaroid-frame ${item.isPortrait ? 'is-portrait' : ''}`}
                onClick={() => setActiveVideo(item)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveVideo(item)}
                aria-label={`Play ${item.title}`}
              >
                <LazyPolaroidVideo
                  src={item.videoSrc}
                  poster={item.poster}
                  posterTime={item.posterTime}
                  shouldLoad={nearViewport}
                  playing={hoveredId === item.id}
                />
                <div className="video-overlay-grad" />
                <span className="video-tag-badge">{item.tag}</span>
                <div className="video-play-fab story-play-fab">
                  <Play size={22} fill="#090807" style={{ marginLeft: 3 }} />
                </div>
                {item.duration && <span className="story-duration">{item.duration}</span>}
              </div>

              <figcaption className="polaroid-caption">
                <span className="polaroid-hand">{item.caption}</span>
                <span className="polaroid-meta-line">
                  <MapPin size={11} color="#b46b1e" />
                  <span>
                    {item.title} · {item.location}
                  </span>
                </span>
                {item.quote && <p className="polaroid-quote">{item.quote}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN VIDEO THEATER MODAL */}
      {activeVideo && (
        <div
          className="theater-backdrop"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div className="theater-box" onClick={(e) => e.stopPropagation()}>
            <div className="theater-top">
              <div>
                <div className="mono-eyebrow" style={{ color: 'var(--accent-gold)' }}>
                  {activeVideo.tag}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    marginTop: '0.15rem',
                  }}
                >
                  {activeVideo.title}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span className="mono-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Volume2 size={14} color="#e8a838" /> AUDIO ON
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="circle-arrow-btn"
                  aria-label="Close video player"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="theater-video-wrap">
              <video
                key={activeVideo.videoSrc}
                src={activeVideo.videoSrc}
                controls
                autoPlay
                playsInline
              />
            </div>

            <div className="theater-footer">
              <span className="mono-eyebrow" style={{ fontSize: '0.64rem' }}>
                WANT THIS FOR YOUR UPCOMING CELEBRATION?
              </span>
              <a
                href={getMediaWaLink(activeVideo)}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-pill"
                style={{ padding: '0.62rem 1.2rem', fontSize: '0.64rem' }}
              >
                <MessageCircle size={14} />
                <span>WHATSAPP · {BRAND.leadContact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
