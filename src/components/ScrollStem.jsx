import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  { id: 'intro', label: 'Intro', at: 0.14, side: 'left', y: 56 },
  { id: 'story', label: 'Our Story', at: 0.3, side: 'right', y: 116 },
  { id: 'gallery', label: 'Memories', at: 0.5, side: 'left', y: 186 },
  { id: 'days', label: 'Days', at: 0.64, side: 'right', y: 242 },
  { id: 'reasons', label: 'Reasons', at: 0.76, side: 'left', y: 292 },
  { id: 'letter', label: 'Letter', at: 0.88, side: 'right', y: 340 },
];

export default function ScrollStem({ reducedMotion, onNavigate }) {
  const stemPathRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const path = stemPathRef.current;
    if (!path) return undefined;

    const length = path.getTotalLength();
    if (!reducedMotion) {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    } else {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 });
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          if (!reducedMotion) {
            path.style.strokeDashoffset = `${length * (1 - p)}`;
          }
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <aside className="scroll-stem" aria-label="Reading progress">
      <div className="scroll-stem-track">
        <svg
          width="52"
          height="380"
          viewBox="0 0 52 380"
          fill="none"
          className="scroll-stem-svg"
        >
          {/* Faint background guide stem */}
          <path
            d="M26 16 C 32 76, 20 130, 26 190 C 32 250, 20 305, 26 364"
            stroke="rgba(109, 130, 102, 0.22)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="3 4"
          />
          {/* Growing living stem */}
          <path
            ref={stemPathRef}
            d="M26 16 C 32 76, 20 130, 26 190 C 32 250, 20 305, 26 364"
            stroke="#6D8266"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Top root seed dot */}
          <circle cx="26" cy="16" r="3.5" fill="#C87A88" />

          {/* Blooming leaves & flower buds along the stem */}
          {MILESTONES.map((m) => {
            const bloomed = progress >= m.at;
            const leafPath =
              m.side === 'left'
                ? `M26 ${m.y} C 16 ${m.y - 6}, 10 ${m.y - 12}, 8 ${m.y - 18} C 16 ${m.y - 16}, 22 ${m.y - 9}, 26 ${m.y}`
                : `M26 ${m.y} C 36 ${m.y - 6}, 42 ${m.y - 12}, 44 ${m.y - 18} C 36 ${m.y - 16}, 30 ${m.y - 9}, 26 ${m.y}`;

            return (
              <g
                key={m.id}
                className={`stem-milestone ${bloomed ? 'is-bloomed' : ''}`}
                onClick={() => onNavigate?.(m.id)}
                style={{ cursor: 'pointer' }}
              >
                <title>{m.label}</title>
                <path
                  d={leafPath}
                  fill={bloomed ? '#7F9777' : 'rgba(127, 151, 119, 0.25)'}
                />
                <circle
                  cx="26"
                  cy={m.y}
                  r={bloomed ? 4.8 : 2.8}
                  fill={bloomed ? '#C87A88' : '#E5CFC9'}
                  stroke="#FFF8F1"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}

          {/* Crown bloom at 95%+ */}
          <g className={`stem-crown ${progress > 0.92 ? 'is-bloomed' : ''}`}>
            <circle cx="26" cy="364" r="6" fill={progress > 0.92 ? '#E8B4BC' : '#EAD6D0'} />
            <circle cx="26" cy="364" r="2.6" fill={progress > 0.92 ? '#A94452' : '#C8A59E'} />
          </g>
        </svg>
        <span className="scroll-stem-pct">{Math.round(progress * 100)}%</span>
      </div>
    </aside>
  );
}
