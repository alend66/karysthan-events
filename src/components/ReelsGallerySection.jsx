import React, { useState, useRef, useEffect } from 'react';
import { Play, X, MapPin, Volume2, MessageCircle, Film, Camera } from 'lucide-react';
import { BRAND, FEATURED_REELS, CLIENT_STORY_REELS } from '../data/cateringData';
import { useReveal } from '../hooks/useReveal';

const FEAST_PHOTOS = [
  {
    id: 'photo-biriyani',
    type: 'photo',
    tag: 'SIGNATURE FEAST PHOTO',
    title: 'Malabar Chicken Dum Biriyani',
    caption: 'sealed in copper, served hot ✦',
    location: 'Avittathur · Irinjalakuda',
    imageSrc: '/images/hero-biriyani-explode.jpg',
    tilt: '-2.2deg',
  },
  {
    id: 'photo-mappas',
    type: 'photo',
    tag: 'KERALA CLASSIC PHOTO',
    title: 'Avittathur Duck Mappas',
    caption: 'onnampaal coconut richness ✦',
    location: 'Thrissur Weddings',
    imageSrc: '/images/hero-mappas-splash.jpg',
    tilt: '1.9deg',
  },
  {
    id: 'photo-tandoori',
    type: 'photo',
    tag: 'LIVE TANDOOR PHOTO',
    title: 'Charcoal Tandoori Chicken',
    caption: 'flame-kissed at your venue ✦',
    location: 'Live Fire Counter',
    imageSrc: '/images/hero-tandoori-explode.jpg',
    tilt: '-1.5deg',
  },
  {
    id: 'photo-beef',
    type: 'photo',
    tag: 'THRISSUR FAVORITE PHOTO',
    title: 'Nadan Beef Fry & Porotta',
    caption: 'crisp thengakothu & flaky layers ✦',
    location: 'Wedding Buffet Star',
    imageSrc: '/images/hero-beef-porotta.jpg',
    tilt: '2.1deg',
  },
  {
    id: 'photo-fish',
    type: 'photo',
    tag: 'BUFFET CENTERPIECE PHOTO',
    title: 'Malabar Stuffed Roast Fish',
    caption: 'grand banquet showstopper ✦',
    location: 'Grand Receptions',
    imageSrc: '/images/hero-fish-roast.jpg',
    tilt: '-1.8deg',
  },
  {
    id: 'photo-payasam',
    type: 'photo',
    tag: 'ROYAL FINALE PHOTO',
    title: 'Rose-Gold Palada Payasam',
    caption: 'sweet memories in every bowl ✦',
    location: 'Sadhya & Receptions',
    imageSrc: '/images/hero-payasam-splash.jpg',
    tilt: '1.6deg',
  },
];

const VIDEO_POSTERS = [
  '/images/hero-biriyani-sealed.jpg',
  '/images/hero-mappas-still.jpg',
  '/images/hero-payasam-splash.jpg',
  '/images/hero-tandoori-still.jpg',
  '/images/hero-beef-porotta.jpg',
];

const VIDEO_POLAROIDS = [
  ...FEATURED_REELS.map((r, i) => ({
    ...r,
    type: 'video',
    poster: VIDEO_POSTERS[i],
    caption: i === 0 ? 'grand live counters in motion ✦' : 'royal wedding feast walkthrough ✦',
    posterTime: r.id === 'showcase' ? 6.2 : 2.8,
    tilt: i === 0 ? '-2.1deg' : '1.8deg',
  })),
  ...CLIENT_STORY_REELS.map((s, i) => ({
    ...s,
    type: 'video',
    poster: VIDEO_POSTERS[i + 2],
    caption:
      i === 0
        ? 'happy baptism moments ✦'
        : i === 1
        ? 'wedding & floral stage craft ✦'
        : 'celebrations remembered forever ✦',
    posterTime: 0.8,
    tilt: i === 0 ? '-1.6deg' : i === 1 ? '2.2deg' : '-1.9deg',
  })),
];

