import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight, Heart, Sparkles, Camera } from 'lucide-react';
import { GALLERY_PHOTOS } from '../config/scrapbookData';
import { ButterflySVG, PressedFlowerSVG, WashiTape } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

function StickerIcon({ type }) {
  if (type === 'butterfly') return <ButterflySVG variant="gold" size={26} />;
  if (type === 'flower') return <PressedFlowerSVG variant="daisy" size={28} />;
  if (type === 'sparkle') return <Sparkles size={18} className="sticker-svg-icon" />;
  return <Heart size={18} className="sticker-svg-icon sticker-svg-icon--heart" />;
}

export default function Gallery({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [missingMap, setMissingMap] = useState({});
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.polaroid-card');
      cards.forEach((card, idx) => {
        const photo = GALLERY_PHOTOS[idx];
        const from = photo?.enterFrom || { x: 0, y: 60, rotate: 0 };
        const settleRotate = photo?.rotation ?? 0;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: from.x,
            y: from.y,
            rotation: from.rotate,
            scale: 0.9,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotation: settleRotate,
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Smooth subtle image zoom-expand as card travels through viewport
        const imgWrap = card.querySelector('.polaroid-photo-inner');
        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { scale: 1.09 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const markMissing = (id) => {
    setMissingMap((prev) => ({ ...prev, [id]: true }));
  };

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="gallery" ref={sectionRef} className="gallery-section">
      <div className="section-container">
        <div className="section-header-center">
          <span className="section-eyebrow">Polaroid Keepsakes</span>
          <h2 className="section-title">Our Memories</h2>
          <p className="section-subtitle">
            Little snapshots pinned into our pages — click any Polaroid to look closer.
          </p>
        </div>

        <div className="polaroid-grid">
          {GALLERY_PHOTOS.map((photo, index) => {
            const isMissing = Boolean(missingMap[photo.id]);
            const isPortrait = photo.orientation === 'portrait';
            return (
              <figure
                key={photo.id}
                className={`polaroid-card polaroid-card--${photo.id} ${
                  isPortrait ? 'polaroid-card--portrait' : 'polaroid-card--landscape'
                }`}
                style={{ '--rest-rotate': `${photo.rotation}deg` }}
              >
                <WashiTape variant={photo.tapeType} className="polaroid-tape" />
                {isPortrait && (
                  <WashiTape variant="kraft" className="polaroid-tape-corner" />
                )}
                <span className="polaroid-sticker" aria-hidden="true">
                  <StickerIcon type={photo.sticker} />
                </span>

                <button
                  type="button"
                  className="polaroid-btn"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Enlarge ${photo.dateLabel}: ${photo.caption}`}
                >
                  <div
                    className={`polaroid-frame-window ${
                      isPortrait
                        ? 'polaroid-frame-window--portrait'
                        : 'polaroid-frame-window--landscape'
                    }`}
                  >
                    <div className="polaroid-photo-inner">
                      {!isMissing ? (
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="polaroid-img"
                          onError={() => markMissing(photo.id)}
                        />
                      ) : (
                        <div
                          className={`polaroid-placeholder ${
                            isPortrait
                              ? 'polaroid-placeholder--portrait'
                              : 'polaroid-placeholder--landscape'
                          }`}
                        >
                          <Camera size={26} className="placeholder-cam" />
                          <PressedFlowerSVG variant="rose" size={62} />
                          <span className="placeholder-title">{photo.dateLabel}</span>
                          <span className="placeholder-hint">
                            Place <code>photo{photo.id}.jpg</code> in{' '}
                            <code>public/images/</code>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <figcaption className="polaroid-caption-wrap">
                    <span className="polaroid-date">{photo.dateLabel}</span>
                    <span className="polaroid-caption">{photo.caption}</span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={handleClose}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={handleClose}
              aria-label="Close photo view"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              onClick={handlePrev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>

            <div
              className={`lightbox-polaroid ${
                activePhoto.orientation === 'portrait'
                  ? 'lightbox-polaroid--portrait'
                  : 'lightbox-polaroid--landscape'
              }`}
            >
              <WashiTape variant={activePhoto.tapeType} className="lightbox-tape" />
              <div className="lightbox-img-wrap">
                {!missingMap[activePhoto.id] ? (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.caption}
                    className="lightbox-img"
                  />
                ) : (
                  <div
                    className={`polaroid-placeholder polaroid-placeholder--large ${
                      activePhoto.orientation === 'portrait'
                        ? 'polaroid-placeholder--portrait'
                        : 'polaroid-placeholder--landscape'
                    }`}
                  >
                    <Camera size={34} className="placeholder-cam" />
                    <PressedFlowerSVG variant="rose" size={90} />
                    <span className="placeholder-title">{activePhoto.dateLabel}</span>
                    <span className="placeholder-hint">
                      Place <code>photo{activePhoto.id}.jpg</code> in{' '}
                      <code>public/images/</code>
                    </span>
                  </div>
                )}
              </div>
              <div className="lightbox-meta">
                <span className="polaroid-date">{activePhoto.dateLabel}</span>
                <p className="lightbox-caption">{activePhoto.caption}</p>
              </div>
            </div>

            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              onClick={handleNext}
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
