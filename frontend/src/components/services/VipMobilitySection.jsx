import React, { useState } from 'react';
import {
  Car,
  Plane,
  Anchor,
  Compass,
  Navigation,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Wifi,
  Sparkles,
  MapPin
} from 'lucide-react';
import ImageSlideshow from './ImageSlideshow';
import { mobilityGallery20 } from './serviceImagesData';

const fleetOptions = [
  {
    id: 'maybach',
    name: 'Mercedes-Maybach S-Class & Rolls-Royce Phantom',
    category: 'Executive Chauffeur Fleet',
    capacity: 'Up to 3 VIPs + 4 Luggage',
    speed: 'Express Highway VIP Lane',
    tag: 'Complimentary for Suites',
    desc: 'Unwind in executive reclining seats with active massage, acoustic noise isolation, high-speed Starlink Wi-Fi, and chilled Bollinger champagne.',
    features: [
      'Baggage claim tarmac escort assistance',
      'Child safety Isofix executive seating on request',
      'Discreet, multilingual licensed executive chauffeurs'
    ]
  },
  {
    id: 'helipad',
    name: 'Airbus H145 Twin-Engine VIP Helicopter',
    category: 'Rooftop Helipad (H-4) Aerial Express',
    capacity: 'Up to 6 Passengers',
    speed: '140 Knots (12 Mins to Airport)',
    tag: 'FAA-Certified Rooftop Helipad',
    desc: 'Touch down directly on RK-Hotel’s rooftop helipad. Seamlessly bypass all urban traffic with panoramic views of the coastal cliffs and bay.',
    features: [
      'Private air-conditioned executive departure lounge',
      'Bose A20 active noise-canceling headsets',
      'Round-the-clock air traffic clearance with private jet FBOs'
    ]
  },
  {
    id: 'yacht',
    name: '55-Foot Custom Sunseeker Luxury Catamaran',
    category: 'Private Ocean & Marine Charters',
    capacity: 'Up to 12 Guests',
    speed: '22 Knots Cruising Speed',
    tag: 'Private Marina Mooring',
    desc: 'Sail through crystal azure waters with an onboard private chef, open champagne bar, Seabob underwater scooters, and sunbathing daybeds.',
    features: [
      'Dedicated ship captain, master diver & sommelier',
      'Full underwater reef lighting & sound system',
      'Custom sunset dinner & dolphin watching voyages'
    ]
  },
  {
    id: 'rangerover',
    name: 'Range Rover Autobiography Luxury Escort',
    category: 'All-Terrain Heritage & Safari Fleet',
    capacity: 'Up to 4 Guests + Adventure Gear',
    speed: 'All-Terrain Adaptive Drive',
    tag: 'Coastal Exploration',
    desc: 'Engineered for smooth coastal adventures, ancient fortress archaeological visits, and scenic mountain lookout excursions with maximum comfort.',
    features: [
      'Panoramic solar-attenuating sunroof',
      'Meridian 3D Surround Sound audio system',
      'Complimentary picnic hamper curated by our chefs'
    ]
  }
];

const routes = [
  {
    destination: 'International Airport & VIP Jet FBO Terminal',
    groundTime: '15 Mins (Maybach)',
    airTime: '4 Mins (Helicopter)',
    price: 'Complimentary with Suites / From $90',
    distance: '12 km Express Route'
  },
  {
    destination: 'Marina Bay Luxury Promenade & Shopping Pier',
    groundTime: '5 Mins (Private Buggy / Maybach)',
    airTime: 'N/A',
    price: 'Complimentary On-Demand Resort Shuttle',
    distance: '2.5 km'
  },
  {
    destination: 'Ancient Coastal Fortress & Archaeological Site',
    groundTime: '12 Mins (Range Rover)',
    airTime: '6 Mins (Helicopter Scenic Tour)',
    price: 'Included in Heritage Excursion Package',
    distance: '7.5 km Scenic Road'
  },
  {
    destination: 'Private Coral Atoll & Dolphin Marine Sanctuary',
    groundTime: 'N/A (Marine Voyage)',
    airTime: '8 Mins (Helicopter Drop)',
    price: 'From $350 (Yacht Charter Flight)',
    distance: '9 Nautical Miles'
  }
];

