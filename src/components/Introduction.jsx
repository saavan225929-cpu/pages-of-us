import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INTRODUCTION_DATA } from '../config/scrapbookData';
import { PressedFlowerSVG, ButterflySVG, WashiTape } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

export default function Introduction({ reducedMotion }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Progressive word-by-word ink reveal as user scrolls
      gsap.fromTo(
        '.intro-word',
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.intro-paper-sheet',
            start: 'top 78%',
            end: 'center 45%',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        '.intro-handwritten-note',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.intro-handwritten-note',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax botanicals
      gsap.to('.intro-flower-left', {
        y: -55,
        rotation: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.intro-flower-right', {
        y: 50,
        rotation: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const words = INTRODUCTION_DATA.quote.split(' ');

  return (
    <section id="intro" ref={sectionRef} className="intro-section">
      <div className="intro-parallax-decor" aria-hidden="true">
        <PressedFlowerSVG variant="lavender" size={112} className="intro-flower-left" />
        <PressedFlowerSVG variant="rose" size={96} className="intro-flower-right" />
      </div>

      <div className="section-container">
        <article className="intro-paper-sheet">
          <WashiTape variant="kraft" className="intro-tape-tl" />
          <WashiTape variant="blush" className="intro-tape-br" />

          <div className="intro-sheet-header">
            <span className="section-eyebrow">{INTRODUCTION_DATA.eyebrow}</span>
            <span className="intro-margin-stamp">{INTRODUCTION_DATA.marginStamp}</span>
          </div>

          <blockquote className="intro-quote">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="intro-word">
                {word}{' '}
              </span>
            ))}
          </blockquote>

          <div className="intro-divider" aria-hidden="true">
            <span className="intro-divider-line" />
            <ButterflySVG variant="blush" size={30} />
            <span className="intro-divider-line" />
          </div>

          <p className="intro-handwritten-note">{INTRODUCTION_DATA.handwrittenNote}</p>
        </article>
      </div>
    </section>
  );
}
