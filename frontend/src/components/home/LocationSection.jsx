import React from 'react';
import {
  MapPin,
  Compass,
  Plane,
  Car,
  ShoppingBag,
  Clock,
  Phone,
  Mail,
  Navigation,
  ExternalLink
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import { locationResort20 } from './homeImagesData';

const landmarks = [
  {
    icon: Navigation,
    name: 'Direct Private Blue-Flag Beach',
    distance: '0 Mins (On-Site)',
    desc: 'Step directly from your private suite onto golden sands and calm turquoise waters.'
  },
  {
    icon: Plane,
    name: 'International Airport',
    distance: '15 Mins (12 km)',
    desc: 'Complimentary VIP Rolls-Royce or Mercedes Maybach transfer service.'
  },
  {
    icon: ShoppingBag,
    name: 'Marina Luxury Promenade & Mall',
    distance: '5 Mins (2.5 km)',
    desc: 'High-end luxury fashion boutiques, private yacht charters, and seaside cafes.'
  },
  {
    icon: Compass,
    name: 'Heritage Palace & Golf Club',
    distance: '10 Mins (6 km)',
    desc: '18-hole championship coastal golf course and centuries-old cultural monuments.'
  }
];

const LocationSection = () => {
  return (
    <section id="location" className="py-20 lg:py-28 bg-stone-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5" />
            <span>Prime Coastal Destination</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Conveniently Located in Paradise
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light">
            Situated on the prestigious Marine Drive coastline, seamlessly connected to the airport, cultural hotspots, and luxury shopping.
          </p>
        </div>

        {/* LOCATION CONTENT GRID */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: NEARBY ATTRACTIONS (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-white mb-6">
              Proximity to Key Landmarks
            </h3>

            <div className="space-y-3.5">
              {landmarks.map((landmark, idx) => {
                const Icon = landmark.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-stone-800/80 border border-stone-700/80 hover:border-amber-500/60 transition-all flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                          {landmark.name}
                        </h4>
                        <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20 shrink-0">
                          {landmark.distance}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                        {landmark.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Address bar */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span><strong>Address:</strong> Plot 104, Marine Drive Luxury Promenade, Ocean Bay</span>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="font-bold underline hover:text-white flex items-center gap-1 shrink-0 ml-2"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* RIGHT: MAP VISUAL & CHAUFFEUR BANNER (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Visual Simulated Luxury Map Card — 20-photo resort slideshow */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-stone-700 shadow-2xl h-80 group">
              <HomeImageSlideshow
                images={locationResort20}
                interval={3800}
                alt="RK Hotel Resort Location"
                aspectRatioClass="h-full w-full"
                overlayGradient="from-stone-950/60 via-stone-950/20 to-transparent"
                showCounter={true}
                showDots={true}
                showControls={true}
                showBadge={false}
              />

              {/* Pin Overlay */}
              <div className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-amber-700 flex items-center justify-center text-white shadow-2xl shadow-amber-500/50 animate-bounce mb-3">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="bg-stone-900/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-amber-500/40 shadow-xl max-w-sm">
                  <h4 className="font-serif text-lg font-bold text-white">RK-HOTEL RESORT & SPA</h4>
                  <p className="text-xs text-amber-400 mt-0.5">⭐ 5-Star Oceanfront Landmark</p>
                  <p className="text-[11px] text-stone-300 mt-1">Latitude: 18.9220° N, Longitude: 72.8347° E</p>
                </div>
              </div>
            </div>

            {/* Chauffeur Booking Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-stone-800 to-stone-850 border border-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-600 flex items-center justify-center text-white shrink-0">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Need Free Airport Luxury Pick-Up?</h4>
                  <p className="text-xs text-stone-400">Our chauffeur greets you directly at the baggage exit terminal.</p>
                </div>
              </div>
              <a
                href="tel:+919876543210"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-md shrink-0 text-center"
              >
                Schedule Pick-Up
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default LocationSection;
