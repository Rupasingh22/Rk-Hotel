import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Users,
  User,
  Check,
  ArrowRight,
  Maximize2,
  Sparkles,
  Utensils,
  Gift,
  ShieldCheck,
  Star,
  Layers,
  Table,
  Coffee,
  Tv,
  Wifi,
  Waves,
  Gamepad2,
  Baby,
  Clock,
  Tag
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import { bachelorHome20, coupleHome20, familyHome20 } from './homeImagesData';

const categoriesPricing = [
  {
    id: 'batchelor',
    categoryKey: 'batchelor',
    name: 'Bachelor Rooms & Lofts',
    subtitle: 'High-Tech Haven for Solo Travelers & Friend Squads',
    startingPrice: 180,
    rating: 4.9,
    reviews: '890+ reviews',
    badge: '⚡ High-Tech & Social',
    accentColor: 'from-amber-500 to-orange-600',
    borderColor: 'border-amber-400/40',
    tagBg: 'bg-amber-500/10 text-amber-700 border-amber-300',
    buttonColor: 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-amber-500/25',
    path: '/category/batchelor',
    images: bachelorHome20,
    specs: {
      size: '450 – 550 Sq.Ft (42 – 51 m²)',
      occupancy: '1 – 3 Adults (Solo or Friend Squads)',
      bedType: '1 Emperor King or Twin XL Beds with Memory Foam',
      view: 'City Skyline or Poolside Sunset Panorama'
    },
    facilities: [
      '1 Gbps Symmetric Fiber Wi-Fi with Zero Latency',
      '75" 4K OLED Smart TV with PS5 / Xbox on request',
      'Private Minibar restocked daily with craft beers & sodas',
      'Rooftop DJ Party Lounge VIP fast-track entry',
      '24/7 Iron Temple Fitness Center & Cold Plunge access',
      'Soundproof acoustic wall isolation & dimmable LED mood lights'
    ],
    includedServices: [
      'Express mobile check-in & late checkout (subject to availability)',
      'Complimentary welcome craft beer bucket & bar snack platter',
      'Daily laundry & shirt pressing service (up to 3 items)',
      '24/7 Party Concierge & group transport coordination'
    ],
    mealOptions: {
      plan: 'Craft Pub & Breakfast Passes Available',
      details: 'Full breakfast buffet at The Grand Coral (+$30/day), 24/7 midnight burger & pizza room delivery, and rooftop taco bar.'
    },
    specialPackage: {
      title: 'Squad Weekend Breakaway Pack',
      tag: 'Save 20%',
      desc: 'Book 3+ nights for a squad: get complimentary VIP booth at the Rooftop DJ Lounge, $100 F&B credit, and round-trip airport transport.'
    }
  },
  {
    id: 'couple',
    categoryKey: 'couple',
    name: 'Couple Deluxe & Romantic Suites',
    subtitle: 'Intimate Oceanfront Sanctuary Crafted for Two',
    startingPrice: 280,
    rating: 5.0,
    reviews: '1,420+ reviews',
    badge: '❤️ Most Romantic Choice',
    accentColor: 'from-rose-500 to-pink-600',
    borderColor: 'border-rose-400/50',
    tagBg: 'bg-rose-500/10 text-rose-700 border-rose-300',
    buttonColor: 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-rose-500/25',
    path: '/category/couple',
    images: coupleHome20,
    popular: true,
    specs: {
      size: '620 – 850 Sq.Ft (58 – 79 m²)',
      occupancy: 'Strictly 2 Adults (Couples / Honeymooners)',
      bedType: 'European Royal King Bed with 600-Thread Cotton',
      view: 'Panoramic Oceanfront & Sunset Horizon'
    },
    facilities: [
      'Private Balcony with Heated Outdoor Jacuzzi Hydro-Tub',
      'Clawfoot deep-soaking bathtub + twin rainfall showers',
      'Dimmable chandelier lighting & aromatherapy scent diffuser',
      'Acoustic vinyl record player with curated vintage albums',
      'Adults-Only Heated Infinity Pool & Starlight Sunken Bar access',
      'Couples Spa & Hydrotherapy Sanctuary VIP booking priority'
    ],
    includedServices: [
      'Nightly fresh red rose petal pathway & bed turndown service',
      'Chilled French Moët & Chandon Champagne & chocolate truffles on arrival',
      'Complimentary Gourmet Champagne Breakfast-in-Bed on Day 1',
      'Dedicated 24/7 Romance Butler for surprise & proposal planning'
    ],
    mealOptions: {
      plan: 'Candlelit Fine Dining & Half-Board Plans',
      details: '7-course romantic tasting dinner at Aurora Oceanview, sunset cocktails at Cabana Bar, and butler-delivered in-suite dinners.'
    },
    specialPackage: {
      title: 'Honeymoon & Anniversary Immersion',
      tag: 'Complimentary Perks',
      desc: 'Stay 4+ nights: Receive a complimentary private sunset catamaran yacht charter, 60-minute couples massage, and guaranteed 3 PM late checkout.'
    }
  },
  {
    id: 'family',
    categoryKey: 'family',
    name: 'Family Luxury Suites & Villas',
    subtitle: 'Expansive Multi-Generational Stays with Waterpark Access',
    startingPrice: 380,
    rating: 4.9,
    reviews: '1,150+ reviews',
    badge: '🌴 Best for Multi-Gen & Kids',
    accentColor: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-400/50',
    tagBg: 'bg-emerald-500/10 text-emerald-700 border-emerald-300',
    buttonColor: 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-emerald-500/25',
    path: '/category/family',
    images: familyHome20,
    specs: {
      size: '920 – 1,800 Sq.Ft (85 – 167 m²)',
      occupancy: '4 – 8 Guests (2-3 Adults + 2-5 Children)',
      bedType: '1 Emperor Master King + Built-in Bunk Beds or 2 Queens',
      view: 'Tropical Gardens, Ocean Horizon & Splash Park'
    },
    facilities: [
      'Acoustic soundproof interconnecting double privacy doors',
      'Kids Wonderland timber bunk beds with slide & play cubby',
      'Unlimited VIP access to Pirate Cove Splash Waterpark (4 slides)',
      'Teen Gaming Lounge (PS5, 4-Player Switch, Cosmic Glow Bowling)',
      'Quiet Parent Executive Co-Working Pods with 1 Gbps Fiber WiFi',
      'Private gated heated splash pool or child-safe enclosed lawn'
    ],
    includedServices: [
      'Complimentary Stokke wooden cribs, Bugaboo strollers & bottle warmers',
      'Daily access to supervised Kids Adventure Club (ages 2 – 12)',
      '24/7 on-call accredited pediatric medical consultation service',
      'Certified babysitting service available (free 3-hour trial on 4+ nights)'
    ],
    mealOptions: {
      plan: 'All-Inclusive Ultra & Half-Board Family Plans',
      details: 'Kids under 6 eat 100% free; 8 live buffet stations at The Grand Coral, 18-flavor Italian gelato bar, and daily family beach BBQ feasts.'
    },
    specialPackage: {
      title: 'Ultimate Family Holiday Bundle',
      tag: 'Kids Eat Free',
      desc: 'Stay 4+ nights: Kids under 12 stay and eat free, receive $100 arcade game credits, and complimentary glass-bottom boat dolphin safari tickets.'
    }
  }
];

