import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarHeart, RotateCcw } from 'lucide-react';
import { RELATIONSHIP_START_DATE, DAY_COUNTER_DATA } from '../config/scrapbookData';
import { PressedFlowerSVG, WaxSealSVG, WashiTape } from './Botanicals';

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_STORAGE_KEY = 'pooja_scrapbook_preview_date';

/**
 * Parses 'YYYY-MM-DD' safely into UTC midnight timestamp and computes
 * accurate day counts against today's local calendar date.
 */
function calculateRelationshipStats(dateString) {
  if (!dateString || typeof dateString !== 'string') return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const startUTC = Date.UTC(year, month - 1, day);
  const startDateObj = new Date(startUTC);
  if (
    startDateObj.getUTCFullYear() !== year ||
    startDateObj.getUTCMonth() !== month - 1 ||
    startDateObj.getUTCDate() !== day
  ) {
    return null;
  }

  const now = new Date();
  const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = todayUTC - startUTC;
  if (diffMs < 0) return { isFuture: true, days: 0, years: 0, months: 0, remDays: 0 };

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Calendar years / months / remaining days breakdown
  let y = now.getFullYear() - year;
  let m = now.getMonth() - (month - 1);
  let d = now.getDate() - day;

  if (d < 0) {
    m -= 1;
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    d += prevMonthDays;
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }

  const formattedDate = startDateObj.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return { isFuture: false, days, years: y, months: m, remDays: d, formattedDate };
}

export default function DayCounter({ reducedMotion }) {
  const sectionRef = useRef(null);
  const numberRef = useRef(null);

  const [previewDate, setPreviewDate] = useState(() => {
    try {
      return localStorage.getItem(PREVIEW_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const activeDateString = RELATIONSHIP_START_DATE || previewDate || null;
  const stats = useMemo(
    () => calculateRelationshipStats(activeDateString),
    [activeDateString]
  );

  const [displayDays, setDisplayDays] = useState(stats?.days ?? 0);

  useEffect(() => {
    if (!stats || stats.isFuture) {
      setDisplayDays(0);
      return undefined;
    }

    setDisplayDays(stats.days);
    if (reducedMotion) {
      return undefined;
    }

    const runCountAnimation = () => {
      const counterObj = { val: 0 };
      gsap.to(counterObj, {
        val: stats.days,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => {
          setDisplayDays(Math.round(counterObj.val));
        },
      });
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: '.day-counter-card',
        start: 'top 85%',
        once: true,
        onEnter: runCountAnimation,
      });

      // If the user updates the preview date while the card is already in view, animate immediately
      const cardEl = sectionRef.current?.querySelector('.day-counter-card');
      if (cardEl) {
        const rect = cardEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
          runCountAnimation();
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [stats, reducedMotion]);

  const handleDateChange = (e) => {
    const val = e.target.value;
    setPreviewDate(val);
    try {
      if (val) localStorage.setItem(PREVIEW_STORAGE_KEY, val);
      else localStorage.removeItem(PREVIEW_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const clearPreview = () => {
    setPreviewDate('');
    try {
      localStorage.removeItem(PREVIEW_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="days" ref={sectionRef} className="days-section">
      <div className="section-container">
        <div className="day-counter-card">
          <WashiTape variant="blush" className="days-tape-left" />
          <WashiTape variant="sage" className="days-tape-right" />

          <PressedFlowerSVG variant="daisy" size={88} className="days-flower-decor" />
          <WaxSealSVG size={50} label="♡" className="days-wax-seal" />

          <span className="section-eyebrow">{DAY_COUNTER_DATA.eyebrow}</span>
          <h2 className="section-title">{DAY_COUNTER_DATA.title}</h2>

          {stats && !stats.isFuture ? (
            <div className="counter-readout">
              <div className="counter-number-wrap">
                <span ref={numberRef} className="counter-big-number">
                  {displayDays.toLocaleString()}
                </span>
                <span className="counter-unit">
                  {stats.days === 1 ? 'Day Together' : 'Days Together'}
                </span>
              </div>

              <div className="counter-breakdown">
                <span className="breakdown-pill">
                  {stats.years} {stats.years === 1 ? 'year' : 'years'}
                </span>
                <span className="breakdown-dot">•</span>
                <span className="breakdown-pill">
                  {stats.months} {stats.months === 1 ? 'month' : 'months'}
                </span>
                <span className="breakdown-dot">•</span>
                <span className="breakdown-pill">
                  {stats.remDays} {stats.remDays === 1 ? 'day' : 'days'}
                </span>
              </div>

              <p className="counter-since-note">Since {stats.formattedDate}</p>
            </div>
          ) : (
            <div className="counter-unconfigured">
              <CalendarHeart size={36} className="counter-cal-icon" />
              <p className="counter-placeholder-title">
                {stats?.isFuture
                  ? 'That date is still in the future ♡'
                  : 'Your special start date goes here'}
              </p>
              <p className="counter-placeholder-desc">
                Set <code>RELATIONSHIP_START_DATE</code> in{' '}
                <code>src/config/scrapbookData.js</code> (e.g.{' '}
                <code>&apos;2024-02-14&apos;</code>) to lock in your anniversary.
              </p>
            </div>
          )}

          <p className="days-quote">“{DAY_COUNTER_DATA.quote}”</p>

          {/* If RELATIONSHIP_START_DATE isn't hardcoded yet, let the user test/preview interactively */}
          {!RELATIONSHIP_START_DATE && (
            <div className="counter-preview-controls">
              <label htmlFor="preview-start-date" className="preview-date-label">
                Try your start date right here:
              </label>
              <div className="preview-date-row">
                <input
                  id="preview-start-date"
                  type="date"
                  max={todayIso}
                  value={previewDate}
                  onChange={handleDateChange}
                  className="preview-date-input"
                />
                {previewDate && (
                  <button
                    type="button"
                    onClick={clearPreview}
                    className="preview-clear-btn"
                    title="Clear preview date"
                  >
                    <RotateCcw size={14} />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
