import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Sparkles, Camera, ArrowRight } from 'lucide-react';
import { soundManager } from '../utils/audio';

const GALLERY_ITEMS = [
  {
    id: 1,
    image: '/images/christian_wedding.jpg',
    category: 'Oceanfront Christian Ceremony',
    desc: 'White floral arch with ivory orchids, banyan tree chandeliers, and golden sunset seaside aisle.'
  },
  {
    id: 2,
    image: '/images/birthday_gala.jpg',
    category: 'Milestone Birthday Gala',
    desc: 'Golden geometric arches, crystal champagne towers, and high-society glasshouse party styling.'
  },
  {
    id: 3,
    image: '/images/corporate_gala.jpg',
    category: 'Enterprise Leadership Summit',
    desc: 'Curved 8K LED staging, custom gold jali backdrops, and black-tie awards banquet production.'
  },
  {
    id: 4,
    image: '/images/royal_mandap.jpg',
    category: 'Vedic Water Mandap',
    desc: 'Carved golden pillars wrapped in fresh marigolds over tranquil reflecting waters.'
  },
  {
    id: 5,
    image: '/images/sangeet_night.jpg',
    category: 'Sangeet Musical Night',
    desc: 'Cascading floral ceiling, crystal chandeliers, and custom royal dance floor.'
  },
  {
    id: 6,
    image: '/images/haldi_ceremony.jpg',
    category: 'Courtyard Haldi Carnival',
    desc: 'Sunlit marigold petal shower with antique brass urulis and festive yellow silks.'
  },
  {
    id: 7,
    image: '/images/mehendi_carnival.jpg',
    category: 'Sundowner Mehendi',
    desc: 'Artisanal jhoola floral swings, velvet shamianas, and live folk music.'
  },
  {
    id: 8,
    image: '/images/hero_palace_full.jpg',
    category: 'Royal Lakefront Wedding',
    desc: 'Grand palace illumination with ten thousand candles and celebratory night fireworks.'
  },
  {
    id: 9,
    image: '/images/royal_dining.jpg',
    category: 'Royal Dastarkhwan Banquet',
    desc: 'Candlelit sit-down feast presented on artisanal Ayurvedic brass dinnerware.'
  }
];

