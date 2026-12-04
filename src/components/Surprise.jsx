import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Heart } from 'lucide-react';
import { SURPRISE_DATA } from '../config/scrapbookData';
import { ButterflySVG, PressedFlowerSVG, WashiTape } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

export default function Surprise({ reducedMotion }) {
  const sectionRef = useRef(null);
  const revealBoxRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [activeCharmId, setActiveCharmId] = useState(null);
  const [discoveredCharms, setDiscoveredCharms] = useState({});

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.surprise-paper-box',
        { opacity: 0, y: 36, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.surprise-paper-box',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleReveal = () => {
    if (revealed) return;
    setRevealed(true);

    if (!reducedMotion && revealBoxRef.current) {
      requestAnimationFrame(() => {
        gsap.fromTo(
          revealBoxRef.current,
          { opacity: 0, y: 20, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'back.out(1.4)' }
        );
        gsap.fromTo(
          '.surprise-sparkle-particle',
          { opacity: 1, scale: 0, x: 0, y: 0 },
          {
            opacity: 0,
            scale: 1.2,
            x: (i) => Math.cos((i / 8) * Math.PI * 2) * 85,
            y: (i) => Math.sin((i / 8) * Math.PI * 2) * 55 - 15,
            duration: 1.1,
            ease: 'power2.out',
          }
        );
      });
    }
  };

  const handleCharmClick = (charm) => {
    setActiveCharmId((prev) => (prev === charm.id ? null : charm.id));
    setDiscoveredCharms((prev) => ({ ...prev, [charm.id]: true }));
  };

  const activeCharm = SURPRISE_DATA.interactiveCharms.find((c) => c.id === activeCharmId);
  const foundCount = Object.keys(discoveredCharms).length;
  const totalCharms = SURPRISE_DATA.interactiveCharms.length;

  return (
    <section id="surprise" ref={sectionRef} className="surprise-section">
      <div className="section-container">
        <div className="surprise-paper-box">
          <WashiTape variant="blush" className="surprise-tape-top" />

          {/* Clickable interactive flowers & butterflies */}
          <div className="surprise-charms-layer">
            {SURPRISE_DATA.interactiveCharms.map((charm) => {
              const isSelected = activeCharmId === charm.id;
              const isFound = Boolean(discoveredCharms[charm.id]);
              return (
                <button
                  key={charm.id}
                  type="button"
                  className={`charm-btn ${isSelected ? 'is-active' : ''} ${
                    isFound ? 'is-found' : ''
                  }`}
                  style={charm.position}
                  onClick={() => handleCharmClick(charm)}
                  aria-label={`Tap ${charm.label} for a secret note`}
                  aria-pressed={isSelected}
                >
                  {charm.type === 'butterfly' ? (
                    <ButterflySVG variant={isSelected ? 'gold' : 'blush'} size={42} />
                  ) : (
                    <PressedFlowerSVG
                      variant={charm.id === 'charm-2' ? 'rose' : 'daisy'}
                      size={50}
                    />
                  )}
                  <span className="charm-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="surprise-inner">
            <span className="section-eyebrow">{SURPRISE_DATA.eyebrow}</span>
            <h2 className="section-title">{SURPRISE_DATA.title}</h2>
            <p className="surprise-hint">
              Tap the little flowers and butterflies around this page to uncover hidden
              whispers ({foundCount}/{totalCharms} discovered).
            </p>

            {/* Whisper popup from clicked flower/butterfly */}
            <div className="charm-whisper-slot" aria-live="polite">
              {activeCharm ? (
                <div className="charm-whisper-card">
                  <span className="charm-whisper-label">{activeCharm.label}</span>
                  <p className="charm-whisper-note">{activeCharm.note}</p>
                </div>
              ) : (
                <p className="charm-whisper-idle">
                  ✨ Tap any butterfly or pressed flower nearby...
                </p>
              )}
            </div>

            <div className="surprise-action-wrap">
              {!revealed ? (
                <button
                  type="button"
                  className="surprise-main-btn"
                  onClick={handleReveal}
                >
                  <Sparkles size={17} />
                  <span>{SURPRISE_DATA.buttonText}</span>
                </button>
              ) : (
                <div className="surprise-burst-anchor">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="surprise-sparkle-particle"
                      aria-hidden="true"
                    >
                      {i % 2 === 0 ? '♡' : '✿'}
                    </span>
                  ))}
                  <div ref={revealBoxRef} className="surprise-revealed-card">
                    <Heart size={20} className="revealed-heart-icon" />
                    <h3 className="revealed-title">{SURPRISE_DATA.revealedTitle}</h3>
                    <p className="revealed-message">{SURPRISE_DATA.revealedMessage}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
