import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { FOOTER_DATA } from '../config/scrapbookData';
import { ButterflySVG, PressedFlowerSVG, WaxSealSVG } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

export default function Footer({ onReturnTop, reducedMotion }) {
  const footerRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.footer-keepsake-card',
          start: 'top 84%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        '.footer-keepsake-card',
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' }
      )
        .fromTo(
          '.footer-reveal-item',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.14, ease: 'power2.out' },
          '-=0.45'
        )
        .fromTo(
          '.footer-ink-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: 'power2.inOut' },
          '-=0.35'
        );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer id="footer" ref={footerRef} className="footer-section">
      <div className="section-container">
        <div className="footer-keepsake-card">
          <div className="footer-botanical-top" aria-hidden="true">
            <PressedFlowerSVG variant="rose" size={74} />
            <ButterflySVG variant="blush" size={38} className="footer-butterfly" />
            <PressedFlowerSVG variant="lavender" size={70} />
          </div>

          <h2 className="footer-headline footer-reveal-item">
            {FOOTER_DATA.headline}
          </h2>

          <div className="footer-ink-rule" aria-hidden="true" />

          <p className="footer-subline footer-reveal-item">{FOOTER_DATA.subline}</p>

          <div className="footer-cta-wrap footer-reveal-item">
            <button
              type="button"
              className="return-top-btn"
              onClick={onReturnTop}
            >
              <ArrowUp size={16} />
              <span>{FOOTER_DATA.buttonText}</span>
            </button>
          </div>

          <div className="footer-seal-row footer-reveal-item">
            <WaxSealSVG size={46} label="♡" />
            <span className="footer-colophon">{FOOTER_DATA.colophon}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
