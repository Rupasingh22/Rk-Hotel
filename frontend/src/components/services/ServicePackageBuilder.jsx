import React, { useState } from 'react';
import {
  Sparkles,
  Calculator,
  Check,
  Plus,
  ArrowRight,
  ShieldCheck,
  Percent,
  CalendarCheck,
  Crown
} from 'lucide-react';

const suiteTiers = [
  { id: 'bachelor', name: 'Bachelor High-Tech Loft', price: 149, icon: '⚡' },
  { id: 'couple', name: 'Couple Royal Honeymoon Suite', price: 299, icon: '🥂' },
  { id: 'family', name: 'Family Royal Eco-Villa (2BR)', price: 449, icon: '🌴' },
  { id: 'presidential', name: 'Imperial Presidential Penthouse', price: 799, icon: '👑' }
];

const availableAddons = [
  {
    id: 'spa',
    name: 'Royal Ayurvedic Spa & Hydrobath (Couples)',
    price: 180,
    desc: '90-min synchronized herbal massage with thermal hydro pool pass'
  },
  {
    id: 'yacht',
    name: '55-Ft Private Sunset Yacht Cruise',
    price: 450,
    desc: '3-hour catamaran voyage with sommelier & Moët & Chandon champagne'
  },
  {
    id: 'maybach',
    name: 'Airport Rolls-Royce / Maybach Escort',
    price: 90,
    desc: 'Round-trip tarmac arrival & departure with executive chauffeur'
  },
  {
    id: 'gazebo',
    name: 'Private Beach Gazebo 7-Course Dinner',
    price: 250,
    desc: 'Candlelit silk pavilion with fresh seafood feast & solo violinist'
  },
  {
    id: 'butler',
    name: '24/7 Dedicated Personal Butler Guild',
    price: 120,
    desc: 'Discreet round-the-clock wardrobe, packing & silver in-suite service'
  },
  {
    id: 'helipad',
    name: 'Rooftop Helipad (H-4) VIP Skyline Flight',
    price: 650,
    desc: 'Airbus twin-engine scenic coastal flight directly from resort roof'
  }
];

