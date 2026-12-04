import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_CHAPTERS } from '../config/scrapbookData';
import { PressedFlowerSVG, PostageStampSVG, WashiTape } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

export default function Story({ reducedMotion, onScrollToPosition }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    // Reduced-motion mode: stacked cards with clean scroll-position tracking
    if (reducedMotion) {
      const handleStaticScroll = () => {
        const viewportMid = window.innerHeight * 0.45;
        let closestIdx = 0;
        let closestDist = Infinity;
        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cardMid = rect.top + rect.height / 2;
          const dist = Math.abs(cardMid - viewportMid);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        setActiveChapter(closestIdx);
      };

      window.addEventListener('scroll', handleStaticScroll, { passive: true });
      handleStaticScroll();
      return () => window.removeEventListener('scroll', handleStaticScroll);
    }

    const mm = gsap.matchMedia();

    // Desktop & Tablet landscape: Sticky viewport + scrubbed GSAP chapter transitions
    mm.add('(min-width: 900px)', () => {
      const cards = gsap.utils.toArray('.story-pinned-card');
      if (cards.length < 3 || !trackRef.current) return undefined;

      gsap.set(cards, { autoAlpha: 0, y: 36, scale: 0.96, rotate: 1.5 });
      gsap.set(cards[0], { autoAlpha: 1, y: 0, scale: 1, rotate: -0.6 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = p < 0.33 ? 0 : p < 0.67 ? 1 : 2;
            setActiveChapter(idx);
          },
        },
      });

      // Timeline segments cleanly aligned with 0..0.33 (Ch 1), 0.33..0.67 (Ch 2), 0.67..1 (Ch 3)
      tl.to(cards[0], { duration: 0.2 })
        .to(cards[0], {
          autoAlpha: 0,
          y: -34,
          scale: 0.94,
          rotate: -2.2,
          duration: 0.14,
          ease: 'power2.inOut',
        })
        .to(
          cards[1],
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotate: 0.6,
            duration: 0.16,
            ease: 'power2.out',
          },
          '-=0.06'
        )
        .to(cards[1], { duration: 0.2 })
        .to(cards[1], {
          autoAlpha: 0,
          y: -34,
          scale: 0.94,
          rotate: 2.2,
          duration: 0.14,
          ease: 'power2.inOut',
        })
        .to(
          cards[2],
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotate: -0.5,
            duration: 0.16,
            ease: 'power2.out',
          },
          '-=0.06'
        )
        .to(cards[2], { duration: 0.22 });
    });

    // Mobile & narrow screens: Smooth stacked chapter reveals on scroll
    mm.add('(max-width: 899px)', () => {
      const cards = gsap.utils.toArray('.story-pinned-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 36, rotate: index % 2 === 0 ? -2 : 2 },
          {
            opacity: 1,
            y: 0,
            rotate: index % 2 === 0 ? -0.6 : 0.6,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const handleSelectChapter = (idx) => {
    setActiveChapter(idx);
    const isDesktopPinned = !reducedMotion && window.innerWidth >= 900;

    if (isDesktopPinned && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = window.scrollY + rect.top;
      const scrollableSpan = Math.max(0, trackRef.current.offsetHeight - window.innerHeight);
      const targetProgress = idx === 0 ? 0.06 : idx === 1 ? 0.5 : 0.94;
      const targetTop = trackTop + scrollableSpan * targetProgress;

      if (onScrollToPosition) {
        onScrollToPosition(targetTop);
      } else {
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
      return;
    }

    // Stacked / mobile / reduced-motion fallback
    const cardEl = cardRefs.current[idx];
    if (cardEl) {
      const rect = cardEl.getBoundingClientRect();
      const targetTop = window.scrollY + rect.top - 110;
      if (onScrollToPosition) {
        onScrollToPosition(targetTop);
      } else {
        window.scrollTo({ top: targetTop, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    }
  };

  return (
    <section
      id="story"
      ref={sectionRef}
      className={`story-section ${reducedMotion ? 'story-section--static' : ''}`}
    >
      <div ref={trackRef} className="story-scroll-track">
        <div className="story-pin-stage">
          <div className="story-layout">
            {/* Left sticky/pinned chapter index & pressed botanicals */}
            <div className="story-sidebar">
              <span className="section-eyebrow">Chapters of Us</span>
              <h2 className="section-title">Our Story</h2>
              <p className="story-lead">
                Three little chapters tucked inside our diary — each one yours to customise
                and keep forever.
              </p>

              <ol className="story-chapter-index" aria-label="Story chapters">
                {STORY_CHAPTERS.map((ch, idx) => (
                  <li key={ch.id}>
                    <button
                      type="button"
                      className={`story-index-item ${activeChapter === idx ? 'is-active' : ''}`}
                      onClick={() => handleSelectChapter(idx)}
                    >
                      <span className="story-index-num">{ch.number}</span>
                      <div className="story-index-meta">
                        <span className="story-index-tag">{ch.tag}</span>
                        <span className="story-index-title">{ch.title}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right stage where chapter cards turn like pages */}
            <div className="story-cards-stage">
              {STORY_CHAPTERS.map((chapter, idx) => (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`story-pinned-card story-card--${idx + 1} ${
                    reducedMotion ? 'is-static-visible' : ''
                  }`}
                  style={{ '--chapter-accent': chapter.accentColor }}
                >
                  <WashiTape
                    variant={idx === 0 ? 'blush' : idx === 1 ? 'kraft' : 'sage'}
                    className="story-card-tape"
                  />

                  <div className="story-card-top">
                    <span className="story-card-tag">{chapter.tag}</span>
                    <PostageStampSVG
                      text={chapter.stampText}
                      subtext="OUR STORY"
                      className="story-card-stamp"
                    />
                  </div>

                  <h3 className="story-card-title">{chapter.title}</h3>
                  <p className="story-card-subtitle">{chapter.subtitle}</p>
                  <p className="story-card-body">{chapter.body}</p>

                  <div className="story-card-footer">
                    <p className="story-card-margin">{chapter.handwrittenMargin}</p>
                    <PressedFlowerSVG
                      variant={chapter.flowerVariant}
                      size={76}
                      className="story-card-flower"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
