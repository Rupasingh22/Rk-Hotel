import React from 'react';
import {
  Waves,
  Sparkles,
  UtensilsCrossed,
  Car,
  Dumbbell,
  Wifi,
  Sun,
  Crown,
  ShieldCheck,
  Coffee,
  Tv,
  Music
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import {
  amenityPool20,
  amenitySpa20,
  amenityDining20,
  amenityChauffeur20,
  amenityGym20,
  amenityBeach20
} from './homeImagesData';

const amenitiesList = [
  {
    icon: Waves,
    title: 'Infinity Oceanfront Pool',
    desc: 'Temperature-controlled dual infinity pools overlooking the azure ocean with underwater sound systems.',
    tag: 'Rooftop & Ground',
    images: amenityPool20
  },
  {
    icon: Sparkles,
    title: 'Royal Ayurvedic Wellness & Spa',
    desc: 'Holistic healing, private sauna steam suites, hot stone massages, and bespoke aromatherapy sessions.',
    tag: 'Organic Treatments',
    images: amenitySpa20
  },
  {
    icon: UtensilsCrossed,
    title: '3 Michelin-Star Fine Dining',
    desc: 'Culinary perfection featuring authentic Continental, Pan-Asian, and Royal Indian cuisines.',
    tag: '24/7 In-Room Service',
    images: amenityDining20
  },
  {
    icon: Car,
    title: 'VIP Chauffeur & Helipad Fleet',
    desc: 'Complimentary Mercedes Maybach airport transfers and on-site private helipad for VIP arrivals.',
    tag: '24/7 Transport',
    images: amenityChauffeur20
  },
  {
    icon: Dumbbell,
    title: 'Technogym Elite Fitness Sanctuary',
    desc: 'State-of-the-art Italian fitness equipment, personal trainers, steam rooms, and ocean-view yoga studio.',
    tag: 'Open 24 Hours',
    images: amenityGym20
  },
  {
    icon: Sun,
    title: 'Private Beach Cabanas',
    desc: 'Exclusive private shoreline with dedicated butler service, beach volleyball, and water sports.',
    tag: 'Beachfront Access',
    images: amenityBeach20
  }
];

const AmenitiesSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>Unrivaled Hospitality</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            World-Class Amenities & Facilities
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light">
            Every moment at RK-Hotel is enriched with bespoke amenities designed to elevate your stay beyond your expectations.
          </p>
        </div>

        {/* AMENITIES GRID */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {amenitiesList.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-3xl overflow-hidden bg-stone-800/80 border border-stone-700/80 hover:border-amber-500/60 shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Banner - 20-photo slideshow */}
                <div className="relative h-48 overflow-hidden">
                  <HomeImageSlideshow
                    images={item.images}
                    interval={3000 + index * 200}
                    alt={item.title}
                    aspectRatioClass="h-full w-full"
                    overlayGradient="from-stone-900 via-stone-900/40 to-transparent"
                    showCounter={true}
                    showDots={true}
                    showControls={true}
                    showBadge={false}
                  />

                  {/* Floating Tag */}
                  <span className="absolute top-4 right-4 z-40 bg-stone-900/90 backdrop-blur-md text-amber-400 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-500/30">
                    {item.tag}
                  </span>

                  {/* Icon floating bubble */}
                  <div className="absolute bottom-4 left-4 z-40 w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Features Row */}
        <div className="mt-12 py-6 px-8 rounded-2xl bg-stone-800/50 border border-stone-700/60 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col items-center">
            <Wifi className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-xs font-bold text-white">1 Gbps Ultra Fast Wi-Fi</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-xs font-bold text-white">24/7 Doctor on Call</span>
          </div>
          <div className="flex flex-col items-center">
            <Coffee className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-xs font-bold text-white">Artisanal Coffee Bar</span>
          </div>
          <div className="flex flex-col items-center">
            <Music className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-xs font-bold text-white">Live Music Evenings</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
