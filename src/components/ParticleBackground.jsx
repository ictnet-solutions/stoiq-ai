import React from 'react';
import { motion } from 'framer-motion';

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 96}%`,
  top: `${(i * 29 + 11) % 94}%`,
  size: (i % 3) + 2,
  duration: 6 + (i % 7) * 1.5,
  delay: (i % 5) * 0.7,
  isCyan: i % 4 === 0,
}));

export default function ParticleBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Command Center Grid Overlay */}
      <div className="absolute inset-0 command-grid-bg opacity-55" />

      {/* Ambient Top & Center Radial Glows */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] rounded-full blur-[150px] opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(124,255,77,0.35) 0%, rgba(0,212,255,0.12) 55%, transparent 80%)',
        }}
      />
      <div
        className="absolute top-[38%] -left-40 w-[500px] h-[500px] rounded-full blur-[160px] opacity-10"
        style={{
          background: 'radial-gradient(circle, #7CFF4D 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[68%] -right-40 w-[550px] h-[550px] rounded-full blur-[160px] opacity-10"
        style={{
          background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)',
        }}
      />

      {/* Floating Neural Particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.isCyan ? '#00D4FF' : '#7CFF4D',
            boxShadow: p.isCyan
              ? '0 0 10px rgba(0, 212, 255, 0.8)'
              : '0 0 10px rgba(124, 255, 77, 0.8)',
          }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.15, 0.65, 0.15],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