const VipMobilitySection = ({ onOpenBookingModal }) => {
  const [activeFleetId, setActiveFleetId] = useState('maybach');

  const currentFleet =
    fleetOptions.find((f) => f.id === activeFleetId) || fleetOptions[0];

  const handleBookFleet = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `VIP Mobility Transfer: ${currentFleet.name}`,
        ratePerNight: 0,
        badge: currentFleet.category
      });
    }
  };

  return (
    <section id="vip-mobility" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Plane className="w-3.5 h-3.5" />
            <span>Chauffeur, Yacht & Helicopter</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Elite Mobility & Aviation Gateways
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Arrive in unrivaled style. From zero-wait tarmac airport pickups in a Rolls-Royce to rooftop helicopter transfers and private catamaran charters across turquoise bays.
          </p>
        </div>

        {/* Fleet Selector Tabs */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
          {fleetOptions.map((fleet) => (
            <button
              key={fleet.id}
              type="button"
              onClick={() => setActiveFleetId(fleet.id)}
              className={`p-4 rounded-2xl text-left transition-all duration-200 border cursor-pointer ${
                activeFleetId === fleet.id
                  ? 'bg-amber-600 text-white border-amber-400 shadow-xl shadow-amber-600/30'
                  : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:border-stone-500 hover:bg-stone-800'
              }`}
            >
              <div className="text-xs uppercase font-bold tracking-wider opacity-80 mb-1">
                {fleet.category.split(' ')[0]}
              </div>
              <div className="font-serif text-sm sm:text-base font-bold line-clamp-1">
                {fleet.name.split('&')[0]}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Fleet Showcase Card with 20-Photo Auto Slideshow */}
        <div className="mt-8 bg-stone-850 border border-stone-700 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: 20-Photo Auto Slideshow changing every 1 second */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto min-h-[420px] bg-stone-900">
              <ImageSlideshow
                images={mobilityGallery20}
                interval={1000}
                alt={currentFleet.name}
                showBadge={true}
                badgeText={currentFleet.tag}
                overlayGradient="from-stone-950/90 via-stone-950/25 to-transparent"
                aspectRatioClass="h-full w-full min-h-[420px]"
              />

              {/* Speed & Capacity Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                  ⚡ {currentFleet.speed}
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-amber-300">
                  👥 {currentFleet.capacity}
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">{currentFleet.category}</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  {currentFleet.name}
                </h3>

                <p className="mt-3 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                  {currentFleet.desc}
                </p>

                {/* Features Checklist */}
                <div className="mt-6 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
                    Signature In-Cabin Amenities:
                  </div>
                  {currentFleet.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-stone-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-stone-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  ⚡ Guaranteed zero-wait on scheduled reservations
                </div>
                <button
                  type="button"
                  onClick={handleBookFleet}
                  className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Schedule Transfer</span>
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Popular Transfer Routes Matrix */}
        <div className="mt-14 bg-stone-800/80 rounded-3xl p-6 sm:p-8 border border-stone-700">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h4 className="font-serif text-xl font-bold text-white">
              Instant Route & Proximity Guide
            </h4>
            <span className="text-xs text-amber-400 font-medium">All timings door-to-door with VIP Fast-Track</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {routes.map((rt, rIdx) => (
              <div
                key={rIdx}
                className="p-4 rounded-2xl bg-stone-850 border border-stone-750 hover:border-amber-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-semibold text-white text-sm">{rt.destination}</h5>
                    <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 whitespace-nowrap">
                      {rt.distance}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-stone-300">
                    <div className="p-2 rounded-xl bg-stone-800 flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-amber-400" />
                      <span>{rt.groundTime}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-stone-800 flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5 text-amber-400" />
                      <span>{rt.airTime}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-stone-750 text-[11px] text-stone-400 flex items-center justify-between">
                  <span>{rt.price}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenBookingModal) {
                        onOpenBookingModal({
                          roomTitle: `Route Booking: ${rt.destination}`,
                          ratePerNight: 0,
                          badge: 'VIP Transfer'
                        });
                      }
                    }}
                    className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Book Route</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default VipMobilitySection;
