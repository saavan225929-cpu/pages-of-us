import React from 'react';
import { ButterflySVG } from './Botanicals';

const PETALS = [
  { id: 1, left: '6%', delay: '0s', duration: '15s', size: 14, rotate: 20, color: '#F2C6CE' },
  { id: 2, left: '16%', delay: '3.2s', duration: '18s', size: 11, rotate: -35, color: '#E8B4BC' },
  { id: 3, left: '28%', delay: '6.5s', duration: '16s', size: 15, rotate: 45, color: '#F6DCE0' },
  { id: 4, left: '44%', delay: '1.8s', duration: '20s', size: 12, rotate: -18, color: '#E5A8B3' },
  { id: 5, left: '58%', delay: '4.8s', duration: '17s', size: 13, rotate: 32, color: '#F2C6CE' },
  { id: 6, left: '72%', delay: '7.5s', duration: '19s', size: 16, rotate: -28, color: '#EAD0C8' },
  { id: 7, left: '84%', delay: '2.4s', duration: '15.5s', size: 11, rotate: 50, color: '#E8B4BC' },
  { id: 8, left: '93%', delay: '5.9s', duration: '21s', size: 14, rotate: -40, color: '#F6DCE0' },
];

export default function AmbientPetals({ reducedMotion }) {
  if (reducedMotion) return null;

  return (
    <div className="ambient-layer" aria-hidden="true">
      {PETALS.map((p) => (
        <span
          key={p.id}
          className="ambient-petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--petal-rot': `${p.rotate}deg`,
          }}
        />
      ))}

      <div className="ambient-butterfly ambient-butterfly--one">
        <ButterflySVG variant="blush" size={34} />
      </div>
      <div className="ambient-butterfly ambient-butterfly--two">
        <ButterflySVG variant="cream" size={28} />
      </div>
    </div>
  );
}
