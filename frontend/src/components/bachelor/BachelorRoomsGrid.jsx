import React, { useState } from 'react';
import {
  Gamepad2,
  Tv,
  Wifi,
  Bed,
  Beer,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Maximize2,
  Users,
  ShieldCheck,
  Flame,
  Volume2
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import {
  soloTechRoom20,
  duoGamerRoom20,
  penthouseDuplex20,
  squadBunkVilla20
} from './bachelorImagesData';

const bachelorRooms = [
  {
    id: 'solo-tech',
    name: 'Urban Solo Tech Studio',
    tag: 'Best for Solo Nomads & Creators',
    price: 149,
    size: '450 Sq.Ft',
    capacity: '1 - 2 Guests',
    images: soloTechRoom20,
    desc: 'Ergonomically engineered for focused work and high-fidelity relaxation. Features motorized standing desk, Herman Miller Aeron chair, and 65" 4K OLED screen.',
    specs: {
      gaming: 'PS5 Pro with 2 DualSense controllers & GamePass',
      workstation: 'Motorized standing desk + 34" curved 4K monitor + 1 Gbps Fiber',
      bedding: 'King-size pillowtop mattress with cooling graphite memory foam',
      bar: 'Stocked craft beer mini-fridge + Nespresso Vertuo barista machine'
    },
    highlights: [
      '1 Gbps dedicated high-speed fiber connection',
      'Marshall Stanmore III Bluetooth sound system',
      'Smart blackout shades & Philips Hue mood lighting'
    ]
  },
  {
    id: 'duo-gamer',
    name: 'Duo Gamer Loft with Dual PS5 Pro',
    tag: 'Ideal for 2 Bros / Gaming Duo',
    price: 229,
    size: '750 Sq.Ft',
    capacity: '2 - 3 Guests',
    images: duoGamerRoom20,
    desc: 'Two plush Queen beds and side-by-side battle stations with dual 4K 144Hz displays, Dolby Atmos soundbar, and an in-room craft beer tap.',
    specs: {
      gaming: 'Dual PS5 Pro & Xbox Series X rigs with Secretlab Titan chairs',
      workstation: 'Dual side-by-side battle desks with streaming camera setup',
      bedding: '2 Queen-size plush beds with 400-thread count breathable cotton',
      bar: 'In-room craft IPA kegerator tap + cocktail mixing station'
    },
    highlights: [
      'Dual 4K OLED 144Hz gaming screens with low input lag',
      'Dolby Atmos 5.1 surround soundbar with wireless subwoofer',
      'Complimentary welcome craft 6-pack & artisan jerky'
    ]
  },
  {
    id: 'penthouse-duplex',
    name: 'Bachelor Penthouse Duplex & Plunge Pool',
    tag: 'VIP Bachelor Party & Luxury Stay',
    price: 449,
    size: '1,400 Sq.Ft',
    capacity: '4 - 6 Guests',
    images: penthouseDuplex20,
    desc: 'Two-story luxury penthouse with panoramic ocean balcony, heated private plunge pool jacuzzi, terrace BBQ grill, and indoor cocktail bar.',
    specs: {
      gaming: '85" 4K QLED gaming lounge with PS5 Pro & retro arcade cabinet',
      workstation: 'Executive glass desk with panoramic sea view',
      bedding: '2 Master King bedrooms with en-suite spa rain showers',
      bar: 'Full wet bar with draft beer dispenser & ice maker'
    },
    highlights: [
      'Private heated rooftop plunge pool & sun loungers',
      'Outdoor charcoal BBQ grill & patio sound system',
      'VIP Priority Access to Rooftop DJ Pool Parties'
    ]
  },
  {
    id: 'squad-bunk-villa',
    name: 'Squad Bunk Villa & Private Arena',
    tag: 'The Ultimate 6-8 Bro Getaway',
    price: 599,
    size: '1,800 Sq.Ft',
    capacity: '6 - 8 Guests',
    images: squadBunkVilla20,
    desc: '6 soundproof private sleeping pods with personal charging & lighting, custom Italian slate billiard table, 120" 4K laser projector, and poker table.',
    specs: {
      gaming: '4x PS5 Pro tournament setup + 120" 4K Laser Projector',
      workstation: 'Central 8-person conference/gaming battle table',
      bedding: '6 Luxury sound-insulated acoustic sleeping pods with Queen mattresses',
      bar: 'Commercial double-door beverage cooler & snack bar'
    },
    highlights: [
      'Custom slate billiard table & professional poker set',
      'Dual multi-head luxury rain shower bathrooms',
      'Complimentary Squad Welcome BBQ Hamper & Beers'
    ]
  }
];

const BachelorRoomsGrid = ({ onOpenBookingModal }) => {
  const [selectedRoom, setSelectedRoom] = useState(bachelorRooms[0]);
  const [activeTab, setActiveTab] = useState('gaming');

  const handleBookRoom = (room) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: room.name,
        ratePerNight: room.price,
        category: 'batchelor',
        badge: room.tag
      });
    }
  };

  return (
    <section id="rooms-showcase" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Zap className="w-3.5 h-3.5" />
            <span>High-Tech Loft Configurations</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Curated Bachelor Lofts & Suites
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Every square foot is optimized for performance, gaming, deep rest, and effortless entertainment. No compromises.
          </p>
        </div>

        {/* Room Switcher Pills */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {bachelorRooms.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => setSelectedRoom(room)}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                selectedRoom.id === room.id
                  ? 'bg-amber-600 text-white border-amber-400 shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-850 text-stone-300 border-stone-750 hover:border-stone-600 hover:bg-stone-800'
              }`}
            >
              <div className="text-[11px] uppercase font-bold text-amber-300 line-clamp-1">
                {room.tag}
              </div>
              <div className="font-serif text-sm sm:text-base font-bold mt-1 line-clamp-1">
                {room.name}
              </div>
              <div className="text-xs text-stone-300 mt-2 flex items-center justify-between">
                <span>${room.price}/night</span>
                <span>{room.size}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Active Room Detail Showcase Card */}
        <div className="mt-8 bg-stone-850 border border-stone-700 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left: 20-Photo Auto Slideshow with Live Counter & Badges */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto min-h-[420px] bg-stone-900">
              <BachelorImageSlideshow
                images={selectedRoom.images}
                interval={1500}
                alt={selectedRoom.name}
                showBadge={true}
                badgeText={selectedRoom.tag}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[420px]"
              />

              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{selectedRoom.size}</span>
                </div>
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-amber-400" />
                  <span>{selectedRoom.capacity}</span>
                </div>
                <div className="font-serif font-bold text-amber-400 text-sm bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                  ${selectedRoom.price} <span className="text-xs font-normal text-stone-300">/ night</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Inclusions & Specs */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {selectedRoom.name}
                </h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  {selectedRoom.desc}
                </p>

                {/* Specs Tabs */}
                <div className="mt-6 border-b border-stone-750 flex gap-2">
                  {[
                    { id: 'gaming', label: 'Gaming & Audio', icon: Gamepad2 },
                    { id: 'workstation', label: 'Desk & Net', icon: Wifi },
                    { id: 'bedding', label: 'Sleep Quality', icon: Bed },
                    { id: 'bar', label: 'Bar & Treats', icon: Beer }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`pb-2.5 px-2 text-xs font-bold transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
                          activeTab === tab.id
                            ? 'text-amber-400 border-amber-400'
                            : 'text-stone-400 border-transparent hover:text-stone-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Spec Tab Content */}
                <div className="mt-4 p-4 rounded-2xl bg-stone-800 border border-stone-700">
                  <div className="text-xs text-amber-400 font-bold uppercase tracking-wider mb-1">
                    {activeTab === 'gaming' && '🎮 Entertainment Hardware:'}
                    {activeTab === 'workstation' && '⚡ Productivity & Connectivity:'}
                    {activeTab === 'bedding' && '🛏️ Recovery & Ergonomics:'}
                    {activeTab === 'bar' && '🍻 Refreshments & In-Room Bar:'}
                  </div>
                  <div className="text-sm text-stone-200">
                    {selectedRoom.specs[activeTab]}
                  </div>
                </div>

                {/* Highlights List */}
                <div className="mt-5 space-y-2">
                  {selectedRoom.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs sm:text-sm text-stone-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-stone-750 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  ⚡ Zero deposit for verified bachelor members
                </div>
                <button
                  type="button"
                  onClick={() => handleBookRoom(selectedRoom)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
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

export default BachelorRoomsGrid;
