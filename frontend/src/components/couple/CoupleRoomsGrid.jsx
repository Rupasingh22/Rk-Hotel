import React, { useState } from 'react';
import {
  Heart,
  Bed,
  Wifi,
  Wine,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Maximize2,
  Users,
  Bath,
  Coffee,
  Star
} from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import {
  deluxeRomanceRoom20,
  honeymoonSuite20,
  royalPenthouse20,
  gardenTerraceVilla20
} from './coupleImagesData';

const coupleRooms = [
  {
    id: 'deluxe-romance',
    name: 'Deluxe Romance Room',
    tag: 'Perfect First Anniversary & Date Nights',
    price: 189,
    size: '520 Sq.Ft',
    capacity: '2 Guests',
    images: deluxeRomanceRoom20,
    desc: 'Elegantly designed king suite with a deep-soak clawfoot bathtub, rose petal turndown service, and a private balcony with ocean glimpses framed by sheer drapes.',
    specs: {
      romance: 'Rose petal turndown nightly + aromatherapy bath oils + scented candles',
      sleep: 'King-size European pillowtop bed with 600-thread Egyptian cotton',
      bath: 'Clawfoot soaking tub + twin rainfall shower with chromotherapy lighting',
      extras: 'Chilled Moët champagne welcome + artisan chocolate truffles & berries'
    },
    highlights: [
      'Private balcony with ocean glimpse & outdoor seating',
      'Ambient mood lighting with dimmable chandeliers',
      'Complimentary breakfast in bed on Day 1'
    ]
  },
  {
    id: 'honeymoon-suite',
    name: 'Honeymoon Oceanview Suite',
    tag: 'Ideal for Newlyweds & Special Milestones',
    price: 329,
    size: '820 Sq.Ft',
    capacity: '2 Guests',
    images: honeymoonSuite20,
    desc: 'Floor-to-ceiling ocean panorama suite with a private heated jacuzzi on the wraparound terrace, in-suite candlelit dinner setup, and butler-delivered sunrise breakfast.',
    specs: {
      romance: 'Butler curated 7-course candlelit dinner setup + champagne tower',
      sleep: 'Emperor King bed with goose down duvet + pillow menu (14 options)',
      bath: 'Private heated outdoor jacuzzi tub + infrared steam shower',
      extras: 'In-suite spa massage table setup + fresh tropical flower arrangement'
    },
    highlights: [
      'Floor-to-ceiling panoramic ocean view windows',
      'Private heated jacuzzi on wraparound terrace',
      'Dedicated romance butler for entire stay'
    ]
  },
  {
    id: 'royal-penthouse',
    name: 'Royal Penthouse Suite',
    tag: 'Ultimate Luxury Couple Getaway',
    price: 549,
    size: '1,600 Sq.Ft',
    capacity: '2 Guests',
    images: royalPenthouse20,
    desc: 'Majestic two-story penthouse with a heated private pool, terraced sky garden, panoramic 270° ocean views, personal chef-prepared meals, and a private theatre room.',
    specs: {
      romance: 'Personal romantic chef + private pool rose petal float + fireworks booking',
      sleep: '2 master bedrooms with bespoke walk-in robes & couture vanities',
      bath: 'Private heated rooftop plunge pool + stone rain shower + Japanese soaking tub',
      extras: 'Rolls Royce airport transfer + private helicopter sunset tour (on request)'
    },
    highlights: [
      'Heated private rooftop plunge pool & sky garden terrace',
      '270° panoramic coastal views from every room',
      'Personal private chef with custom menu design'
    ]
  },
  {
    id: 'garden-terrace',
    name: 'Garden Terrace Villa',
    tag: 'Serene Nature Retreat for Couples',
    price: 279,
    size: '980 Sq.Ft',
    capacity: '2 Guests',
    images: gardenTerraceVilla20,
    desc: 'Lush private garden villa with an outdoor daybed, fresh herb garden, outdoor rainfall shower under the stars, and a cozy firepit terrace for evening wine sessions.',
    specs: {
      romance: 'Outdoor firepit setup with wine & charcuterie board + stargazing telescope',
      sleep: 'Canopy four-poster King bed with sheer silk drapes & botanical decor',
      bath: 'Outdoor rainfall shower under stars + garden soaking tub with floral water',
      extras: 'Private herb garden access + afternoon high tea & scone service on terrace'
    },
    highlights: [
      'Private lush tropical garden with outdoor daybed',
      'Outdoor stargazing deck with premium telescope',
      'Complimentary evening firepit wine & charcuterie'
    ]
  }
];

