import React, { useState } from 'react';
import {
  Calculator,
  Users,
  Calendar,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Percent,
  Plus,
  Minus,
  Utensils,
  Baby,
  Waves,
  Car
} from 'lucide-react';

const roomTiers = [
  { id: 'deluxe', name: 'Deluxe Interconnecting Family Suite', basePrice: 260, maxGuests: 5 },
  { id: 'wonderland', name: 'Kids Wonderland Bunk & Play Suite', basePrice: 340, maxGuests: 6 },
  { id: 'villa', name: 'Royal 3-Bedroom Oceanfront Villa', basePrice: 590, maxGuests: 8 },
  { id: 'presidential', name: 'Grand Presidential Family Estate', basePrice: 920, maxGuests: 12 },
];

const mealPlans = [
  { id: 'bb', name: 'Gourmet Bed & Breakfast', pricePerAdult: 0, pricePerKid: 0, desc: 'Complimentary full hot breakfast buffet included for the entire family daily.' },
  { id: 'hb', name: 'Half-Board Plus (Breakfast + Dinner)', pricePerAdult: 45, pricePerKid: 0, desc: 'Breakfast + 3-course dinner daily. Kids under 12 eat 100% free!' },
  { id: 'ai', name: 'All-Inclusive Ultra Experience', pricePerAdult: 85, pricePerKid: 25, desc: 'All meals, afternoon gelato, pool snacks, craft cocktails for parents & kids mocktails.' },
];

const addonOptions = [
  { id: 'waterpark', name: 'Unlimited Waterpark & Arcade VIP Pass', price: 120, icon: <Waves className="w-4 h-4 text-emerald-400" />, desc: 'Unlimited priority slide access & $50 arcade tokens' },
  { id: 'babysitting', name: 'Certified Babysitting 10-Hour Pack', price: 180, icon: <Baby className="w-4 h-4 text-emerald-400" />, desc: 'Certified pediatric first-aid childcare at your requested hours' },
  { id: 'transfer', name: 'Private Mercedes Luxury Van Airport Transfers', price: 95, icon: <Car className="w-4 h-4 text-emerald-400" />, desc: 'Round-trip with baby car seats pre-installed' }
];

