import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';
import { REASONS_CARDS } from '../config/scrapbookData';
import { ButterflySVG, PressedFlowerSVG, WashiTape } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

function CardMotif({ motif }) {
  if (motif === 'butterfly') return <ButterflySVG variant="blush" size={38} />;
  if (motif === 'flower') return <PressedFlowerSVG variant="rose" size={44} />;
  if (motif === 'sparkle') return <Sparkles size={24} className="reason-motif-icon" />;
  return <Heart size={24} className="reason-motif-icon reason-motif-icon--heart" />;
}

export default function Reasons({ reducedMotion }) {
  const sectionRef = useRef(null);
  const [flippedIds, setFlippedIds] = useState({});

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reason-card-wrap',
        { opacity: 0, y: 40, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.reasons-grid',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const toggleCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const anyFlipped = Object.values(flippedIds).some(Boolean);
  const allFlipped = REASONS_CARDS.every((c) => flippedIds[c.id]);

  const handleToggleAll = () => {
    if (allFlipped) {
      setFlippedIds({});
    } else {
      const next = {};
      REASONS_CARDS.forEach((c) => {
        next[c.id] = true;
      });
      setFlippedIds(next);
    }
  };

  return (
    <section id="reasons" ref={sectionRef} className="reasons-section">
      <div className="section-container">
        <div className="section-header-center">
          <span className="section-eyebrow">Little Notes Tucked Away</span>
          <h2 className="section-title">Reasons I Love You</h2>
          <p className="section-subtitle">
            Tap any keepsake card to turn it over and read the note hidden on the back.
          </p>
          <button
            type="button"
            className="reasons-all-btn"
            onClick={handleToggleAll}
          >
            <RotateCcw size={14} />
            <span>{allFlipped ? 'Fold all cards' : anyFlipped ? 'Reveal remaining notes' : 'Open all notes'}</span>
          </button>
        </div>

        <div className="reasons-grid">
          {REASONS_CARDS.map((card, index) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            return (
              <div key={card.id} className="reason-card-wrap">
                <button
                  type="button"
                  className={`reason-card ${isFlipped ? 'is-flipped' : ''}`}
                  onClick={() => toggleCard(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${card.title} — ${isFlipped ? 'Note revealed, click to close' : 'Click to reveal note'}`}
                >
                  {/* Front face */}
                  <div className="reason-face reason-face--front">
                    <WashiTape
                      variant={index % 2 === 0 ? 'blush' : 'kraft'}
                      className="reason-tape"
                    />
                    <span className="reason-tag">{card.frontTag}</span>
                    <div className="reason-motif-wrap" aria-hidden="true">
                      <CardMotif motif={card.motif} />
                    </div>
                    <h3 className="reason-front-title">{card.title}</h3>
                    <span className="reason-tap-hint">Tap to open ♡</span>
                  </div>

                  {/* Back face */}
                  <div className="reason-face reason-face--back">
                    <span className="reason-back-label">{card.title}</span>
                    <p className="reason-back-message">{card.message}</p>
                    <span className="reason-back-heart" aria-hidden="true">
                      ♡
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
