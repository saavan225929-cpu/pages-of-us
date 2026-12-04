import React, { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import AmbientPetals from './components/AmbientPetals';
import ScrollStem from './components/ScrollStem';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Story from './components/Story';
import Gallery from './components/Gallery';
import DayCounter from './components/DayCounter';
import Reasons from './components/Reasons';
import LoveLetter from './components/LoveLetter';
import Surprise from './components/Surprise';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Respect OS reduced-motion preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Sync Lenis smooth scrolling with GSAP ScrollTrigger
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';

    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      ScrollTrigger.refresh();
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements once fonts/layout settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const navigateTo = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -20, duration: 1.25 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const scrollToPosition = useCallback(
    (topY) => {
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(topY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: topY, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="scrapbook-root">
      {/* Paper grain overlay */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      <AmbientPetals reducedMotion={reducedMotion} />

      <Navbar
        onNavigate={navigateTo}
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
      />

      <ScrollStem reducedMotion={reducedMotion} onNavigate={navigateTo} />

      <main>
        <Hero
          onOpenDiary={() => navigateTo('intro')}
          reducedMotion={reducedMotion}
        />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <Introduction reducedMotion={reducedMotion} />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <Story reducedMotion={reducedMotion} onScrollToPosition={scrollToPosition} />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <Gallery reducedMotion={reducedMotion} />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <DayCounter reducedMotion={reducedMotion} />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <Reasons reducedMotion={reducedMotion} />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <LoveLetter reducedMotion={reducedMotion} />

        <div className="chapter-seam" aria-hidden="true">
          <span className="chapter-seam-ribbon" />
        </div>

        <Surprise reducedMotion={reducedMotion} />
      </main>

      <Footer
        onReturnTop={() => navigateTo('hero')}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
