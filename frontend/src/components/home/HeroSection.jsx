import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  Search,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Star,
  Award,
  Play,
  ArrowRight,
  Clock
} from 'lucide-react';
import { homeHero20 } from './homeImagesData';

const titlesAndMeta = [
  { title: 'Where Timeless Elegance Meets Coastal Serenity', subtitle: 'Experience 5-Star Royal Hospitality in the Heart of Luxury Bay', tag: '👑 Forbes 5-Star Award 2026', category: 'Presidential Ocean Suite', price: 'Starting $249 / Night' },
  { title: 'Romantic Sanctuaries Designed For Unforgettable Moments', subtitle: 'Private Balcony Jacuzzis, Candlelight Dinners & Breathtaking Sunsets', tag: '💑 Top Ranked Romantic Getaway', category: 'Couple Deluxe Ocean Suite', price: 'Starting $320 / Night' },
  { title: 'Spacious Grand Living For The Entire Family', subtitle: 'Interconnected Luxury Villas, Kids Splash Waterpark & Private Cabanas', tag: '👨‍👩‍👧‍👦 Premium Family Destination', category: 'Grand Royal Family Villa', price: 'Starting $480 / Night' },
  { title: 'High-Energy Retreats & Modern Bachelor Spaces', subtitle: 'Ultra-fast Wi-Fi, Gaming Lounges, Private Rooftop Bar Access & Party Suites', tag: '⚡ Ultimate Solo & Friends Hangout', category: 'Bachelor Executive Loft', price: 'Starting $180 / Night' },
  { title: 'Heated Infinity Decks & Constellation Fiber-Optic Plunge', subtitle: 'Adults-Only Heated Horizon Pools with Swim-Up Botanical Cocktail Bar', tag: '🌊 Infinity Horizon Sanctuary', category: 'Sky Pool Villa', price: 'Starting $420 / Night' },
  { title: 'Rose Petal Turndowns & Private Terrace Jacuzzi Tubs', subtitle: 'Chilled Moët Champagne, Belgian Truffles & Butler-Served Dinners', tag: '🌹 Pure Intimate Romance', category: 'Honeymoon Ocean Suite', price: 'Starting $340 / Night' },
  { title: 'Kids Wonderland Bunks & 4-Slide Pirate Waterpark', subtitle: 'Built-in Timber Bunk Slides, Shallow Toddler Lagoon & Certified Childcare', tag: '🎈 Joyful Family Escape', category: 'Wonderland Bunk Suite', price: 'Starting $360 / Night' },
  { title: 'Next-Gen Esports Arena & 1 Gbps Workspaces', subtitle: 'Dual PS5 Pro Stations, 4-Player Switch Battles & Soundproof Video Pods', tag: '🎮 High-Tech Leisure', category: 'Duo Gamer Studio', price: 'Starting $210 / Night' },
  { title: 'Candlelit 7-Course Mediterranean Fine Dining', subtitle: 'Floor-to-Ceiling Sea Views with Live Classical Duo & Award-Winning Sommelier', tag: '🍷 Michelin Caliber Cuisine', category: 'Aurora Oceanview Dining', price: 'Table Reservations Open' },
  { title: '8-Lane Cosmic Glow-in-the-Dark Bowling Alley', subtitle: 'Retro Diner Milkshakes, Child-Safe Bumpers & Weekly Family Trophies', tag: '🎳 Family Entertainment', category: 'Cosmic Bowling Lounge', price: 'Included Resort Perk' },
  { title: 'Couples Hydrotherapy & Himalayan Salt Sanctuary', subtitle: 'Warm Aromatherapy Swedish Duo Massages & Twin Botanical Milk Soaking Tubs', tag: '✨ Holistic Wellness Spa', category: 'Serenity Spa Suite', price: 'Signature Duo Rituals' },
  { title: 'Private Sunset Catamaran & Wild Dolphin Safaris', subtitle: 'Unlimited French Prosecco, Artisan Grazing Boards & Private Coastguard Skipper', tag: '⛵ Ocean Adventure', category: 'Maritime Catamaran Tour', price: 'Bespoke Charters' },
  { title: '18-Flavor Handcrafted Italian Gelato & Bakery', subtitle: 'Fresh French Viennoiserie at 6 AM & Daily Afternoon Kid Cookie Workshops', tag: '🍨 Artisan Café & Bakery', category: 'La Dolce Bakery Café', price: 'Open Daily from 6:30 AM' },
  { title: 'Seaside Family Bonfire, Live Music & S\'mores Fiesta', subtitle: 'Crackling Beach Firepits, Acoustic Island Guitars & Starlight Pixar Cinema', tag: '🔥 Family Nightlife', category: 'Seaside Firepit Pavilion', price: 'Complimentary for Guests' },
  { title: '24/7 Iron Temple Fitness Center & Cold Plunge', subtitle: 'Olympic Barbells, Dumbbells up to 60kg, Recovery Saunas & Protein Shake Bar', tag: '💪 24/7 Athletic Training', category: 'Iron Temple Gym', price: 'Complimentary Access' },
  { title: 'Dedicated 24/7 Family & Romance Butler Concierge', subtitle: 'Stokke Baby Gear, Secret Marriage Proposal Planners & Airport Luxury Vans', tag: '🛎️ 24/7 White Glove Care', category: 'VIP Concierge Desk', price: 'Personalized Support' },
  { title: 'Soundproof Framery Video Pods & Co-Working', subtitle: 'Dual 4K UltraSharp Displays & Herman Miller Seating Steps from Kids Club', tag: '💻 Remote Nomad Heaven', category: 'Parent Focus Lounge', price: 'High-Speed Fiber Included' },
  { title: 'Sheltered Cove Tandem Ocean Kayaking', subtitle: 'Calm Turquoise Bays, Secret Cave Picnics & Snorkeling Sea Turtle Safaris', tag: '🛶 Coastal Watersports', category: 'Lagoon Kayak Expedition', price: 'Equipment Provided' },
  { title: 'Audiophile Vinyl Listening Speakeasy & Cocktails', subtitle: 'Vintage McIntosh Tube Amplifiers, 800+ Records & Evening Live Jazz Pianist', tag: '🎵 Vintage Analog Warmth', category: 'Vinyl & Cocktail Lounge', price: 'Nightly Jazz Sessions' },
  { title: 'Grand Presidential Estate with Private Helipad', subtitle: '5 Master Suites, Private Cinema, 12-Seat Banquet Table & Private Culinary Chef', tag: '💎 Ultimate Luxury Tier', category: 'Grand Presidential Estate', price: 'Starting $920 / Night' }
];