const RoomPricingComparison = ({ onOpenBookingModal }) => {
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [billingCycle, setBillingCycle] = useState('nightly'); // 'nightly' | 'package'

  const handleBook = (cat) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `${cat.name}`,
        ratePerNight: cat.startingPrice,
        category: cat.categoryKey,
        badge: cat.badge,
        specialRequests: `Interested in ${cat.name} starting from $${cat.startingPrice}/night (${billingCycle === 'package' ? 'Package Offer' : 'Standard Rate'}).`
      });
    }
  };

  return (
    <section id="pricing-comparison" className="py-24 bg-white text-stone-900 relative">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-100 text-stone-700 text-xs font-bold uppercase tracking-widest border border-stone-200 shadow-sm">
            <Tag className="w-3.5 h-3.5 text-amber-600" />
            <span>Detailed Rates & Category Comparison</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Transparent Pricing for Every Lifestyle
          </h2>

          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Compare Bachelor Lofts, Couple Sanctuaries, and Multi-Gen Family Suites side-by-side. Explore room sizes, occupancy limits, meal privileges, and exclusive seasonal offers with zero hidden fees.
          </p>
        </div>

        {/* View Controls & Toggles */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
          {/* Billing Toggle: Nightly vs 3-Night Package */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-stone-600 uppercase tracking-wider">Pricing View:</span>
            <div className="inline-flex p-1 rounded-xl bg-stone-200/80">
              <button
                type="button"
                onClick={() => setBillingCycle('nightly')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'nightly'
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Standard Nightly Rate
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('package')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'package'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Sparkles className="w-3 h-3 text-amber-200" />
                <span>3-Night Package Deals</span>
              </button>
            </div>
          </div>

          {/* View Mode Switcher: Cards vs Table Matrix */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
                viewMode === 'cards'
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-100'
              }`}
              title="Show Detailed Feature Cards"
            >
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">Detailed Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer border ${
                viewMode === 'table'
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                  : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-100'
              }`}
              title="Show Side-by-Side Comparison Table"
            >
              <Table className="w-4 h-4" />
              <span className="hidden sm:inline">Comparison Matrix</span>
            </button>
          </div>
        </div>

        {/* 1. DETAILED CARDS VIEW */}
        {viewMode === 'cards' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {categoriesPricing.map((cat) => {
              const displayPrice = billingCycle === 'package'
                ? Math.round(cat.startingPrice * 3 * 0.85)
                : cat.startingPrice;
              const periodLabel = billingCycle === 'package' ? 'per 3-night package' : 'per night';

              return (
                <div
                  key={cat.id}
                  className={`rounded-3xl bg-white border-2 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl relative overflow-hidden ${
                    cat.popular
                      ? 'border-rose-500 shadow-xl shadow-rose-500/10'
                      : `${cat.borderColor} shadow-lg hover:-translate-y-1`
                  }`}
                >
                  {/* Top Popular Ribbon */}
                  {cat.popular && (
                    <div className="bg-gradient-to-r from-rose-500 to-pink-600 text-white text-center py-1 text-xs font-bold uppercase tracking-widest shadow-sm">
                      ★ Guest Favorite · 100% Booked for Valentine & Honeymoons ★
                    </div>
                  )}

                  {/* Header & Image */}
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <HomeImageSlideshow
                        images={cat.images}
                        interval={1900}
                        alt={cat.name}
                        showBadge={true}
                        badgeText={cat.badge}
                        showCounter={true}
                        showDots={true}
                        aspectRatioClass="h-full w-full"
                      />
                      <div className="absolute bottom-3 left-3 right-3 z-30 pointer-events-none flex items-center justify-between text-white text-xs">
                        <span className="flex items-center gap-1 font-semibold bg-black/60 px-2.5 py-0.5 rounded-full backdrop-blur-sm shadow">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {cat.rating} ({cat.reviews})
                        </span>
                        <span className="bg-black/60 px-2.5 py-0.5 rounded-full backdrop-blur-sm font-medium shadow">
                          {cat.specs.size.split(' ')[0]} Sq.Ft
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      {/* Title & Price */}
                      <h3 className="font-serif text-2xl font-bold text-stone-900 leading-snug">
                        {cat.name}
                      </h3>
                      <p className="mt-1 text-xs text-stone-500 leading-normal">
                        {cat.subtitle}
                      </p>

                      <div className="mt-4 pt-4 border-t border-stone-100 flex items-baseline justify-between">
                        <div>
                          <span className="text-xs text-stone-400 font-medium block">Starting from</span>
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
                              ${displayPrice}
                            </span>
                            <span className="text-xs text-stone-500 font-normal">{periodLabel}</span>
                          </div>
                        </div>
                        {billingCycle === 'package' && (
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                            Save 15% Included
                          </span>
                        )}
                      </div>

                      {/* Specs Row */}
                      <div className="mt-5 grid grid-cols-2 gap-2 p-3 rounded-2xl bg-stone-50 border border-stone-100 text-xs">
                        <div>
                          <span className="text-stone-400 block text-[10px] font-semibold uppercase">Room Size</span>
                          <span className="font-bold text-stone-800">{cat.specs.size}</span>
                        </div>
                        <div>
                          <span className="text-stone-400 block text-[10px] font-semibold uppercase">Occupancy</span>
                          <span className="font-bold text-stone-800">{cat.specs.occupancy}</span>
                        </div>
                        <div className="col-span-2 pt-1 border-t border-stone-200/60 mt-1">
                          <span className="text-stone-400 block text-[10px] font-semibold uppercase">Bed & View</span>
                          <span className="font-medium text-stone-700">{cat.specs.bedType} · {cat.specs.view}</span>
                        </div>
                      </div>

                      {/* Available Facilities */}
                      <div className="mt-6">
                        <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>Top Room Facilities</span>
                        </h4>
                        <ul className="space-y-2">
                          {cat.facilities.slice(0, 4).map((fac, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-stone-700">
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{fac}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Included Services */}
                      <div className="mt-5 pt-4 border-t border-stone-100">
                        <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                          <span>Included Services</span>
                        </h4>
                        <ul className="space-y-1.5">
                          {cat.includedServices.slice(0, 2).map((srv, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-stone-600">
                              <span className="text-stone-400">•</span>
                              <span>{srv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Meal Options */}
                      <div className="mt-5 pt-4 border-t border-stone-100">
                        <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                          <Utensils className="w-3.5 h-3.5 text-amber-600" />
                          <span>Dining & Meals</span>
                        </h4>
                        <span className="text-xs font-bold text-stone-800 block">{cat.mealOptions.plan}</span>
                        <p className="text-[11px] text-stone-500 mt-0.5 leading-normal">{cat.mealOptions.details}</p>
                      </div>

                      {/* Special Package Callout */}
                      <div className="mt-5 p-3 rounded-2xl bg-amber-50/70 border border-amber-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                            <Gift className="w-3.5 h-3.5 text-amber-600" />
                            {cat.specialPackage.title}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">
                            {cat.specialPackage.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-amber-800 mt-1 leading-normal">
                          {cat.specialPackage.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-6 sm:p-7 pt-0 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleBook(cat)}
                      className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${cat.buttonColor}`}
                    >
                      <span>Book {cat.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <Link
                      to={cat.path}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 transition-all flex items-center justify-center gap-1.5 text-center"
                    >
                      <span>Explore Dedicated {cat.name} Page</span>
                      <ArrowRight className="w-3 h-3 text-stone-500" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. SIDE-BY-SIDE COMPARISON MATRIX TABLE VIEW */}
        {viewMode === 'table' && (
          <div className="mt-8 bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-stone-100 border-b border-stone-200">
                  <th className="p-5 text-xs font-bold uppercase text-stone-500 tracking-wider w-1/4">
                    Comparison Features
                  </th>
                  {categoriesPricing.map((cat) => (
                    <th key={cat.id} className="p-5 text-sm font-serif font-bold text-stone-900 w-1/4">
                      <div className="flex items-center gap-2">
                        <span>{cat.name}</span>
                      </div>
                      <span className="text-xs font-normal text-stone-500 block mt-0.5">
                        Starts from <strong className="text-stone-900 text-sm">${cat.startingPrice}</strong>/night
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs">
                {/* Row: Starting Price */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Base Price</td>
                  <td className="p-4 font-bold text-amber-700 text-sm">$180 / night</td>
                  <td className="p-4 font-bold text-rose-700 text-sm">$280 / night</td>
                  <td className="p-4 font-bold text-emerald-700 text-sm">$380 / night</td>
                </tr>

                {/* Row: Room Size */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Room Size</td>
                  <td className="p-4 text-stone-700">450 – 550 Sq.Ft</td>
                  <td className="p-4 text-stone-700">620 – 850 Sq.Ft</td>
                  <td className="p-4 text-stone-700 font-semibold">920 – 1,800 Sq.Ft</td>
                </tr>

                {/* Row: Occupancy */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Maximum Occupancy</td>
                  <td className="p-4 text-stone-700">1 – 3 Adults (Solo / Squads)</td>
                  <td className="p-4 text-stone-700 font-semibold">Strictly 2 Adults (Couples)</td>
                  <td className="p-4 text-stone-700 font-semibold">4 – 8 Guests (Multi-Gen)</td>
                </tr>

                {/* Row: Bed Type */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Bed Configuration</td>
                  <td className="p-4 text-stone-700">1 King or 2 Queen Beds</td>
                  <td className="p-4 text-stone-700">European Royal King (600-thread)</td>
                  <td className="p-4 text-stone-700">1 Master King + Bunks / 2 Queens</td>
                </tr>

                {/* Row: Bath & Spa */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Bath & Jacuzzi</td>
                  <td className="p-4 text-stone-700">Walk-in glass shower + steam</td>
                  <td className="p-4 text-stone-700 font-semibold text-rose-700">Private Balcony Jacuzzi + Deep Clawfoot Tub</td>
                  <td className="p-4 text-stone-700">2 Full Bathrooms with soaking tub</td>
                </tr>

                {/* Row: Available Facilities */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Top Facilities</td>
                  <td className="p-4 text-stone-700">
                    1 Gbps WiFi, PS5, Minibar, Rooftop DJ Lounge, 24/7 Gym & Cold Plunge
                  </td>
                  <td className="p-4 text-stone-700">
                    Jacuzzi, Vinyl record lounge, Starlight infinity pool, Couples Spa access
                  </td>
                  <td className="p-4 text-stone-700">
                    Waterpark slides, Kids Bunk Slide, Teen VR Arena, Parent Focus Pods
                  </td>
                </tr>

                {/* Row: Meal Options */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Meal Arrangements</td>
                  <td className="p-4 text-stone-700">
                    24/7 Midnight Grill, Craft Pub, Breakfast Buffet Pass available
                  </td>
                  <td className="p-4 text-stone-700 font-semibold">
                    Champagne Breakfast in Bed, 7-course Candlelit Sunset Dinner, Sunset Bar
                  </td>
                  <td className="p-4 text-stone-700 font-semibold text-emerald-700">
                    Grand Coral 8-Station Buffet, Kids Under 6 Eat 100% Free, Beach BBQ
                  </td>
                </tr>

                {/* Row: Included Services */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Included Services</td>
                  <td className="p-4 text-stone-700">
                    Welcome beer bucket, laundry service, express late checkout, party concierge
                  </td>
                  <td className="p-4 text-stone-700 font-semibold">
                    Nightly rose petals, Moët champagne & truffles, 24/7 Romance Butler
                  </td>
                  <td className="p-4 text-stone-700">
                    Stokke cribs & strollers, daily Kids Club, on-call pediatric doctor
                  </td>
                </tr>

                {/* Row: Special Package */}
                <tr className="hover:bg-stone-50/70 transition-colors">
                  <td className="p-4 font-bold text-stone-900 bg-stone-50/50">Special Seasonal Offer</td>
                  <td className="p-4 text-amber-800 bg-amber-50/40 font-medium">
                    Squad Getaway Pack: Save 20% + Free VIP Booth + $100 F&B credit on 3+ nights
                  </td>
                  <td className="p-4 text-rose-800 bg-rose-50/40 font-medium">
                    Honeymoon Immersion: Free sunset yacht charter + 60-min couple massage on 4+ nights
                  </td>
                  <td className="p-4 text-emerald-800 bg-emerald-50/40 font-medium">
                    Multi-Gen Summer Escape: Kids stay & eat free + unlimited waterpark VIP passes
                  </td>
                </tr>

                {/* Row: Book Action */}
                <tr className="bg-stone-50">
                  <td className="p-4 font-bold text-stone-900">Direct Reservation</td>
                  {categoriesPricing.map((cat) => (
                    <td key={cat.id} className="p-4">
                      <button
                        type="button"
                        onClick={() => handleBook(cat)}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${cat.buttonColor}`}
                      >
                        <span>Reserve Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Bottom Trust Guarantee Badges */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="text-xs font-bold text-stone-800">Best Rate Guarantee Directly with Resort</span>
          </div>
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center gap-3">
            <Clock className="w-5 h-5 text-amber-600" />
            <span className="text-xs font-bold text-stone-800">Free Cancellation up to 48h Prior</span>
          </div>
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5 text-rose-600" />
            <span className="text-xs font-bold text-stone-800">Customized Room Setup Included with Every Stay</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomPricingComparison;
