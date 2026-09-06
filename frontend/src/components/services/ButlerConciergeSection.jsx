import React, { useState } from 'react';
import {
  Users,
  Bed,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Moon,
  Droplet,
  Feather
} from 'lucide-react';

const butlerPrivileges = [
  {
    title: 'Bespoke Wardrobe & Luggage Care',
    desc: 'Complete unpacking on arrival, delicate garment steaming, Italian shoe polish, and tissue-wrapped departure packing.',
    icon: Feather
  },
  {
    title: 'Evening Hydro & Aromatherapy Bath Rituals',
    desc: 'Customized hydro-jet tubs drawn at your preferred temperature with organic Himalayan salts and fresh damask rose petals.',
    icon: Droplet
  },
  {
    title: 'Silver-Service In-Suite Breakfast',
    desc: 'Fine bone china dining served on your terrace or in bed at any specified hour with freshly squeezed juices and barista roasts.',
    icon: Sparkles
  },
  {
    title: 'Bespoke Private Itinerary Management',
    desc: 'Les Clefs d’Or concierge coordination for VIP access, private museum viewings, helicopter bookings, and restaurant tables.',
    icon: HeartHandshake
  }
];

const pillowOptions = [
  { id: 'goose', name: 'Hungarian White Goose Down', desc: 'Ultra-soft, cloud-like loft for stomach & back sleepers', firmness: 'Plush & Soft' },
  { id: 'memory', name: 'Bamboo Charcoal Gel Memory Foam', desc: 'Ergonomic cervical support with active cooling channels', firmness: 'Medium-Firm' },
  { id: 'silk', name: 'Hypoallergenic Mulberry Silk Microfiber', desc: 'Silky, allergy-neutral support with temperature regulation', firmness: 'Medium' },
  { id: 'buckwheat', name: 'Organic Ayurvedic Buckwheat Hull', desc: 'Natural contouring with continuous air circulation', firmness: 'Firm Therapeutic' }
];

const fragranceOptions = [
  { id: 'lavender', name: 'French Highland Lavender & Cedarwood', mood: 'Deep Delta Sleep & Stress Relief', note: 'Calming Floral' },
  { id: 'jasmine', name: 'Royal Night-Blooming Jasmine & White Tea', mood: 'Sensual Relaxing Atmosphere', note: 'Sweet Botanical' },
  { id: 'sandalwood', name: 'Mysore Sandalwood & Bergamot Mist', mood: 'Grounding Vedic Harmony', note: 'Warm Woody' },
  { id: 'mint', name: 'Coastal Eucalyptus & Marine Ocean Breeze', mood: 'Clear Airway & Awakening Energy', note: 'Fresh Crisp' }
];

const ButlerConciergeSection = ({ onOpenBookingModal }) => {
  const [selectedPillow, setSelectedPillow] = useState(pillowOptions[0]);
  const [selectedFragrance, setSelectedFragrance] = useState(fragranceOptions[0]);

  const handleRequestSetup = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Bespoke Sleep Request: ${selectedPillow.name} + ${selectedFragrance.name}`,
        ratePerNight: 0,
        badge: 'Butler Service'
      });
    }
  };

  return (
    <section id="butler-service" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Users className="w-3.5 h-3.5" />
            <span>British Butler Guild Standards</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            24/7 Royal Butler & Concierge Privileges
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Every moment of your stay is anticipated before you even speak it. Enjoy discreet, intuitive white-glove hospitality that transforms your suite into a sanctuary of effortless luxury.
          </p>
        </div>

        {/* 4 Pillars of Butler Care */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {butlerPrivileges.map((priv, idx) => {
            const Icon = priv.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-stone-850 border border-stone-700/80 hover:border-amber-500/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                  {priv.title}
                </h4>
                <p className="text-xs text-stone-300 mt-2 leading-relaxed font-light">
                  {priv.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* INTERACTIVE CUSTOM SLEEP & FRAGRANCE SELECTOR WIDGET */}
        <div className="mt-16 bg-gradient-to-br from-stone-850 via-stone-800 to-stone-850 rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-stone-700 pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Moon className="w-3.5 h-3.5" />
                <span>Interactive Suite Sleep Ritual Customizer</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Customize Your Bedtime Sanctuary
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-1">
                Select your preferred ergonomic pillow profile and room aroma mist. Your personal butler will prepare your suite prior to evening turndown.
              </p>
            </div>
            <div className="hidden lg:block text-right">
              <span className="text-xs text-amber-400 font-semibold bg-stone-900/80 px-4 py-2 rounded-xl border border-amber-500/30">
                ⭐ Complimentary For All Suites
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Step 1: Pillow selection */}
            <div className="lg:col-span-6 space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Bed className="w-4 h-4" />
                <span>Step 1: Choose Pillow Material</span>
              </label>
              <div className="space-y-2.5">
                {pillowOptions.map((pillow) => (
                  <button
                    key={pillow.id}
                    type="button"
                    onClick={() => setSelectedPillow(pillow)}
                    className={`w-full p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      selectedPillow.id === pillow.id
                        ? 'bg-amber-600/20 border-amber-400 text-white shadow-md'
                        : 'bg-stone-900/60 border-stone-700 text-stone-300 hover:border-stone-500'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{pillow.name}</div>
                      <div className="text-xs text-stone-400 mt-0.5">{pillow.desc}</div>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-amber-300 bg-black/40 px-2.5 py-1 rounded-md border border-white/10 shrink-0 ml-2">
                      {pillow.firmness}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Fragrance selection */}
            <div className="lg:col-span-6 space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Droplet className="w-4 h-4" />
                <span>Step 2: Choose Essential Scent & Linen Mist</span>
              </label>
              <div className="space-y-2.5">
                {fragranceOptions.map((frag) => (
                  <button
                    key={frag.id}
                    type="button"
                    onClick={() => setSelectedFragrance(frag)}
                    className={`w-full p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                      selectedFragrance.id === frag.id
                        ? 'bg-amber-600/20 border-amber-400 text-white shadow-md'
                        : 'bg-stone-900/60 border-stone-700 text-stone-300 hover:border-stone-500'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-white">{frag.name}</div>
                      <div className="text-xs text-stone-400 mt-0.5">{frag.mood}</div>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-amber-300 bg-black/40 px-2.5 py-1 rounded-md border border-white/10 shrink-0 ml-2">
                      {frag.note}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Live Preview Summary Strip */}
          <div className="mt-8 p-5 rounded-2xl bg-stone-900/90 border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">Your Custom Suite Configuration:</div>
              <div className="text-sm font-semibold text-white mt-1">
                🛏️ {selectedPillow.name} &bull; 🌸 {selectedFragrance.name}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRequestSetup}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Save & Request Butler Setup</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ButlerConciergeSection;
