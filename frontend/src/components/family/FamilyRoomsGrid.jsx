import React, { useState } from 'react';
import {
  Users,
  Bed,
  Wifi,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Maximize2,
  Bath,
  Baby,
  Gamepad2,
  Tv
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import {
  deluxeFamilySuite20,
  kidsBunkSuite20,
  oceanVillaFamily20,
  grandPresidentialEstate20
} from './familyImagesData';

const familyRooms = [
  {
    id: 'deluxe-interconnecting',
    name: 'Deluxe Interconnecting Family Suite',
    tag: 'Best for Families with Kids & Grandparents',
    price: 260,
    size: '780 Sq.Ft',
    capacity: 'Up to 5 Guests (2 Adults + 3 Kids)',
    images: deluxeFamilySuite20,
    desc: 'Two elegantly appointed bedrooms joined by an acoustic soundproof interconnecting privacy door. Features 1 King Master bed + 2 Double Queen beds, two full marble bathrooms, and child-safe high-railing balconies with panoramic garden & sea views.',
    specs: {
      sleeping: '1 Emperor King Master bed + 2 Double Queen beds with hypoallergenic duvets',
      baths: '2 full en-suite marble bathrooms with bathtub & separate rainfall shower',
      safety: 'Child-proof balcony locks, socket covers, rounded edge furniture & nightlights',
      extras: 'Complimentary high-speed streaming, 2 x 65" 4K Smart TVs & mini-fridge restocked daily'
    },
    highlights: [
      'Double acoustic soundproof privacy doors between rooms',
      'Child-safe enclosed panoramic balcony with garden views',
      'Dual full bathrooms so morning routines are effortless'
    ]
  },
  {
    id: 'kids-wonderland',
    name: 'Kids Wonderland Bunk & Play Suite',
    tag: 'Highest Rated by Kids & Young Families',
    price: 340,
    size: '920 Sq.Ft',
    capacity: 'Up to 6 Guests (2 Adults + 4 Kids)',
    images: kidsBunkSuite20,
    desc: 'An imaginative dream stay featuring custom architectural timber bunk beds equipped with a gentle indoor wooden slide, a secret reading nook, toy chest, Nintendo Switch console, and a separate master sanctuary for parents.',
    specs: {
      sleeping: '1 Master King bed (parents room) + 4 custom built-in timber bunk pods with privacy curtains',
      baths: 'Family bathroom with sunken soaking tub + kid-friendly stool steps & organic bubble baths',
      safety: 'Padded safety corners, non-slip bathroom mats, baby monitor device included on request',
      extras: 'In-suite Nintendo Switch dock + 4 controllers, board game library & Disney+ 4K'
    },
    highlights: [
      'Built-in timber bunk beds with wooden slide & reading cubby',
      'Separate master bedroom allowing parents complete evening quiet',
      'Pre-loaded Nintendo Switch & kid-friendly board games'
    ]
  },
  {
    id: 'royal-ocean-villa',
    name: 'Royal 3-Bedroom Oceanfront Villa',
    tag: 'Ultimate Multi-Gen Private Haven',
    price: 590,
    size: '1,800 Sq.Ft',
    capacity: 'Up to 8 Guests (Multi-Gen Families)',
    images: oceanVillaFamily20,
    desc: 'Expansive private sanctuary featuring 3 standalone master bedrooms, a private fenced lawn with playground swings, a shallow heated splash pool with child safety fence, fully equipped kitchen, and dedicated butler service.',
    specs: {
      sleeping: '3 private king suites with en-suite bathrooms + convertible queen sofa bed in living salon',
      baths: '3.5 luxurious bathrooms with deep soaking tubs, rain showers & outdoor garden rinse shower',
      safety: 'Lockable safety glass gate surrounding private pool, gated yard & 24/7 security intercom',
      extras: 'Full chef kitchen, Nespresso bar, BBQ grill station, private laundry & stroller available'
    },
    highlights: [
      'Gated private heated splash pool with certified safety gate',
      'Private enclosed garden lawn with swings & outdoor dining patio',
      'Full kitchen & private BBQ grill station for family dinners'
    ]
  },
  {
    id: 'presidential-estate',
    name: 'Grand Presidential Family Estate',
    tag: 'Top Tier Luxury for Extended Family Gatherings',
    price: 920,
    size: '3,200 Sq.Ft',
    capacity: 'Up to 12 Guests (Large Family Groups)',
    images: grandPresidentialEstate20,
    desc: 'Two-story private beachfront manor with 5 master bedrooms, a private nursery room with luxury wooden cribs, private cinema lounge, 12-person dining banquet table, private heated infinity pool, and personal chef-cooked family dinners.',
    specs: {
      sleeping: '4 King suites + 1 quadruple twin room + dedicated infant nursery with wooden crib & baby cam',
      baths: '5 en-suite bathrooms with spa jets, baby changing stations & heated towel rails',
      safety: 'Smart baby video monitor system, biometric gate access, certified lifeguard on request',
      extras: 'Dedicated private butler, private culinary chef, golf buggy for resort cruising & luxury van transfers'
    },
    highlights: [
      'Private 10-seat cinema room for family movie nights',
      'Private chef preparing custom breakfast & dinners daily',
      'Complimentary resort golf carts for easy family transit'
    ]
  }
];

const FamilyRoomsGrid = ({ onOpenBookingModal }) => {
  const [selectedRoom, setSelectedRoom] = useState(familyRooms[0]);
  const [activeTab, setActiveTab] = useState('specs');

  const handleBookRoom = (room) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: room.name,
        ratePerNight: room.price,
        category: 'family',
        badge: room.tag,
        specialRequests: `Requested Stay: ${room.name} (${room.capacity})`
      });
    }
  };

  return (
    <section id="family-rooms" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span>Family Connecting Suites & Multi-Bedroom Stays</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Space to Breathe, Room to Play
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Engineered specifically for family harmony — offering parents peaceful privacy while children revel in bunk slides, gaming setups, and safe splash pools.
          </p>
        </div>

        {/* Room Selector Pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          {familyRooms.map((room) => {
            const isSelected = selectedRoom.id === room.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setSelectedRoom(room)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-emerald-400/50 shadow-lg shadow-emerald-500/25'
                    : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <span>{room.name}</span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-black/40 text-emerald-300">
                  ${room.price}/nt
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Room Detailed Showcase Card */}
        <div className="mt-10 bg-stone-950 rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[540px] bg-stone-900">
              <FamilyImageSlideshow
                images={selectedRoom.images}
                interval={1800}
                alt={selectedRoom.name}
                showBadge={true}
                badgeText={`✨ ${selectedRoom.tag}`}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px] lg:min-h-[540px]"
              />
            </div>

            {/* Room Info & Tab Controls */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                    {selectedRoom.tag}
                  </span>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-white">
                      ${selectedRoom.price}
                    </span>
                    <span className="text-xs text-stone-400 block font-normal">per night / family</span>
                  </div>
                </div>

                <h3 className="mt-2 text-2xl sm:text-3xl font-serif font-bold text-white">
                  {selectedRoom.name}
                </h3>

                <div className="flex items-center gap-4 text-xs text-stone-300 mt-2">
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                    {selectedRoom.size}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    {selectedRoom.capacity}
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {selectedRoom.desc}
                </p>

                {/* Tab Controls: Specs vs Safety vs Highlights */}
                <div className="mt-6 flex border-b border-stone-800">
                  <button
                    type="button"
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2 text-xs font-bold transition-all border-b-2 mr-4 cursor-pointer ${
                      activeTab === 'specs'
                        ? 'border-emerald-400 text-emerald-300'
                        : 'border-transparent text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Suite Specifications
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('safety')}
                    className={`pb-2 text-xs font-bold transition-all border-b-2 mr-4 cursor-pointer ${
                      activeTab === 'safety'
                        ? 'border-emerald-400 text-emerald-300'
                        : 'border-transparent text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Child Safety & Perks
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('highlights')}
                    className={`pb-2 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                      activeTab === 'highlights'
                        ? 'border-emerald-400 text-emerald-300'
                        : 'border-transparent text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    Key Highlights
                  </button>
                </div>

                {/* Tab Contents */}
                <div className="mt-4 min-h-[120px]">
                  {activeTab === 'specs' && (
                    <div className="space-y-2 text-xs text-stone-300">
                      <div className="flex items-start gap-2">
                        <Bed className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Beds:</strong> {selectedRoom.specs.sleeping}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Bath className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Baths:</strong> {selectedRoom.specs.baths}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Tv className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Tech:</strong> {selectedRoom.specs.extras}</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'safety' && (
                    <div className="space-y-2 text-xs text-stone-300">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Safety First:</strong> {selectedRoom.specs.safety}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Baby className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span><strong>Baby Gear Included:</strong> Wooden cribs, highchairs, bottle warmers & strollers provided complimentary on request.</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'highlights' && (
                    <div className="space-y-2 text-xs text-stone-300">
                      {selectedRoom.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Booking CTA Button */}
              <button
                type="button"
                onClick={() => handleBookRoom(selectedRoom)}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Reserve {selectedRoom.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyRoomsGrid;
