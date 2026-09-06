import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HomeImageSlideshow = ({
  images = [],
  interval = 1900,
  alt = 'RK Hotel Experience',
  className = '',
  overlayGradient = 'from-stone-950/80 via-stone-950/20 to-transparent',
  showControls = true,
  showBadge = false,
  badgeText = '',
  showCounter = true,
  showDots = true,
  aspectRatioClass = 'h-full w-full'
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const validImages = images && images.length > 0 ? images : [
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80'
  ];

  useEffect(() => {
    if (validImages.length <= 1) return;
    if (currentIndex >= validImages.length) {
      setCurrentIndex(0);
    }
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validImages.length);
    }, interval || 1900);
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
    <div className={`relative overflow-hidden bg-stone-950 select-none ${aspectRatioClass} ${className}`}>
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
            loading={idx < 2 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {overlayGradient && (
        <div className={`absolute inset-0 bg-gradient-to-t ${overlayGradient} z-20 pointer-events-none`} />
      )}

      {showBadge && badgeText && (
        <div className="absolute top-3 left-3 z-30 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-stone-900/90 backdrop-blur-md border border-amber-400/50 text-amber-300 text-[11px] font-bold tracking-wide shadow-lg">
            {badgeText}
          </span>
        </div>
      )}

      {showCounter && validImages.length > 1 && (
        <div className="absolute top-3 right-3 z-30 flex items-center gap-1 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20 text-[10px] text-white font-medium shadow-lg">
          <span>{currentIndex + 1} / {validImages.length}</span>
        </div>
      )}

      {showControls && validImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-black/60 hover:bg-amber-600 text-white flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer shadow-lg hover:scale-110"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-7 h-7 rounded-full bg-black/60 hover:bg-amber-600 text-white flex items-center justify-center transition-all backdrop-blur-sm cursor-pointer shadow-lg hover:scale-110"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </>
      )}

      {showDots && validImages.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 max-w-[85%] overflow-x-auto py-1 px-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 scrollbar-none">
          {validImages.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={(e) => goToSlide(dotIdx, e)}
              aria-label={`Go to photo ${dotIdx + 1}`}
              className={`h-1 rounded-full transition-all cursor-pointer shrink-0 ${
                dotIdx === currentIndex
                  ? 'w-3.5 bg-amber-400 shadow-sm shadow-amber-400'
                  : 'w-1 bg-white/40 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeImageSlideshow;
