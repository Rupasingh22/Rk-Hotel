import React, { useState, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Camera, Users, Heart, User, Grid3X3, LayoutGrid } from 'lucide-react';

/* ─────────────────────────────────────────────
   GALLERY IMAGE DATA  (12 images per subsection)
───────────────────────────────────────────── */

const galleryData = {
  bachelor: {
    label: 'Bachelor',
    accentColor: 'from-blue-600 to-indigo-700',
    accentLight: 'bg-blue-50 text-blue-700 border-blue-200',
    accentBadge: 'bg-blue-600 text-white',
    accentRing: 'ring-blue-500',
    tabColor: 'bg-blue-600 hover:bg-blue-700',
    icon: User,
    tagline: 'The Ultimate Bros Experience',
    hero: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=2000&q=85',
    subsections: [
      {
        id: 'bachelor-rooms',
        title: 'Bachelor Rooms & Suites',
        subtitle: 'Premium loft-style rooms designed for the modern traveler — think gaming rigs, smart TVs, and skyline views.',
        images: [
          { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80', caption: 'Premium Bachelor Loft Suite' },
          { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80', caption: 'Modern Bedroom with City View' },
          { url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', caption: 'Luxury King Bedroom' },
          { url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80', caption: 'Smart Room Interior' },
          { url: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=900&q=80', caption: 'Open Plan Living Space' },
          { url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80', caption: 'Gaming & Entertainment Setup' },
          { url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80', caption: 'Ocean View Studio Room' },
          { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80', caption: 'Minimalist Suite Interiors' },
          { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80', caption: 'Rooftop Pool Suite' },
          { url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80', caption: 'Chic Urban Loft Room' },
          { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80', caption: 'Private Balcony View' },
          { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80', caption: 'Executive Suite' }
        ]
      },
      {
        id: 'bachelor-lifestyle',
        title: 'Nightlife & Recreation',
        subtitle: 'Rooftop bars, live DJ nights, VIP lounges, craft beers, and poolside parties curated for the ultimate crew getaway.',
        images: [
          { url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80', caption: 'Rooftop Party Night' },
          { url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80', caption: 'Live DJ Poolside Experience' },
          { url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80', caption: 'VIP Gaming Lounge' },
          { url: 'https://images.unsplash.com/photo-1514922272887-b98ac7a3f43c?auto=format&fit=crop&w=900&q=80', caption: 'Craft Beer Bar' },
          { url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80', caption: 'Electric Night Skyline' },
          { url: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80', caption: 'Infinity Pool After Dark' },
          { url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80', caption: 'Music & Lounge Deck' },
          { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80', caption: 'Fitness & Wellness Center' },
          { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80', caption: 'Sports Lounge & Bar' },
          { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', caption: 'Private Beach Access' },
          { url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80', caption: 'Cocktail & Mixology Bar' },
          { url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80', caption: 'Cozy Chill-Out Corners' }
        ]
      }
    ]
  },

  couple: {
    label: 'Couple',
    accentColor: 'from-rose-500 to-pink-600',
    accentLight: 'bg-rose-50 text-rose-700 border-rose-200',
    accentBadge: 'bg-rose-500 text-white',
    accentRing: 'ring-rose-500',
    tabColor: 'bg-rose-500 hover:bg-rose-600',
    icon: Heart,
    tagline: 'Romance Redefined',
    hero: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=2000&q=85',
    subsections: [
      {
        id: 'couple-rooms',
        title: 'Romantic Suites & Rooms',
        subtitle: 'Lavishly appointed suites with private jacuzzis, rose petal turndown, balcony ocean views, and champagne on arrival.',
        images: [
          { url: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=80', caption: 'Honeymoon Suite' },
          { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80', caption: 'Romantic Balcony View' },
          { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80', caption: 'Private Pool Villa' },
          { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80', caption: 'Jacuzzi Sunset Suite' },
          { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80', caption: 'Oceanfront King Suite' },
          { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80', caption: 'Candlelit Bedroom Setup' },
          { url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80', caption: 'Luxury Bath Sanctuary' },
          { url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80', caption: 'Rose Petal Turndown' },
          { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80', caption: 'Panoramic Penthouse' },
          { url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80', caption: 'Private Garden Terrace' },
          { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80', caption: 'Champagne & Sunset' },
          { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80', caption: 'Infinity Couple Suite' }
        ]
      },
      {
        id: 'couple-experiences',
        title: 'Romantic Dining & Experiences',
        subtitle: 'Beachside candlelight dinners, couple spa rituals, sunset yacht cruises, and personalized honeymoon packages.',
        images: [
          { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80', caption: 'Candlelight Beachside Dinner' },
          { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80', caption: 'Couple Spa & Wellness' },
          { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', caption: 'Sunset Beach Walk' },
          { url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80', caption: 'Private Rooftop Dinner' },
          { url: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80', caption: 'Spa Aromatherapy Session' },
          { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', caption: 'Gourmet Breakfast in Bed' },
          { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', caption: 'Private Garden Dining' },
          { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80', caption: 'Infinity Pool Romance' },
          { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80', caption: 'Oceanview Terrace Dining' },
          { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80', caption: 'Wine & Dine Fine Dining' },
          { url: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?auto=format&fit=crop&w=900&q=80', caption: 'Couple Massage Retreat' },
          { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80', caption: 'Midnight Dessert Platter' }
        ]
      }
    ]
  },

  family: {
    label: 'Family',
    accentColor: 'from-amber-500 to-orange-600',
    accentLight: 'bg-amber-50 text-amber-700 border-amber-200',
    accentBadge: 'bg-amber-500 text-white',
    accentRing: 'ring-amber-500',
    tabColor: 'bg-amber-500 hover:bg-amber-600',
    icon: Users,
    tagline: 'Memories for the Whole Family',
    hero: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=2000&q=85',
    subsections: [
      {
        id: 'family-rooms',
        title: 'Family Suites & Villas',
        subtitle: 'Spacious interconnected villas and family suites with bunk rooms, play areas, kitchenettes, and private pools.',
        images: [
          { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80', caption: 'Grand Family Suite' },
          { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80', caption: 'Interconnected Family Rooms' },
          { url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80', caption: 'Kids Bunk Room' },
          { url: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80', caption: 'Private Villa with Pool' },
          { url: 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=900&q=80', caption: 'Spacious Living Area' },
          { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', caption: 'Garden View Family Cottage' },
          { url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80', caption: 'Luxury Family Bathroom' },
          { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80', caption: 'Ocean Bungalow Suite' },
          { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80', caption: 'Home-Away-From-Home Villa' },
          { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80', caption: 'Pool-Side Family Villa' },
          { url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80', caption: 'Cozy Kids Corner Room' },
          { url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80', caption: 'Penthouse Family Retreat' }
        ]
      },
      {
        id: 'family-activities',
        title: 'Family Activities & Amenities',
        subtitle: 'Waterpark thrills, kids clubs, family BBQ nights, outdoor adventure sports, and interactive dining experiences.',
        images: [
          { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80', caption: 'Kids Waterpark & Slides' },
          { url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80', caption: 'Family Yoga on the Beach' },
          { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', caption: 'Beach Adventure Fun' },
          { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80', caption: 'Pool Party for Families' },
          { url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80', caption: 'Family BBQ Night Dinner' },
          { url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80', caption: 'Kids Cooking Workshop' },
          { url: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=900&q=80', caption: 'Outdoor Nature Hike' },
          { url: 'https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&w=900&q=80', caption: 'Sunrise Boat Cruise' },
          { url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80', caption: 'Family Buffet Brunch' },
          { url: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80', caption: 'Sunset Bonfire on Beach' },
          { url: 'https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=900&q=80', caption: 'Kids Club & Crafts' },
          { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80', caption: 'Rooftop Family Movie Night' }
        ]
      }
    ]
  }
};

/* ─────────────────────────────────────────────
   LIGHTBOX COMPONENT
───────────────────────────────────────────── */
const Lightbox = ({ images, startIndex, onClose }) => {
  const [current, setCurrent] = useState(startIndex);

  const goPrev = useCallback((e) => {
    e.stopPropagation();
    setCurrent((p) => (p - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback((e) => {
    e.stopPropagation();
    setCurrent((p) => (p + 1) % images.length);
  }, [images.length]);

  React.useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setCurrent((p) => (p - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') setCurrent((p) => (p + 1) % images.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [images.length, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all border border-white/20 backdrop-blur-sm"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium">
        {current + 1} / {images.length}
      </div>

      {/* Main Image */}
      <div
        className="relative max-w-5xl w-full mx-4 md:mx-10 flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl max-h-[75vh] flex items-center justify-center bg-stone-950">
          <img
            src={images[current].url}
            alt={images[current].caption}
            className="max-h-[75vh] w-full object-contain"
          />
        </div>
        {/* Caption */}
        <div className="mt-4 text-center">
          <p className="text-white/90 text-sm font-medium">{images[current].caption}</p>
        </div>
      </div>

      {/* Prev / Next */}
      <button
        onClick={goPrev}
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all border border-white/20 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-all border border-white/20 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Thumbnail Strip */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 overflow-x-auto max-w-[90vw] px-2 py-1.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={(e) => { e.stopPropagation(); setCurrent(idx); }}
            className={`shrink-0 w-12 h-9 rounded-lg overflow-hidden border-2 transition-all ${idx === current ? 'border-white opacity-100 scale-105' : 'border-transparent opacity-50 hover:opacity-80'}`}
          >
            <img src={img.url} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   GALLERY GRID COMPONENT
───────────────────────────────────────────── */
const GalleryGrid = ({ images, onImageClick, layout = 'masonry' }) => {
  if (layout === 'masonry') {
    // Masonry-style: first image big, rest normal
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {images.map((img, idx) => (
          <div
            key={idx}
            onClick={() => onImageClick(idx)}
            className={`group relative overflow-hidden rounded-xl cursor-pointer bg-stone-200 ${idx === 0 ? 'col-span-2 row-span-2' : ''} ${idx === 5 ? 'col-span-2' : ''}`}
            style={{ aspectRatio: (idx === 0 || idx === 5) ? '16/9' : '4/3' }}
          >
            <img
              src={img.url}
              alt={img.caption}
              loading={idx < 4 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center mb-2">
                <ZoomIn className="w-5 h-5 text-white" />
              </div>
              <p className="text-white text-xs font-medium text-center px-2 line-clamp-1 drop-shadow">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Grid layout — uniform
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {images.map((img, idx) => (
        <div
          key={idx}
          onClick={() => onImageClick(idx)}
          className="group relative overflow-hidden rounded-xl cursor-pointer bg-stone-200"
          style={{ aspectRatio: '4/3' }}
        >
          <img
            src={img.url}
            alt={img.caption}
            loading={idx < 8 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center mb-2">
              <ZoomIn className="w-5 h-5 text-white" />
            </div>
            <p className="text-white text-xs font-medium text-center px-2 line-clamp-1 drop-shadow">{img.caption}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ─────────────────────────────────────────────
   MAIN GALLERY PAGE
───────────────────────────────────────────── */
const Gellary = () => {
  const [activeTab, setActiveTab] = useState('bachelor');
  const [layout, setLayout] = useState('masonry');
  const [lightbox, setLightbox] = useState(null); // { images, startIndex }

  const openLightbox = (images, startIndex) => setLightbox({ images, startIndex });
  const closeLightbox = () => setLightbox(null);

  const section = galleryData[activeTab];
  const SectionIcon = section.icon;

  return (
    <div className="min-h-screen bg-stone-950 text-white">

      {/* ── HERO BANNER ── */}
      <div className="relative h-[50vh] min-h-[340px] overflow-hidden">
        <img
          src={section.hero}
          alt={section.label}
          className="w-full h-full object-cover object-center transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/30 to-stone-950" />

        {/* Centered Hero Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-4">
            <Camera className="w-3.5 h-3.5" />
            <span>Photo Gallery</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-xl">
            RK-Hotel Gallery
          </h1>
          <p className="mt-3 text-stone-300 text-base sm:text-lg max-w-xl font-light">
            Explore every corner of luxury — from intimate suites to grand experiences.
          </p>
        </div>
      </div>

      {/* ── STICKY TAB BAR ── */}
      <div className="sticky top-0 z-50 bg-stone-900/95 backdrop-blur-xl border-b border-stone-700/60 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-3">

            {/* Category Tabs */}
            <div className="flex items-center gap-1 sm:gap-2">
              {Object.entries(galleryData).map(([key, cat]) => {
                const Icon = cat.icon;
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? `bg-gradient-to-r ${cat.accentColor} text-white shadow-lg`
                        : 'text-stone-400 hover:text-white hover:bg-stone-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Layout Toggle */}
            <div className="flex items-center gap-1 bg-stone-800 rounded-lg p-1">
              <button
                onClick={() => setLayout('masonry')}
                className={`p-2 rounded-md transition-all ${layout === 'masonry' ? 'bg-stone-600 text-white' : 'text-stone-400 hover:text-white'}`}
                title="Masonry Layout"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLayout('grid')}
                className={`p-2 rounded-md transition-all ${layout === 'grid' ? 'bg-stone-600 text-white' : 'text-stone-400 hover:text-white'}`}
                title="Grid Layout"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION HERO STRIP ── */}
      <div className={`bg-gradient-to-r ${section.accentColor} py-8 px-4`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
              <SectionIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-white/80 text-xs font-bold uppercase tracking-widest">{section.label} Experience</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">{section.tagline}</h2>
            </div>
          </div>
          <div className="text-white/80 text-sm font-medium bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
            {section.subsections[0].images.length + section.subsections[1].images.length} Photos
          </div>
        </div>
      </div>

      {/* ── SUBSECTIONS ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
        {section.subsections.map((sub, subIdx) => (
          <div key={sub.id} id={sub.id}>

            {/* Subsection Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${section.accentBadge}`}>
                    0{subIdx + 1}
                  </span>
                  <span className="text-stone-500 text-xs font-medium uppercase tracking-wider">Gallery</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">{sub.title}</h3>
                <p className="mt-2 text-stone-400 text-sm sm:text-base max-w-2xl leading-relaxed">{sub.subtitle}</p>
              </div>
              <div className="text-stone-500 text-sm font-medium shrink-0">
                {sub.images.length} photos
              </div>
            </div>

            {/* Divider */}
            <div className={`h-px w-full bg-gradient-to-r ${section.accentColor} opacity-30 mb-8`} />

            {/* Gallery Grid */}
            <GalleryGrid
              images={sub.images}
              onImageClick={(idx) => openLightbox(sub.images, idx)}
              layout={layout}
            />

            {/* View All Strip */}
            <div className="mt-6 flex items-center justify-center">
              <button
                onClick={() => openLightbox(sub.images, 0)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${section.accentColor} hover:opacity-90 transition-all shadow-lg`}
              >
                <ZoomIn className="w-4 h-4" />
                View All {sub.images.length} Photos in Slideshow
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── CROSS-CATEGORY TEASER ── */}
      <div className="bg-stone-900 border-t border-stone-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">Explore Other Categories</h3>
            <p className="mt-2 text-stone-400 text-sm">Switch to another experience to see more galleries</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {Object.entries(galleryData).map(([key, cat]) => {
              const Icon = cat.icon;
              const isActive = key === activeTab;
              if (isActive) return null;
              return (
                <button
                  key={key}
                  onClick={() => { setActiveTab(key); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="group relative rounded-2xl overflow-hidden border border-stone-700 hover:border-stone-500 transition-all shadow-xl text-left"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={cat.hero}
                      alt={cat.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${cat.accentColor} opacity-40`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center mb-2">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="font-serif text-xl font-bold text-white">{cat.label}</p>
                      <p className="text-white/70 text-xs mt-1">{cat.tagline}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          startIndex={lightbox.startIndex}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
};

export default Gellary;
