import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';

const BachelorImageSlideshow = ({
  images = [],
  interval = 1400,
  alt = 'Bachelor Experience',
  className = '',
  overlayGradient = 'from-stone-950/90 via-stone-950/25 to-transparent',
  showControls = true,
  showBadge = false,
  badgeText = '',
  showCounter = true,
  showDots = true,
  aspectRatioClass = 'h-full w-full'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fallback if empty
  const validImages = images && images.length > 0 ? images : [
    'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=80'
  ];

  // Auto-advancing slideshow timer
  useEffect(() => {
    if (validImages.length <= 1) return;

    // Reset index if images change and current index is out of bounds
    if (currentIndex >= validImages.length) {
      setCurrentIndex(0);
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validImages.length);
    }, interval || 1400);

    return () => clearInterval(timer);
  }, [validImages, interval, currentIndex]);

  const goToNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % validImages.length);
  };

  const goToPrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  const goToSlide = (idx, e) => {
    if (e) e.stopPropagation();
    setCurrentIndex(idx);
  };

  return (
    <div
      className={`relative overflow-hidden bg-stone-950 select-none ${aspectRatioClass} ${className}`}
    >
      {/* 20 Images with smooth cross-fade */}
      {validImages.map((imgUrl, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={imgUrl}
            alt={`${alt} photo ${idx + 1}`}
            className="w-full h-full object-cover object-center"
            loading={idx < 3 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Dark Luxury Overlay Gradient */}
      {overlayGradient && (
        <div
          className={`absolute inset-0 bg-gradient-to-t ${overlayGradient} z-20 pointer-events-none`}
        />
      )}

      {/* Tag Badge */}
      {showBadge && badgeText && (
        <div className="absolute top-4 left-4 z-30 pointer-events-none">
          <span className="px-3.5 py-1 rounded-full bg-stone-900/90 backdrop-blur-md border border-amber-500/50 text-amber-400 text-xs font-bold tracking-wide shadow-lg">
            {badgeText}
          </span>
        </div>
      )}

      {/* Live 20-Photo Auto-Changing Indicator */}
      {showCounter && validImages.length > 1 && (
        <div className="absolute top-4 right-4 z-30 flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30 text-[11px] text-amber-300 font-semibold shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span>{currentIndex + 1} / {validImages.length} photos</span>
        </div>
      )}

      {/* Left/Right Navigation Arrows */}
      {showControls && validImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous image"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/60 hover:bg-amber-600 text-white flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer shadow-lg hover:scale-110"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next image"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-black/60 hover:bg-amber-600 text-white flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer shadow-lg hover:scale-110"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Interactive Micro Dots (20 indicators) */}
      {showDots && validImages.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 max-w-[85%] overflow-x-auto py-1 px-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 scrollbar-none">
          {validImages.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={(e) => goToSlide(dotIdx, e)}
              aria-label={`Go to image ${dotIdx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
                dotIdx === currentIndex
                  ? 'w-4 bg-amber-400 shadow-sm shadow-amber-400'
                  : 'w-1 bg-white/35 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BachelorImageSlideshow;
