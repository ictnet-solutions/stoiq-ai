import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import ImageLightbox from './ImageLightbox';

export default function AnimatedScreenshot({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
  children,
  badgeText,
  enableTilt = true,
  maxWidth = 'max-w-5xl',
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -3.5;
    const rotateY = ((x - centerX) / centerX) * 3.5;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformPerspective: 1200,
          rotateX: rotate.x,
          rotateY: rotate.y,
        }}
        className={`group relative mx-auto w-full ${maxWidth} rounded-2xl p-[1.5px] bg-gradient-to-b from-[#7CFF4D]/50 via-[#7CFF4D]/20 to-[#00D4FF]/25 shadow-neon transition-shadow duration-300 hover:shadow-neon-strong ${className}`}
      >
        {/* Ambient Neon Backglow */}
        <div
          className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl opacity-35 blur-2xl transition-opacity duration-500 group-hover:opacity-65"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgba(124,255,77,0.32), rgba(0,212,255,0.12), transparent 75%)',
          }}
        />

        <div className="relative overflow-hidden rounded-[15px] bg-[#050C1A] border border-[#7CFF4D]/25">
          {/* Top Subtle Command Bar Accent */}
          {badgeText && (
            <div className="flex items-center justify-between px-4 py-2 bg-[#071528]/90 border-b border-[#7CFF4D]/20 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-[#7CFF4D] animate-pulse" />
                <span className="text-[#95FF69] tracking-wide uppercase">
                  {badgeText}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="flex items-center gap-1.5 text-[#94A3B8] hover:text-[#7CFF4D] transition-colors"
                title="Expand Full View"
              >
                <span>Inspect</span>
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Main Platform Screenshot */}
          <div
            className="relative cursor-pointer overflow-hidden"
            onClick={() => setLightboxOpen(true)}
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={`w-full h-auto block transition-transform duration-500 group-hover:scale-[1.012] ${imgClassName}`}
            />

            {/* Optional Custom Overlay Children (e.g., Scale with Confidence glass overlay) */}
            {children}

            {/* Hover Expand Button when no top bar */}
            {!badgeText && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                aria-label={`Expand ${alt}`}
                className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-lg bg-[#020817]/80 backdrop-blur-md border border-[#7CFF4D]/40 px-2.5 py-1.5 text-xs font-mono text-[#7CFF4D] opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-[#071528]"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Expand</span>
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <ImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={src}
        alt={alt}
        caption={caption || alt}
      />
    </>
  );
}