const FamilyPricingCalculator = ({ onOpenBookingModal }) => {
  const [selectedRoom, setSelectedRoom] = useState(roomTiers[0]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(2);
  const [nights, setNights] = useState(4);
  const [selectedMealPlan, setSelectedMealPlan] = useState(mealPlans[1]);
  const [selectedAddons, setSelectedAddons] = useState(['waterpark']);

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  // Calculations
  const roomCost = selectedRoom.basePrice * nights;
  const mealCost = (selectedMealPlan.pricePerAdult * adults + selectedMealPlan.pricePerKid * children) * nights;
  const addonsCost = selectedAddons.reduce((acc, currId) => {
    const addon = addonOptions.find((a) => a.id === currId);
    return acc + (addon ? addon.price : 0);
  }, 0);

  const subtotal = roomCost + mealCost + addonsCost;
  const estimatedSavings = nights >= 4 ? 240 : 120; // Promotional savings on packages
  const finalTotal = subtotal - (nights >= 4 ? 80 : 0);
  const totalGuests = adults + children;
  const perPersonTotal = totalGuests > 0 ? Math.round(finalTotal / totalGuests) : finalTotal;

  const handleBookPackage = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Custom Family Package: ${selectedRoom.name}`,
        ratePerNight: selectedRoom.basePrice,
        category: 'family',
        guests: `${adults + children}`,
        specialRequests: `Configured Family Package: ${selectedRoom.name} | ${nights} Nights | ${adults} Adults, ${children} Children | Meal Plan: ${selectedMealPlan.name} | Addons: ${selectedAddons.join(', ')} | Total: $${finalTotal}`
      });
    }
  };

  return (
    <section id="family-pricing" className="py-20 lg:py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-10 left-1/3 w-[650px] h-[650px] bg-emerald-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] bg-amber-500/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-widest shadow-md">
            <Calculator className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive Prices & Family Package Customizer</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Transparent Prices, Tailored for Your Family
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Customize your family stay in real-time. Choose your suite, guest count, meal plans, and perks with 100% transparent pricing and guaranteed best resort rates.
          </p>
        </div>

        {/* Interactive Customizer Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Controls (Room, Guests, Nights, Meals, Addons) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Select Room Tier */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800">
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-3">
                1. Choose Family Suite Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {roomTiers.map((r) => {
                  const isSelected = selectedRoom.id === r.id;
                  return (
                    <div
                      key={r.id}
                      onClick={() => setSelectedRoom(r)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-lg shadow-emerald-500/10'
                          : 'bg-stone-900/60 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold">{r.name}</h4>
                        <span className="text-[11px] text-stone-400 block mt-0.5">Max {r.maxGuests} guests</span>
                      </div>
                      <span className="text-xs font-bold text-emerald-300 mt-2 block">${r.basePrice}/night</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Guest Count & Stay Nights */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Adults Counter */}
              <div>
                <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                  Adults (18+)
                </label>
                <div className="flex items-center justify-between p-2 rounded-xl bg-stone-900 border border-stone-800">
                  <button
                    type="button"
                    onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-emerald-600 text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-base text-white">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults((prev) => Math.min(6, prev + 1))}
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-emerald-600 text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Children Counter */}
              <div>
                <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                  Children (0-17)
                </label>
                <div className="flex items-center justify-between p-2 rounded-xl bg-stone-900 border border-stone-800">
                  <button
                    type="button"
                    onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-emerald-600 text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-base text-white">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren((prev) => Math.min(6, prev + 1))}
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-emerald-600 text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Nights Counter */}
              <div>
                <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
                  Nights
                </label>
                <div className="flex items-center justify-between p-2 rounded-xl bg-stone-900 border border-stone-800">
                  <button
                    type="button"
                    onClick={() => setNights((prev) => Math.max(1, prev - 1))}
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-emerald-600 text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-base text-white">{nights}</span>
                  <button
                    type="button"
                    onClick={() => setNights((prev) => Math.min(14, prev + 1))}
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-emerald-600 text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Step 3: Meal Plan Selection */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800">
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-3">
                2. Select Meal & Dining Board Plan
              </label>
              <div className="space-y-2.5">
                {mealPlans.map((mp) => {
                  const isSelected = selectedMealPlan.id === mp.id;
                  return (
                    <div
                      key={mp.id}
                      onClick={() => setSelectedMealPlan(mp)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-emerald-950/40 border-emerald-400 text-white shadow-md'
                          : 'bg-stone-900/60 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <div className="pr-4">
                        <div className="flex items-center gap-2">
                          <Utensils className="w-4 h-4 text-emerald-400" />
                          <h4 className="text-xs sm:text-sm font-bold">{mp.name}</h4>
                        </div>
                        <p className="text-[11px] text-stone-400 mt-1">{mp.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-emerald-300">
                          {mp.pricePerAdult === 0 ? 'Included' : `+$${mp.pricePerAdult}/adult/nt`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Addon Services */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800">
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-3">
                3. Add Family Experience Bundles (Optional)
              </label>
              <div className="space-y-2.5">
                {addonOptions.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isChecked
                          ? 'bg-emerald-950/30 border-emerald-400/80 text-white'
                          : 'bg-stone-900/50 border-stone-800 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                            isChecked
                              ? 'bg-emerald-500 border-emerald-400 text-white'
                              : 'border-stone-700 bg-stone-900'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            {addon.icon}
                            <span className="text-xs font-bold text-white">{addon.name}</span>
                          </div>
                          <span className="text-[11px] text-stone-400 block">{addon.desc}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-amber-300 shrink-0 pl-2">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Summary & 1-Click Booking */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-stone-950 to-stone-900 border-2 border-emerald-500/40 shadow-2xl sticky top-24">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Live Price Summary
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                {nights} Nights · {totalGuests} Guests
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-serif font-bold text-white">
              {selectedRoom.name}
            </h3>

            {/* Price Breakdown */}
            <div className="mt-6 space-y-3 text-xs sm:text-sm text-stone-300 border-t border-stone-800 pt-4">
              <div className="flex items-center justify-between">
                <span>Suite Stay ({nights} nights @ ${selectedRoom.basePrice})</span>
                <span className="font-semibold text-white">${roomCost}</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Dining Plan ({selectedMealPlan.name})</span>
                <span className="font-semibold text-white">
                  {mealCost === 0 ? 'Complimentary B&B' : `$${mealCost}`}
                </span>
              </div>

              {addonsCost > 0 && (
                <div className="flex items-center justify-between">
                  <span>Selected Experience Addons</span>
                  <span className="font-semibold text-white">${addonsCost}</span>
                </div>
              )}

              {nights >= 4 && (
                <div className="flex items-center justify-between text-emerald-400 font-semibold">
                  <span>Extended Family Stay Discount</span>
                  <span>-$80 Promo</span>
                </div>
              )}
            </div>

            {/* Total Highlight */}
            <div className="mt-6 pt-6 border-t border-stone-800 flex items-end justify-between">
              <div>
                <span className="text-xs text-stone-400 block">Estimated All-Inclusive Total</span>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-white mt-1">
                  ${finalTotal}
                </div>
                <span className="text-xs text-emerald-400 font-medium">
                  ≈ ${perPersonTotal} per guest for entire trip
                </span>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold">
                  Saves ~${estimatedSavings}
                </span>
              </div>
            </div>

            {/* Book Now Action */}
            <button
              type="button"
              onClick={handleBookPackage}
              className="mt-6 w-full py-4 px-6 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Lock In This Family Package Rate</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-stone-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Zero Booking Fees
              </span>
              <span>•</span>
              <span>Free Cancellation up to 48h prior</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyPricingCalculator;
