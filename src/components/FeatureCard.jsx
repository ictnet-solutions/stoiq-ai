import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import ImageLightbox from './ImageLightbox';

export default function FeatureCard({
  title,
  description,
  secondaryDescription,
  bullets = [],
  imageSrc,
  imageAlt,
  index = 0,
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55, delay: index * 0.12, ease: 'easeOut' }}
        whileHover={{ y: -10 }}
        className="glass-card-green rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 group"
      >
        <div>
          {/* Card Heading */}
          <h4 className="text-xl sm:text-[22px] font-heading font-semibold text-white mb-4 leading-snug group-hover:text-[#95FF69] transition-colors">
            {title}
          </h4>

          {/* Primary Description */}
          {description && (
            <p className="text-[#CBD5E1] text-sm sm:text-[15px] leading-relaxed mb-4">
              {description}
            </p>
          )}

          {/* Secondary Paragraph (e.g. Card 2) */}
          {secondaryDescription && (
            <p className="text-[#CBD5E1] text-sm sm:text-[15px] leading-relaxed mb-5">
              {secondaryDescription}
            </p>
          )}

          {/* Bullet List (e.g. Card 1 & Card 3) */}
          {bullets.length > 0 && (
            <ul className="space-y-1.5 mb-6 text-[#CBD5E1] text-sm sm:text-[15px]">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#7CFF4D] font-mono select-none">-</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Embedded Card Image at Bottom matching stoiq website image.png */}
        {imageSrc && (
          <div
            onClick={() => setLightboxOpen(true)}
            className="relative mt-auto pt-2 cursor-pointer overflow-hidden rounded-lg border border-[#7CFF4D]/40 bg-[#041214]"
          >
            <img
              src={imageSrc}
              alt={imageAlt || title}
              loading="lazy"
              className="w-full h-56 sm:h-64 object-contain bg-[#041315] p-1 transition-transform duration-500 group-hover:scale-105"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              aria-label={`Inspect ${title}`}
              className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-[#020817]/80 border border-[#7CFF4D]/40 text-[#7CFF4D] opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </motion.div>

      {imageSrc && (
        <ImageLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          src={imageSrc}
          alt={imageAlt || title}
          caption={title}
        />
      )}
    </>
  );
}