const heroSlides = homeHero20.map((img, idx) => ({
  id: idx + 1,
  image: img,
  title: titlesAndMeta[idx % titlesAndMeta.length].title,
  subtitle: titlesAndMeta[idx % titlesAndMeta.length].subtitle,
  tag: titlesAndMeta[idx % titlesAndMeta.length].tag,
  category: titlesAndMeta[idx % titlesAndMeta.length].category,
  price: titlesAndMeta[idx % titlesAndMeta.length].price
}));

const HeroSection = ({ onOpenBookingModal }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [guestCount, setGuestCount] = useState('2');

  // Auto slide interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onOpenBookingModal) {
      onOpenBookingModal({
        checkIn: checkInDate,
        checkOut: checkOutDate,
        category: selectedCategory,
        guests: guestCount
      });
    }
  };

  const current = heroSlides[currentSlide];

  return (
    <section className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center justify-center overflow-hidden bg-stone-950 text-white">
      {/* 1. BACKGROUND IMAGE SLIDER */}
      {heroSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          } transform transition-transform duration-7000`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Deep Cinematic Luxury Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-950/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-transparent to-stone-950/70" />
          <div className="absolute inset-0 bg-stone-950/25 backdrop-blur-[1px]" />
        </div>
      ))}

      {/* Floating subtle gold particle effect background */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />

      {/* 2. HERO CONTENT CONTAINER */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col items-center text-center">
        {/* Luxury Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/80 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide shadow-xl shadow-amber-500/10 animate-in fade-in slide-in-from-top-4 duration-700">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{current.tag}</span>
          <span className="hidden sm:inline-block text-stone-500">|</span>
          <span className="hidden sm:inline-flex items-center text-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1" />
            4.98 / 5.0 (2,450+ Reviews)
          </span>
        </div>

        {/* Main Title */}
        <h1 className="mt-6 font-serif text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.15] max-w-5xl drop-shadow-2xl">
          {current.title}
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-xl text-stone-200/90 max-w-2xl font-light leading-relaxed">
          {current.subtitle}
        </p>

        {/* Key Quick Highlight Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-stone-300">
          <span className="px-3 py-1 rounded-lg bg-stone-900/60 backdrop-blur-md border border-stone-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Best Rate Guaranteed
          </span>
          <span className="px-3 py-1 rounded-lg bg-stone-900/60 backdrop-blur-md border border-stone-700 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-400" /> Instant Free Cancellation
          </span>
          <span className="px-3 py-1 rounded-lg bg-stone-900/60 backdrop-blur-md border border-stone-700 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" /> Complimentary Welcome Wine & Spa
          </span>
        </div>

        {/* Primary CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onOpenBookingModal?.({ category: selectedCategory })}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-base shadow-xl shadow-amber-600/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <span>Book Your Stay Now</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#categories"
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-stone-900/80 hover:bg-stone-800/90 backdrop-blur-md border border-stone-600 text-white font-semibold text-base hover:border-amber-400 transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Room Types</span>
          </a>
        </div>

        {/* Slide Indicators & Navigation Controls */}
        <div className="mt-10 flex items-center justify-between w-full max-w-md px-4">
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="p-2.5 rounded-full bg-stone-900/70 hover:bg-amber-600 border border-stone-700 hover:border-amber-500 text-stone-200 hover:text-white transition-all backdrop-blur-md shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Compact 20-Dots with Counter */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1 max-w-[200px] overflow-x-auto py-1 px-2 scrollbar-none">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 shrink-0 cursor-pointer ${
                    idx === currentSlide
                      ? 'w-5 bg-amber-400 shadow-sm shadow-amber-400'
                      : 'w-1 bg-stone-600 hover:bg-stone-400'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-stone-400 bg-black/60 px-2.5 py-0.5 rounded-full border border-stone-800">
              {currentSlide + 1} / {heroSlides.length} Luxury Experiences
            </span>
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="p-2.5 rounded-full bg-stone-900/70 hover:bg-amber-600 border border-stone-700 hover:border-amber-500 text-stone-200 hover:text-white transition-all backdrop-blur-md shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Current Slide Info Badge */}
        <div className="mt-4 text-xs tracking-wider text-amber-300 font-medium">
          FEATURED: <span className="text-white font-bold">{current.category}</span> • {current.price}
        </div>
      </div>

      {/* 3. FLOATING QUICK BOOKING & AVAILABILITY SEARCH BAR */}
      <div className="relative z-30 w-full max-w-6xl mx-auto px-4 -mt-12 sm:-mt-16 mb-6">
        <form
          onSubmit={handleSearch}
          className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-stone-950/30 p-4 sm:p-6 border border-stone-200/80 text-stone-800"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            {/* Check-In Date */}
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                📅 Check-In Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-800 font-medium text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  placeholder="Select Date"
                />
              </div>
            </div>

            {/* Check-Out Date */}
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                📅 Check-Out Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-800 font-medium text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Room Category Selection */}
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                🏨 Category / Group
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-800 font-semibold text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all cursor-pointer"
              >
                <option value="all">All Room Types</option>
                <option value="batchelor">Bachelor Rooms (Solo / Friends)</option>
                <option value="couple">Couple Suites (Romantic / Jacuzzi)</option>
                <option value="family">Family Villas (Grand & Kids Friendly)</option>
                <option value="presidential">Presidential Suite (VIP Penthouse)</option>
              </select>
            </div>

            {/* Guests Count */}
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                👥 Guests & Rooms
              </label>
              <select
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-800 font-semibold text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all cursor-pointer"
              >
                <option value="1">1 Adult (Solo Stay)</option>
                <option value="2">2 Adults (Couple)</option>
                <option value="3">3 Guests (Friends/Bachelors)</option>
                <option value="4">4 Guests (Family 2+2)</option>
                <option value="5+">5+ Guests (Large Group)</option>
              </select>
            </div>

            {/* Submit Action Button */}
            <div>
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-700 hover:to-amber-900 text-white font-bold text-sm shadow-lg shadow-amber-700/25 hover:shadow-amber-700/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Check Rates</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;