const ALL_MEDIA = [
  VIDEO_POLAROIDS[0],
  FEAST_PHOTOS[0],
  VIDEO_POLAROIDS[1],
  FEAST_PHOTOS[1],
  VIDEO_POLAROIDS[2],
  FEAST_PHOTOS[2],
  VIDEO_POLAROIDS[3],
  FEAST_PHOTOS[3],
  VIDEO_POLAROIDS[4],
  FEAST_PHOTOS[4],
  FEAST_PHOTOS[5],
];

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
  const [activeMedia, setActiveMedia] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [sectionRef, visible] = useReveal(0.06);

  // Lazy-activate video metadata ONLY when the user scrolls within 500px of the gallery (prevents mobile scroll lag!)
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
    onModalChange?.(Boolean(activeMedia));
    if (!activeMedia) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveMedia(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeMedia, onModalChange]);

  const items =
    filter === 'VIDEOS'
      ? VIDEO_POLAROIDS
      : filter === 'PHOTOS'
      ? FEAST_PHOTOS
      : ALL_MEDIA;

  const getMediaWaLink = (media) =>
    `https://wa.me/${BRAND.leadContact.whatsappNumber}?text=${encodeURIComponent(
      `Hello Karyasthan Events & Caterers, I loved "${media.title}" in your gallery and would like to inquire for an upcoming celebration.`
    )}`;

  return (
    <section id="reels" ref={sectionRef} className="reels-section">
      <div className="container">
        <div className={`reels-header reveal ${visible ? 'is-visible' : ''}`}>
          <div>
            <div className="mono-eyebrow">
              <span className="mono-accent">03</span> — REAL CELEBRATIONS · VIDEOS &amp; PHOTOS
            </div>
            <h2 className="section-title">
              Postcards from <span className="editorial-italic">the feast.</span>
            </h2>
          </div>

          <p className="reels-sub">
            Real weddings, baptisms, live counters, family reviews, and signature dishes
            captured across Irinjalakuda, Thrissur, and Angamaly — tap any card to open.
          </p>
        </div>

        {/* INTERACTIVE MEDIA FILTER TABS */}
        <div className="menu-tabs" role="tablist" aria-label="Filter videos and photos">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'ALL'}
            className={`menu-tab-btn ${filter === 'ALL' ? 'active' : ''}`}
            onClick={() => setFilter('ALL')}
          >
            <span>ALL MOMENTS</span>
            <span className="menu-tab-count">{ALL_MEDIA.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'VIDEOS'}
            className={`menu-tab-btn ${filter === 'VIDEOS' ? 'active' : ''}`}
            onClick={() => setFilter('VIDEOS')}
          >
            <Film size={13} />
            <span>VIDEOS</span>
            <span className="menu-tab-count">0{VIDEO_POLAROIDS.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'PHOTOS'}
            className={`menu-tab-btn ${filter === 'PHOTOS' ? 'active' : ''}`}
            onClick={() => setFilter('PHOTOS')}
          >
            <Camera size={13} />
            <span>FEAST PHOTOS</span>
            <span className="menu-tab-count">0{FEAST_PHOTOS.length}</span>
          </button>
        </div>

        {/* HARIKZ-STYLE TAPED POLAROID SCRAPBOOK GRID */}
        <div className="polaroid-grid">
          {items.map((item, idx) => (
            <figure
              key={item.id}
              className={`polaroid-card reveal ${visible ? 'is-visible' : ''}`}
              style={{ '--r': item.tilt, '--reveal-delay': `${(idx % 3) * 70}ms` }}
            >
              <span className="polaroid-tape" aria-hidden="true" />

              <div
                className="polaroid-frame"
                onClick={() => setActiveMedia(item)}
                onMouseEnter={() => item.type === 'video' && setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveMedia(item)}
                aria-label={`Open ${item.title}`}
              >
                {item.type === 'video' ? (
                  <>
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
                  </>
                ) : (
                  <>
                    <img src={item.imageSrc} alt={item.title} loading="lazy" />
                    <span className="video-tag-badge">{item.tag}</span>
                  </>
                )}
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

      {/* FULL-SCREEN VIDEO & PHOTO THEATER MODAL */}
      {activeMedia && (
        <div
          className="theater-backdrop"
          onClick={() => setActiveMedia(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
        >
          <div className="theater-box" onClick={(e) => e.stopPropagation()}>
            <div className="theater-top">
              <div>
                <div className="mono-eyebrow" style={{ color: 'var(--accent-gold)' }}>
                  {activeMedia.tag}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    marginTop: '0.15rem',
                  }}
                >
                  {activeMedia.title}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {activeMedia.type === 'video' && (
                  <span className="mono-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Volume2 size={14} color="#e8a838" /> AUDIO ON
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setActiveMedia(null)}
                  className="circle-arrow-btn"
                  aria-label="Close gallery preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="theater-video-wrap">
              {activeMedia.type === 'video' ? (
                <video
                  key={activeMedia.videoSrc}
                  src={activeMedia.videoSrc}
                  controls
                  autoPlay
                  playsInline
                />
              ) : (
                <img
                  src={activeMedia.imageSrc}
                  alt={activeMedia.title}
                  style={{ maxHeight: '68vh', width: 'auto', objectFit: 'contain' }}
                />
              )}
            </div>

            <div className="theater-footer">
              <span className="mono-eyebrow" style={{ fontSize: '0.64rem' }}>
                WANT THIS FOR YOUR UPCOMING CELEBRATION?
              </span>
              <a
                href={getMediaWaLink(activeMedia)}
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
