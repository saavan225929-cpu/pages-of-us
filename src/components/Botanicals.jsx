import React from 'react';

/**
 * Handcrafted SVG botanicals, butterflies, wax seals, stamps, and ribbons
 * for authentic vintage scrapbook charm.
 */

export function ButterflySVG({ className = '', variant = 'blush', size = 44 }) {
  const palettes = {
    blush: { wing: '#E8B4BC', accent: '#C87A88', vein: '#7D444E', body: '#4A312C' },
    cream: { wing: '#F6E7DA', accent: '#D8A39D', vein: '#8C6258', body: '#4A312C' },
    gold: { wing: '#F0D5A8', accent: '#C59B5F', vein: '#7E5E33', body: '#4A312C' },
  };
  const p = palettes[variant] || palettes.blush;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left upper wing */}
      <path
        d="M31 30C26 16 11 9 7 17C3 24 14 34 30 33"
        fill={p.wing}
        fillOpacity="0.92"
        stroke={p.vein}
        strokeWidth="1.2"
      />
      {/* Left lower wing */}
      <path
        d="M30 34C18 35 11 45 16 51C21 56 29 47 31 36"
        fill={p.accent}
        fillOpacity="0.85"
        stroke={p.vein}
        strokeWidth="1.1"
      />
      {/* Right upper wing */}
      <path
        d="M33 30C38 16 53 9 57 17C61 24 50 34 34 33"
        fill={p.wing}
        fillOpacity="0.92"
        stroke={p.vein}
        strokeWidth="1.2"
      />
      {/* Right lower wing */}
      <path
        d="M34 34C46 35 53 45 48 51C43 56 35 47 33 36"
        fill={p.accent}
        fillOpacity="0.85"
        stroke={p.vein}
        strokeWidth="1.1"
      />
      {/* Wing inner dots */}
      <circle cx="17" cy="22" r="2.2" fill="#FFF9F4" fillOpacity="0.7" />
      <circle cx="47" cy="22" r="2.2" fill="#FFF9F4" fillOpacity="0.7" />
      <circle cx="21" cy="43" r="1.6" fill="#FFF9F4" fillOpacity="0.6" />
      <circle cx="43" cy="43" r="1.6" fill="#FFF9F4" fillOpacity="0.6" />
      {/* Body & antennae */}
      <ellipse cx="32" cy="34" rx="2" ry="10" fill={p.body} />
      <path
        d="M31 24C29 18 25 15 22 14M33 24C35 18 39 15 42 14"
        stroke={p.body}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="22" cy="14" r="1.1" fill={p.body} />
      <circle cx="42" cy="14" r="1.1" fill={p.body} />
    </svg>
  );
}

export function PressedFlowerSVG({ variant = 'rose', className = '', size = 84 }) {
  if (variant === 'lavender') {
    return (
      <svg
        width={size}
        height={size * 1.3}
        viewBox="0 0 80 110"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M40 104C40 78 39 48 40 18"
          stroke="#6D8266"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M40 84C30 78 24 72 22 65C29 67 36 73 40 84Z"
          fill="#8CA282"
          fillOpacity="0.75"
        />
        <path
          d="M40 74C50 68 56 62 58 55C51 57 44 63 40 74Z"
          fill="#8CA282"
          fillOpacity="0.75"
        />
        {[20, 28, 36, 44, 52].map((y, idx) => (
          <g key={y}>
            <ellipse
              cx={idx % 2 === 0 ? 35 : 45}
              cy={y}
              rx="4.2"
              ry="6"
              transform={`rotate(${idx % 2 === 0 ? -24 : 24} ${idx % 2 === 0 ? 35 : 45} ${y})`}
              fill="#C8A2B8"
              fillOpacity="0.88"
            />
            <ellipse
              cx="40"
              cy={y - 3}
              rx="3.6"
              ry="5.2"
              fill="#B2849E"
              fillOpacity="0.85"
            />
          </g>
        ))}
      </svg>
    );
  }

  if (variant === 'daisy') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M50 56C49 72 47 85 45 96"
          stroke="#6D8266"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M48 78C38 74 32 69 29 63C37 64 44 70 48 78Z"
          fill="#8AA17F"
          fillOpacity="0.82"
        />
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="25"
            rx="5.5"
            ry="15"
            transform={`rotate(${i * 30} 50 45)`}
            fill="#FFF7EE"
            stroke="#E5CFC1"
            strokeWidth="0.9"
          />
        ))}
        <circle cx="50" cy="45" r="8.5" fill="#DFB26B" />
        <circle cx="50" cy="45" r="5" fill="#C9924B" fillOpacity="0.65" />
      </svg>
    );
  }

  // Default: Pressed Wild Rose
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M50 54C50 72 52 84 55 96"
        stroke="#6D8266"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M51 74C63 69 72 62 76 54C66 56 57 63 51 74Z"
        fill="#7E9674"
        fillOpacity="0.82"
      />
      <path
        d="M50 82C38 78 30 72 26 65C35 66 44 72 50 82Z"
        fill="#8FA684"
        fillOpacity="0.78"
      />
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d="M50 43C40 31 41 16 50 14C59 16 60 31 50 43Z"
          transform={`rotate(${deg} 50 43)`}
          fill="#E8B4BC"
          fillOpacity="0.86"
          stroke="#C87A88"
          strokeWidth="0.9"
        />
      ))}
      {[36, 108, 180, 252, 324].map((deg) => (
        <path
          key={deg}
          d="M50 43C43 34 44 23 50 22C56 23 57 34 50 43Z"
          transform={`rotate(${deg} 50 43)`}
          fill="#F4D3D8"
          fillOpacity="0.9"
        />
      ))}
      <circle cx="50" cy="43" r="6" fill="#D59A62" />
      <circle cx="48" cy="41" r="1.2" fill="#FFF7EE" />
      <circle cx="52" cy="42" r="1.2" fill="#FFF7EE" />
      <circle cx="50" cy="45" r="1.2" fill="#FFF7EE" />
    </svg>
  );
}

export function WaxSealSVG({ size = 56, className = '', label = '♡' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 5C39 4 46 8 51 12C57 17 59 25 58 33C57 41 54 49 48 54C41 59 31 60 23 57C14 54 7 47 6 38C5 28 8 18 15 12C20 8 26 6 32 5Z"
        fill="#A94452"
      />
      <circle
        cx="32"
        cy="32"
        r="20"
        fill="#963846"
        stroke="#C5707C"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <circle cx="32" cy="32" r="16" stroke="#7A2934" strokeWidth="1" />
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fill="#F9E5E8"
        fontSize="16"
        fontFamily="Cormorant Garamond, Georgia, serif"
      >
        {label}
      </text>
    </svg>
  );
}

export function PostageStampSVG({ text = 'LOVE MAIL', subtext = 'FOR POOJA', className = '' }) {
  return (
    <div className={`scrapbook-stamp ${className}`} aria-hidden="true">
      <div className="scrapbook-stamp-inner">
        <span className="scrapbook-stamp-top">{text}</span>
        <span className="scrapbook-stamp-heart">♡</span>
        <span className="scrapbook-stamp-bottom">{subtext}</span>
      </div>
    </div>
  );
}

export function WashiTape({ variant = 'blush', className = '' }) {
  return <span className={`washi-tape washi-tape--${variant} ${className}`} aria-hidden="true" />;
}