const CoupleRoomsGrid = ({ onOpenBookingModal }) => {
  const [selectedRoom, setSelectedRoom] = useState(coupleRooms[1]);
  const [activeTab, setActiveTab] = useState('romance');

  const handleBookRoom = (room) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({ roomTitle: room.name, ratePerNight: room.price, category: 'couple', badge: room.tag });
    }
  };

  return (
    <section id="couple-rooms" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Ambient Rose Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-rose-400/40 text-rose-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Heart className="w-3.5 h-3.5 fill-rose-400" />
            <span>Romantic Suite Collection</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Curated Couple Sanctuaries
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Every suite is an intimate world of its own — designed to ignite romance, celebrate milestones, and create stories that last a lifetime.
          </p>
        </div>

        {/* Room Switcher Pills */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {coupleRooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => { setSelectedRoom(room); setActiveTab('romance'); }}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                selectedRoom.id === room.id
                  ? 'bg-rose-600/30 text-white border-rose-400 shadow-lg shadow-rose-600/20 ring-2 ring-rose-400'
                  : 'bg-stone-800/60 text-stone-300 border-stone-700 hover:border-stone-600 hover:bg-stone-800'
              }`}
            >
              <div className="text-[11px] uppercase font-bold text-rose-300 line-clamp-1">{room.tag}</div>
              <div className="font-serif text-sm sm:text-base font-bold mt-1 line-clamp-1">{room.name}</div>
              <div className="text-xs text-stone-300 mt-2 flex items-center justify-between">
                <span>${room.price}/night</span>
                <span>{room.size}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Active Room Detail Card */}
        <div className="mt-8 bg-stone-850 border border-stone-700 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Image Slideshow */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto min-h-[420px] bg-stone-900">
              <CoupleImageSlideshow
                images={selectedRoom.images}
                interval={1600}
                alt={selectedRoom.name}
                showBadge={true}
                badgeText={selectedRoom.tag}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[420px]"
              />
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-rose-400" />
                  <span>{selectedRoom.size}</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-rose-400" />
                  <span>{selectedRoom.capacity}</span>
                </div>
                <div className="font-serif font-bold text-rose-300 text-sm bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                  ${selectedRoom.price} <span className="text-xs font-normal text-stone-300">/ night</span>
                </div>
              </div>
            </div>

            {/* Right: Specs */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">{selectedRoom.name}</h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">{selectedRoom.desc}</p>

                {/* Spec Tabs */}
                <div className="mt-6 border-b border-stone-700 flex gap-2 overflow-x-auto">
                  {[
                    { id: 'romance', label: 'Romance', icon: Heart },
                    { id: 'sleep', label: 'Sleep', icon: Bed },
                    { id: 'bath', label: 'Bath & Spa', icon: Bath },
                    { id: 'extras', label: 'Extras', icon: Sparkles }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`pb-2.5 px-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                          activeTab === tab.id ? 'text-rose-400 border-rose-400' : 'text-stone-400 border-transparent hover:text-stone-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Spec Content */}
                <div className="mt-4 p-4 rounded-2xl bg-stone-800 border border-stone-700">
                  <div className="text-xs text-rose-400 font-bold uppercase tracking-wider mb-1">
                    {activeTab === 'romance' && '❤️ Romance & Ambiance:'}
                    {activeTab === 'sleep' && '🛏️ Sleep Comfort:'}
                    {activeTab === 'bath' && '🛁 Bath & Spa:'}
                    {activeTab === 'extras' && '✨ Exclusive Extras:'}
                  </div>
                  <div className="text-sm text-stone-200">{selectedRoom.specs[activeTab]}</div>
                </div>

                {/* Highlights */}
                <div className="mt-5 space-y-2">
                  {selectedRoom.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
                      <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book CTA */}
              <div className="pt-4 border-t border-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">💌 Complimentary romance setup included</div>
                <button
                  type="button"
                  onClick={() => handleBookRoom(selectedRoom)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Reserve {selectedRoom.name.split(' ')[0]}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleRoomsGrid;

