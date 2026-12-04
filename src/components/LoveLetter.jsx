import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MailOpen, RotateCcw, FastForward } from 'lucide-react';
import { LOVE_LETTER_DATA } from '../config/scrapbookData';
import { PressedFlowerSVG, WaxSealSVG, ButterflySVG } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

export default function LoveLetter({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const fullText = useMemo(() => {
    return [
      LOVE_LETTER_DATA.salutation,
      ...LOVE_LETTER_DATA.paragraphs,
      `${LOVE_LETTER_DATA.closing}\n${LOVE_LETTER_DATA.signature}`,
    ].join('\n\n');
  }, []);

  const isTypingDone = typedCount >= fullText.length;

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.envelope-stage',
        { opacity: 0, y: 42, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.envelope-stage',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!isOpen) {
      setTypedCount(0);
      return undefined;
    }

    if (reducedMotion) {
      setTypedCount(fullText.length);
      return undefined;
    }

    if (typedCount >= fullText.length) return undefined;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 2, fullText.length));
    }, 24);

    return () => window.clearTimeout(timer);
  }, [isOpen, typedCount, fullText, reducedMotion]);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleCloseEnvelope = () => {
    setIsOpen(false);
    setTypedCount(0);
  };

  const handleShowAll = () => {
    setTypedCount(fullText.length);
  };

  const visibleText = fullText.slice(0, typedCount);

  return (
    <section id="letter" ref={sectionRef} className="letter-section">
      <div className="section-container">
        <div className="section-header-center">
          <span className="section-eyebrow">{LOVE_LETTER_DATA.eyebrow}</span>
          <h2 className="section-title">{LOVE_LETTER_DATA.title}</h2>
          <p className="section-subtitle">
            {isOpen
              ? 'Read slowly — every word is tucked here just for you.'
              : 'Click the wax-sealed envelope to open your letter.'}
          </p>
        </div>

        <div className={`envelope-stage ${isOpen ? 'is-open' : ''}`}>
          {/* Blooming flowers & hearts that appear when envelope opens */}
          <div className="letter-blooms" aria-hidden="true">
            <PressedFlowerSVG variant="rose" size={82} className="letter-bloom letter-bloom--1" />
            <PressedFlowerSVG variant="lavender" size={76} className="letter-bloom letter-bloom--2" />
            <ButterflySVG variant="blush" size={38} className="letter-bloom letter-bloom--3" />
            <span className="letter-float-heart letter-float-heart--1">♡</span>
            <span className="letter-float-heart letter-float-heart--2">♡</span>
            <span className="letter-float-heart letter-float-heart--3">♡</span>
          </div>

          <div
            className="envelope-wrapper"
            onClick={!isOpen ? handleOpenEnvelope : undefined}
            role={!isOpen ? 'button' : undefined}
            tabIndex={!isOpen ? 0 : undefined}
            onKeyDown={(e) => {
              if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                handleOpenEnvelope();
              }
            }}
            aria-label={!isOpen ? 'Open love letter envelope' : undefined}
          >
            {/* Envelope back & pocket */}
            <div className="envelope-back" />

            {/* Top flap */}
            <div className="envelope-flap" />

            {/* Sliding letter paper */}
            <article className="letter-sheet" aria-live="polite">
              <div className="letter-sheet-inner">
                <div className="letter-ruled-content">
                  {visibleText.split('\n\n').map((block, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'letter-salutation'
                          : idx === visibleText.split('\n\n').length - 1 && isTypingDone
                          ? 'letter-closing'
                          : 'letter-paragraph'
                      }
                    >
                      {block}
                    </p>
                  ))}
                  {!isTypingDone && isOpen && (
                    <span className="typing-caret" aria-hidden="true">
                      |
                    </span>
                  )}
                </div>
              </div>
            </article>

            {/* Front envelope fold */}
            <div className="envelope-front">
              <div className="envelope-address">
                <span className="envelope-to">{LOVE_LETTER_DATA.envelopeTo}</span>
                <span className="envelope-from">{LOVE_LETTER_DATA.envelopeFrom}</span>
              </div>
            </div>

            {/* Wax seal button */}
            {!isOpen && (
              <button
                type="button"
                className="envelope-seal-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenEnvelope();
                }}
                aria-label="Break wax seal and open envelope"
              >
                <WaxSealSVG size={62} label="P♡" />
                <span className="seal-prompt">
                  <MailOpen size={14} /> Click to open
                </span>
              </button>
            )}
          </div>

          {isOpen && (
            <div className="letter-controls">
              {!isTypingDone && (
                <button
                  type="button"
                  className="letter-ctrl-btn"
                  onClick={handleShowAll}
                >
                  <FastForward size={14} />
                  <span>Reveal full letter</span>
                </button>
              )}
              <button
                type="button"
                className="letter-ctrl-btn"
                onClick={handleCloseEnvelope}
              >
                <RotateCcw size={14} />
                <span>Fold letter back</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
