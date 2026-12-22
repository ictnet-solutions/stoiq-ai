import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

export default function ImageLightbox({ isOpen, onClose, src, alt, caption }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020817]/90 backdrop-blur-xl p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-6xl w-full rounded-2xl border border-[#7CFF4D]/50 bg-[#071528] p-2 md:p-4 shadow-neon-strong"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-[#7CFF4D]/20 mb-2">
              <div className="flex items-center gap-2 text-xs md:text-sm font-mono text-[#7CFF4D]">
                <ZoomIn className="w-4 h-4" />
                <span>{caption || alt || 'Stoiq Platform View'}</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-[#0B1220] text-[#94A3B8] hover:text-white hover:border-[#7CFF4D] border border-white/10 transition-colors"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto max-h-[82vh] rounded-xl bg-[#020817] flex items-center justify-center">
              <img
                src={src}
                alt={alt || 'Stoiq Platform Preview'}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