export default function MovingGallery({ onOpenConcierge }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef(null);
  const pauseTimeoutRef = useRef(null);

  // Manual scroll with auto-pause to prevent jitter
  const scroll = (direction) => {
    soundManager.playTempleChime();
    setIsPaused(true);
    
    // Clear existing pause timer
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }

    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }

    // Resume auto-scroll after 3 seconds of inactivity
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 3000);
  };

  // Continuous auto-scroll loop
  useEffect(() => {
    let animationFrameId;
    const container = scrollContainerRef.current;
    if (!container) return;

    const autoScroll = () => {
      if (!isPaused && container) {
        container.scrollLeft += 1.0;
        // Seamless loop
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    animationFrameId = requestAnimationFrame(autoScroll);
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, [isPaused]);

  // Duplicated items for smooth loop
  const duplicatedItems = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

  const handleOpenPhoto = (indexInList) => {
    soundManager.playTempleChime();
    setSelectedIndex(indexInList % GALLERY_ITEMS.length);
  };

  const handlePrevPhoto = (e) => {
    e.stopPropagation();
    soundManager.playTempleChime();
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : GALLERY_ITEMS.length - 1));
  };

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    soundManager.playTempleChime();
    setSelectedIndex((prev) => (prev < GALLERY_ITEMS.length - 1 ? prev + 1 : 0));
  };

  const activePhoto = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="py-24 bg-onyx-950 relative overflow-hidden">
      
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-gold-600/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-10">
        
        {/* Section Header with Working Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 mb-3">
              <Camera className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold-300 font-semibold">
                Visual Showcase Stream
              </span>
            </div>
            <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-sandstone-50 tracking-tight">
              Living Chronicles in Motion
            </h2>
            <p className="text-sandstone-300 text-base mt-2">
              Glide through our versatile celebrations in one frame: Royal Indian weddings, Christian ceremonies, high-society birthday galas, and corporate summits.
            </p>
          </div>

          {/* Left / Right Arrow Controls */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full bg-onyx-900 border border-gold-500/40 text-sandstone-100 hover:text-gold-300 hover:border-gold-300 hover:bg-onyx-850 hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 shadow-gold-sm cursor-pointer z-30"
              title="Previous Slide"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 text-gold-400" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full bg-onyx-900 border border-gold-500/40 text-sandstone-100 hover:text-gold-300 hover:border-gold-300 hover:bg-onyx-850 hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 shadow-gold-sm cursor-pointer z-30"
              title="Next Slide"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 text-gold-400" />
            </button>
          </div>
        </div>

      </div>

      {/* Full-Frame Moving Slide Track */}
      <div 
        className="w-full relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left & Right Gradient Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-onyx-950 via-onyx-950/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-onyx-950 via-onyx-950/80 to-transparent z-20 pointer-events-none" />

        {/* Moving Strip */}
        <div 
          ref={scrollContainerRef}
          className="flex space-x-6 overflow-x-hidden py-4 px-6 select-none cursor-pointer"
          style={{ scrollBehavior: 'smooth' }}
        >
          {duplicatedItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={() => handleOpenPhoto(index)}
              className="group relative flex-shrink-0 w-[300px] sm:w-[380px] md:w-[440px] aspect-[16/11] rounded-2xl overflow-hidden border border-gold-500/25 bg-onyx-900 shadow-royal-card transition-all duration-500 hover:border-gold-400 hover:shadow-gold-glow hover:-translate-y-1.5 cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.category}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-onyx-950/90 via-onyx-950/20 to-transparent group-hover:via-onyx-950/10 transition-all duration-300 pointer-events-none" />

              {/* Tag Pill */}
              <div className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-onyx-950/85 backdrop-blur-md border border-gold-500/35 text-[10px] uppercase tracking-wider font-semibold text-gold-300 shadow-sm pointer-events-none">
                {item.category}
              </div>

              {/* Zoom Trigger Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenPhoto(index);
                }}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-onyx-950/85 backdrop-blur-md border border-gold-500/40 text-sandstone-200 hover:text-gold-300 hover:border-gold-300 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-md hover:scale-110"
                title="Expand Full Photo"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>

              {/* Bottom Subtle Category Title */}
              <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
                <p className="font-cinzel text-base sm:text-lg font-bold text-sandstone-100 group-hover:text-gold-200 transition-colors">
                  {item.category}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal on Photo Click */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-onyx-950/90 backdrop-blur-2xl animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-onyx-900 border border-gold-500/40 rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-onyx-950/85 text-sandstone-200 hover:text-white flex items-center justify-center border border-gold-500/40 transition-colors cursor-pointer hover:border-gold-300"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Photo Preview with Prev / Next Navigation */}
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-gold-500/30">
              <img
                src={activePhoto.image}
                alt={activePhoto.category}
                className="w-full h-full object-cover"
              />

              {/* Lightbox Left Arrow */}
              <button
                onClick={handlePrevPhoto}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-onyx-950/80 border border-gold-500/40 text-gold-300 hover:bg-onyx-900 hover:scale-110 flex items-center justify-center transition-all cursor-pointer shadow-lg"
                title="Previous Image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Lightbox Right Arrow */}
              <button
                onClick={handleNextPhoto}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-onyx-950/80 border border-gold-500/40 text-gold-300 hover:bg-onyx-900 hover:scale-110 flex items-center justify-center transition-all cursor-pointer shadow-lg"
                title="Next Image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Footer Content */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                  JJ Events Signature Portfolio
                </span>
                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-sandstone-50 mt-0.5">
                  {activePhoto.category}
                </h3>
                <p className="text-xs sm:text-sm text-sandstone-300 mt-1">
                  {activePhoto.desc}
                </p>
              </div>

              <button
                onClick={() => {
                  const themeName = activePhoto.category;
                  setSelectedIndex(null);
                  onOpenConcierge({ eventType: themeName });
                }}
                className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-onyx-950 hover:bg-gold-400 transition-colors shrink-0 shadow-gold-sm cursor-pointer"
              >
                Inquire For This Theme
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
