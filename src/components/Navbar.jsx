import React, { useState, useEffect } from 'react';
import { BookHeart, Sparkles, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Cover' },
  { id: 'intro', label: 'Prelude' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Memories' },
  { id: 'days', label: 'Days' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'letter', label: 'Letter' },
  { id: 'surprise', label: 'Surprise' },
];

export default function Navbar({ onNavigate, reducedMotion, onToggleMotion }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    const onResize = () => {
      if (window.innerWidth > 980) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`scrapbook-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scrapbook-nav-inner">
        <button
          type="button"
          className="nav-brand"
          onClick={() => handleClick('hero')}
          aria-label="Back to cover"
        >
          <BookHeart size={18} className="nav-brand-icon" />
          <span className="nav-brand-text">Pooja ♡</span>
        </button>

        <nav className="nav-links" aria-label="Scrapbook chapters">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-link-btn"
              onClick={() => handleClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="motion-toggle-btn"
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Enable full animations' : 'Switch to gentle reduced motion'}
          >
            <Sparkles size={14} />
            <span>{reducedMotion ? 'Gentle Motion' : 'Full Magic'}</span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-label="Chapter navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-mobile-item"
              onClick={() => handleClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