const ServicePackageBuilder = ({ onOpenBookingModal }) => {
  const [selectedTier, setSelectedTier] = useState(suiteTiers[1]);
  const [nights, setNights] = useState(3);
  const [selectedAddons, setSelectedAddons] = useState(['spa', 'maybach', 'gazebo']);

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  // Pricing calculations
  const roomTotal = selectedTier.price * nights;
  const addonsTotal = selectedAddons.reduce((acc, id) => {
    const item = availableAddons.find((a) => a.id === id);
    return acc + (item ? item.price : 0);
  }, 0);

  const subtotal = roomTotal + addonsTotal;

  // Bundle discount
  let discountPercent = 0;
  if (selectedAddons.length >= 4) {
    discountPercent = 15;
  } else if (selectedAddons.length >= 2) {
    discountPercent = 10;
  }

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = subtotal - discountAmount;

  const handleBookPackage = () => {
    if (onOpenBookingModal) {
      const addonNames = selectedAddons
        .map((id) => availableAddons.find((a) => a.id === id)?.name)
        .filter(Boolean)
        .join(', ');

      onOpenBookingModal({
        roomTitle: `Custom VIP Package: ${selectedTier.name} (${nights} Nights) + [${addonNames}]`,
        ratePerNight: selectedTier.price,
        category: selectedTier.id,
        badge: `${discountPercent}% VIP Discount Applied`
      });
    }
  };

  return (
    <section id="package-builder" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Experience Builder</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Build Your Bespoke Luxury Stay Package
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Customize your accommodations, select tailor-made experiences, and unlock exclusive bundle privileges with instant price transparency.
          </p>
        </div>

        {/* Builder Container */}
        <div className="mt-12 bg-stone-850 border border-stone-700 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Controls: Suite Tier, Nights, Addons (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Step 1: Suite Selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 block">
                  1. Select Accommodation Category:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {suiteTiers.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                        selectedTier.id === tier.id
                          ? 'bg-amber-600 text-white border-amber-400 shadow-md ring-2 ring-amber-400'
                          : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:border-stone-500'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{tier.icon}</span>
                        <div>
                          <div className="text-xs sm:text-sm font-bold">{tier.name}</div>
                          <div className="text-[11px] opacity-80">${tier.price} / night</div>
                        </div>
                      </div>
                      {selectedTier.id === tier.id && (
                        <Check className="w-4 h-4 text-white shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Duration Selector */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    2. Select Duration of Stay:
                  </label>
                  <span className="text-xs font-bold text-white bg-stone-800 px-3 py-1 rounded-full border border-stone-700">
                    {nights} {nights === 1 ? 'Night' : 'Nights'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5, 7, 10].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNights(num)}
                      className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        nights === num
                          ? 'bg-amber-600 text-white ring-2 ring-amber-400 shadow-md'
                          : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-700'
                      }`}
                    >
                      {num}N
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Add-on Experiences Checkboxes */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    3. Add Tailor-Made Experiences:
                  </label>
                  <span className="text-xs text-stone-400">
                    {selectedAddons.length} Selected
                  </span>
                </div>

                <div className="space-y-2.5">
                  {availableAddons.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isChecked
                            ? 'bg-amber-600/15 border-amber-500 text-white'
                            : 'bg-stone-800/60 border-stone-700/80 text-stone-300 hover:border-stone-600'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-amber-500 text-white'
                                : 'bg-stone-700 border border-stone-600'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-bold text-white">
                              {addon.name}
                            </div>
                            <div className="text-[11px] text-stone-400 mt-0.5">
                              {addon.desc}
                            </div>
                          </div>
                        </div>

                        <div className="text-xs font-bold text-amber-400 shrink-0">
                          +${addon.price}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Summary & Price Breakdown Card (5 cols) */}
            <div className="lg:col-span-5 bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-700/80 shadow-2xl flex flex-col justify-between space-y-6 sticky top-24">
              <div>
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <h3 className="font-serif text-xl font-bold text-white">
                    Package Cost Summary
                  </h3>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                    Live Calculator
                  </span>
                </div>

                {/* Line Items */}
                <div className="mt-6 space-y-3 text-xs sm:text-sm text-stone-300">
                  <div className="flex justify-between">
                    <span>{selectedTier.name} ({nights} nights @ ${selectedTier.price})</span>
                    <span className="font-bold text-white">${roomTotal}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Selected Experiences ({selectedAddons.length} items)</span>
                    <span className="font-bold text-white">${addonsTotal}</span>
                  </div>

                  {discountPercent > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold bg-emerald-950/40 p-2 rounded-xl border border-emerald-500/30">
                      <span className="flex items-center gap-1.5">
                        <Percent className="w-3.5 h-3.5" />
                        <span>VIP Experience Bundle Savings ({discountPercent}%)</span>
                      </span>
                      <span>-${discountAmount}</span>
                    </div>
                  )}

                  <div className="pt-4 border-t border-stone-800 flex justify-between items-baseline">
                    <span className="text-base font-bold text-white">Estimated Total:</span>
                    <div className="text-right">
                      <span className="font-serif text-3xl font-bold text-amber-400">
                        ${finalTotal}
                      </span>
                      <div className="text-[10px] text-stone-400 mt-0.5">
                        Includes all luxury resort taxes & butler service
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bundle Perk Alert */}
                <div className="mt-6 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
                  <Crown className="w-5 h-5 shrink-0 text-amber-400" />
                  <span>
                    {selectedAddons.length < 2
                      ? 'Add 1 more experience to unlock 10% Bundle Discount!'
                      : selectedAddons.length < 4
                      ? 'Add 2 more experiences to unlock 15% VIP Elite Discount!'
                      : '⭐ Maximum 15% VIP Elite Bundle Discount Applied!'}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleBookPackage}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Reserve Custom Experience</span>
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicePackageBuilder;
