import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LightboxContext, type LightboxItem } from './useLightbox';

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const isOpen = items.length > 0;

  const closeLightbox = useCallback(() => {
    setItems([]);
    setCurrentIndex(0);
  }, []);

  const openLightbox = useCallback(
    (mediaItems: LightboxItem[], startIndex = 0) => {
      if (!mediaItems.length) return;
      setItems(mediaItems);
      setCurrentIndex(
        Math.max(0, Math.min(startIndex, mediaItems.length - 1))
      );
    },
    []
  );

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && items.length > 1) goPrev();
      if (e.key === 'ArrowRight' && items.length > 1) goNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, items.length, closeLightbox, goPrev, goNext]);

  const currentItem = items[currentIndex];

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}
      <AnimatePresence>
        {isOpen && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#12100E]/95 backdrop-blur-md p-4 sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title || 'Media viewer'}
          >
            {/* Top Bar */}
            <div
              className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 sm:px-8 py-4 bg-gradient-to-b from-black/70 to-transparent"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0 pr-4">
                {currentItem.category && (
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E05A53]">
                    {currentItem.category}
                  </p>
                )}
                {currentItem.title && (
                  <h3 className="font-display text-lg sm:text-xl text-white truncate">
                    {currentItem.title}
                  </h3>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {items.length > 1 && (
                  <span className="font-mono text-xs text-white/70 tracking-wider">
                    {currentIndex + 1} / {items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close media viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-[#B93732] hover:border-[#B93732] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A53]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Navigation Arrows */}
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous media"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-[#B93732] hover:border-[#B93732] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A53]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next media"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-[#B93732] hover:border-[#B93732] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A53]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Media Content */}
            <motion.div
              key={currentItem.src + currentIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[82vh] max-w-[92vw] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {currentItem.type === 'video' ? (
                <video
                  src={currentItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[82vh] max-w-[90vw] rounded-lg shadow-2xl border border-white/10 bg-black"
                />
              ) : (
                <img
                  src={currentItem.src}
                  alt={currentItem.title || 'M.C. Interior project'}
                  className="img-enhanced max-h-[82vh] max-w-[90vw] w-auto h-auto object-contain rounded-lg shadow-2xl border border-white/10 select-none"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}
