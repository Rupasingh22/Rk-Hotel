import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Heart,
  Users,
  Wifi,
  Tv,
  Coffee,
  Waves,
  Bath,
  Check,
  ArrowRight,
  Maximize2,
  Sparkles,
  Star
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import { bachelorHome20, coupleHome20, familyHome20 } from './homeImagesData';

const roomCategories = [
  {
    id: 'batchelor',
    categoryName: 'Bachelor Rooms & Lofts',
    tagline: 'High-energy, ultra-modern living for solo adventurers & friend getaways',
    basePrice: 180,
    rating: 4.9,
    reviews: '890+ reviews',
    size: '450 sq.ft (42 m²)',
    occupancy: '1 - 3 Persons',
    bed: '1 King or 2 Queen Beds',
    images: bachelorHome20,
    badge: '⚡ Best For Solo & Friends',
    badgeColor: 'bg-blue-600 text-white',
    path: '/category/batchelor',
    amenities: [
      '1 Gbps Ultra High-Speed Wi-Fi & Workstation',
      'Smart 4K Entertainment System with PS5/Xbox on request',
      'Private Minibar & Craft Beer Dispenser',
      'Complimentary Rooftop Bar & Nightclub VIP Entry',
      '24/7 Midnight Gourmet Room Service',
      'Soundproof Acoustics & Ambient LED Lighting'
    ],
    highlight: 'Includes Free Welcome Beer Bucket & Pool Pass'
  },
  {
    id: 'couple',
    categoryName: 'Couple Deluxe & Honeymoon Suites',
    tagline: 'Intimate romance with private jacuzzis, ocean balconies & candlelight setup',
    basePrice: 320,
    rating: 5.0,
    reviews: '1,420+ reviews',
    size: '680 sq.ft (63 m²)',
    occupancy: '2 Persons (Couples)',
    bed: '1 Royal Emperor Velvet Bed',
    images: coupleHome20,
    badge: '❤️ Most Romantic Choice',
    badgeColor: 'bg-rose-600 text-white',
    path: '/category/couple',
    amenities: [
      'Private Ocean-Facing Balcony with Jacuzzi Hydro-Tub',
      'Complimentary Sparkling Wine & Exotic Fruit Basket',
      'Daily Sunset Candlelight 4-Course Dinner on the Beach',
      'Luxury Aromatherapy Couple Spa Session (60 mins)',
      'Plush Egyptian Cotton Robes & Bvlgari Toiletries',
      'Personalized Romantic Room Flower Décor'
    ],
    highlight: 'Complimentary Sunset Cruise & Champagne'
  },
  {
    id: 'family',
    categoryName: 'Family Luxury Suites & Villas',
    tagline: 'Expansive interconnected living with kids game zones & private garden lounge',
    basePrice: 480,
    rating: 4.95,
    reviews: '1,150+ reviews',
    size: '1,200 sq.ft (111 m²)',
    occupancy: '4 - 8 Persons (Multi-Gen)',
    bed: '1 King + 2 Queen Interconnected Beds',
    images: familyHome20,
    badge: '👨‍👩‍👧‍👦 Family Adventure Paradise',
    badgeColor: 'bg-amber-600 text-white',
    path: '/category/family',
    amenities: [
      'Two Interconnected Master Bedrooms + Grand Living Salon',
      'Kids Adventure Zone with Board Games & Gaming Consoles',
      'Private Plunge Pool & Sun Deck with Safety Gates',
      'Fully Equipped Kitchenette & Dining Table for 6',
      'Complimentary Childcare & Babysitting Service (4 hrs)',
      'Free Access to Waterpark & Kids Cooking Workshops'
    ],
    highlight: 'Kids Under 10 Stay & Dine Completely Free'
  }
];

const CategorySection = ({ onOpenBookingModal }) => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredCategories =
    activeTab === 'all'
      ? roomCategories
      : roomCategories.filter((item) => item.id === activeTab);

  return (
    <section id="categories" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>Tailored For Your Travel Style</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Curated Suites & Rooms
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Whether traveling solo, escaping on a romantic honeymoon, or bonding with your entire family, discover custom suites crafted to perfection.
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-stone-100 border border-stone-200">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Suites (3)
            </button>
            <button
              onClick={() => setActiveTab('batchelor')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'batchelor'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <User className="w-3.5 h-3.5" /> Bachelor
            </button>
            <button
              onClick={() => setActiveTab('couple')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'couple'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Heart className="w-3.5 h-3.5" /> Couple
            </button>
            <button
              onClick={() => setActiveTab('family')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'family'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" /> Family
            </button>
          </div>
        </div>

        {/* ROOM CARDS GRID */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredCategories.map((room) => (
            <div
              key={room.id}
              className="bg-stone-50 rounded-3xl overflow-hidden border border-stone-200/90 shadow-lg hover:shadow-2xl hover:border-amber-400/80 transition-all duration-300 flex flex-col group"
            >
              {/* Image Container with Badges */}
              <div className="relative h-64 overflow-hidden">
                <HomeImageSlideshow
                  images={room.images}
                  interval={2000}
                  alt={room.categoryName}
                  showBadge={true}
                  badgeText={room.badge}
                  showCounter={true}
                  showDots={true}
                  aspectRatioClass="h-full w-full"
                />

                {/* Price Pill */}
                <div className="absolute bottom-3 right-3 z-30 pointer-events-none bg-stone-900/90 backdrop-blur-md px-3 py-1 rounded-xl border border-amber-500/30 text-right shadow-md">
                  <div className="text-[9px] text-stone-300 uppercase tracking-wider font-semibold">
                    Starting from
                  </div>
                  <div className="text-base font-bold text-amber-400">
                    ${room.basePrice}{' '}
                    <span className="text-[11px] text-stone-300 font-normal">/ nt</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="absolute bottom-3 left-3 z-30 pointer-events-none flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-white shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{room.rating}</span>
                  <span className="text-stone-400 font-normal text-[11px]">({room.reviews})</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                    {room.categoryName}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {room.tagline}
                  </p>

                  {/* Room Specs */}
                  <div className="mt-4 grid grid-cols-2 gap-2 py-3 border-y border-stone-200 text-xs text-stone-700">
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                      <span>{room.size}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-600" />
                      <span>{room.occupancy}</span>
                    </div>
                  </div>

                  {/* Amenities List */}
                  <div className="mt-4 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                      Included Luxuries:
                    </div>
                    {room.amenities.slice(0, 4).map((amenity, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlight Banner */}
                  <div className="mt-4 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{room.highlight}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 grid grid-cols-2 gap-3">
                  <Link
                    to={room.path}
                    className="py-3 px-3 text-center rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 text-xs font-bold transition-colors"
                  >
                    View Details
                  </Link>

                  <button
                    type="button"
                    onClick={() => onOpenBookingModal?.({ category: room.id, price: room.basePrice })}
                    className="py-3 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-xs font-bold shadow-md shadow-amber-600/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Book Suite</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Notice */}
        <div className="mt-12 p-4 rounded-2xl bg-stone-900 text-stone-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Need a Customized VIP or Wedding Booking?</h4>
              <p className="text-xs text-stone-400">We arrange presidential floors, private beach parties, and corporate retreats.</p>
            </div>
          </div>
          <a
            href="tel:+919876543210"
            className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-md shrink-0"
          >
            Contact VIP Concierge
          </a>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
