import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const ImageSlideshow = ({
  images = [],
  interval = 1000,
  alt = 'Luxury Hotel Showcase',
  className = '',
  overlayGradient = 'from-stone-950/80 via-stone-950/20 to-transparent',
  showControls = true,
  showBadge = true,
  badgeText = '',
  aspectRatioClass = 'h-full w-full'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Safety fallback if no images provided
  const validImages = images && images.length > 0 ? images : [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
  ];

  // Automatic slideshow timer - changes every 1 second (1000ms)
  useEffect(() => {
    if (validImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validImages.length);
    }, interval || 1000);

    return () => clearInterval(timer);
  }, [validImages.length, interval]);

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
      className={`relative overflow-hidden bg-stone-900 select-none ${aspectRatioClass} ${className}`}
    >
      {/* Images container with fast, smooth 400ms cross-fade for 1-second interval */}
      {validImages.map((imgUrl, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={imgUrl}
            alt={`${alt} photo ${idx + 1}`}
            className="w-full h-full object-cover object-center"
            loading={idx < 4 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      {overlayGradient && (
        <div className={`absolute inset-0 bg-gradient-to-t ${overlayGradient} z-20 pointer-events-none`} />
      )}

      {/* Badge if specified */}
      {showBadge && badgeText && (
        <div className="absolute top-4 left-4 z-30 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-stone-900/85 backdrop-blur-md border border-amber-500/50 text-amber-400 text-xs font-bold tracking-wide shadow-md">
            {badgeText}
          </span>
        </div>
      )}

      {/* Slide Counter & Live 1-Second Auto-Change Indicator */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 text-[11px] text-white font-medium">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <span>{currentIndex + 1} / {validImages.length}</span>
      </div>

      {/* Navigation Arrows */}
      {showControls && validImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-black/50 hover:bg-amber-600 text-white flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer shadow-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-black/50 hover:bg-amber-600 text-white flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer shadow-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Interactive Micro-Dots Indicators */}
      {validImages.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 max-w-[90%] overflow-x-auto py-1 px-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 scrollbar-none">
          {validImages.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={(e) => goToSlide(dotIdx, e)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer shrink-0 ${
                dotIdx === currentIndex
                  ? 'w-4 bg-amber-400'
                  : 'w-1 bg-white/40 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageSlideshow;
