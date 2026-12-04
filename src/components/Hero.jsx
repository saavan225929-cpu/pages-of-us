import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, ChevronDown } from 'lucide-react';
import { HERO_DATA } from '../config/scrapbookData';
import {
  ButterflySVG,
  PressedFlowerSVG,
  WaxSealSVG,
  PostageStampSVG,
  WashiTape,
} from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onOpenDiary, reducedMotion }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const leftFlapRef = useRef(null);
  const rightFlapRef = useRef(null);
  const [coverSrc, setCoverSrc] = useState(HERO_DATA.coverPhoto || '/images/photo4.jpg');
  const [imgError, setImgError] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Entrance choreography on load
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-cover-card',
        { y: 38, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 1.05 }
      )
        .fromTo(
          '.hero-stagger',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.12 },
          '-=0.55'
        )
        .fromTo(
          '.hero-cameo-frame',
          { y: 24, opacity: 0, rotate: -6 },
          { y: 0, opacity: 1, rotate: -2.5, duration: 0.9 },
          '-=0.65'
        );

      // Parallax depth on decorative elements as user scrolls out of Hero
      gsap.to('.hero-parallax-slow', {
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-parallax-fast', {
        y: -120,
        rotation: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    if (reducedMotion) {
      onOpenDiary();
      setIsOpening(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onOpenDiary();
        // Reset flaps gently after scrolling past so returning to top shows the intact cover
        setTimeout(() => {
          if (cardRef.current) {
            gsap.set([leftFlapRef.current, rightFlapRef.current], {
              clearProps: 'transform,opacity',
            });
            gsap.set(cardRef.current, { clearProps: 'transform,opacity' });
          }
          setIsOpening(false);
        }, 900);
      },
    });

    tl.to('.hero-wax-seal', { scale: 1.18, duration: 0.25, ease: 'back.out(2)' })
      .to('.hero-wax-seal', { scale: 1, duration: 0.2 })
      .to(
        leftFlapRef.current,
        { xPercent: -16, opacity: 0.25, duration: 0.55, ease: 'power2.inOut' },
        '-=0.05'
      )
      .to(
        rightFlapRef.current,
        { xPercent: 16, opacity: 0.25, duration: 0.55, ease: 'power2.inOut' },
        '<'
      )
      .to(
        cardRef.current,
        { scale: 1.03, y: -12, duration: 0.45, ease: 'power2.out' },
        '-=0.35'
      );
  };

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      {/* Subtle floating petals specifically inside cover */}
      <div className="hero-decor-layer hero-parallax-slow" aria-hidden="true">
        <PressedFlowerSVG variant="rose" size={110} className="hero-flower-tl" />
        <PressedFlowerSVG variant="lavender" size={92} className="hero-flower-br" />
        <PressedFlowerSVG variant="daisy" size={76} className="hero-flower-tr" />
      </div>

      <div className="hero-butterflies-layer hero-parallax-fast" aria-hidden="true">
        <div className="hero-butterfly hero-butterfly--1">
          <ButterflySVG variant="blush" size={48} />
        </div>
        <div className="hero-butterfly hero-butterfly--2">
          <ButterflySVG variant="gold" size={38} />
        </div>
        <div className="hero-butterfly hero-butterfly--3">
          <ButterflySVG variant="cream" size={34} />
        </div>
      </div>

      <div ref={cardRef} className={`hero-cover-card ${isOpening ? 'is-opening' : ''}`}>
        {/* Decorative ribbon flaps that part on click */}
        <div ref={leftFlapRef} className="hero-ribbon-left" aria-hidden="true" />
        <div ref={rightFlapRef} className="hero-ribbon-right" aria-hidden="true" />

        <div className="hero-cover-spine" aria-hidden="true" />

        <div className="hero-cover-content">
          <div className="hero-top-meta hero-stagger">
            <span className="hero-edition-badge">{HERO_DATA.coverLabel}</span>
            <PostageStampSVG text="FOR YOU" subtext="POOJA" className="hero-stamp" />
          </div>

          <div className="hero-main-grid">
            <div className="hero-text-col">
              <p className="hero-kicker hero-stagger">A keepsake written with love</p>
              <h1 className="hero-title hero-stagger">{HERO_DATA.title}</h1>
              <p className="hero-subtitle hero-stagger">{HERO_DATA.subtitle}</p>

              <div className="hero-cta-wrap hero-stagger">
                <button
                  type="button"
                  className="diary-open-btn"
                  onClick={handleOpenClick}
                >
                  <span>{HERO_DATA.buttonText}</span>
                </button>
              </div>
            </div>

            <div className="hero-photo-col">
              <div className="hero-cameo-frame">
                <WashiTape variant="blush" className="tape-top-center" />
                <div className="hero-cameo-inner">
                  {!imgError ? (
                    <img
                      src={coverSrc}
                      alt="Cover memory for Pooja"
                      className="hero-cameo-img"
                      onError={() => {
                        if (coverSrc !== '/images/photo4.jpg') {
                          setCoverSrc('/images/photo4.jpg');
                        } else {
                          setImgError(true);
                        }
                      }}
                    />
                  ) : (
                    <div className="hero-cameo-placeholder">
                      <PressedFlowerSVG variant="rose" size={78} />
                      <span className="placeholder-note">Our Cover Photo</span>
                    </div>
                  )}
                </div>
                <p className="hero-cameo-caption">{HERO_DATA.coverPhotoCaption}</p>
                <div className="hero-wax-seal" aria-hidden="true">
                  <WaxSealSVG size={54} label="P" />
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="hero-scroll-cue hero-stagger"
            onClick={handleOpenClick}
            aria-label="Scroll to introduction"
          >
            <Heart size={13} className="cue-heart" />
            <span>Scroll gently through our pages</span>
            <ChevronDown size={15} className="cue-chevron" />
          </button>
        </div>
      </div>
    </section>
  );
}
