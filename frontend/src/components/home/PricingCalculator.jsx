import React, { useState } from 'react';
import {
  Calculator,
  Sparkles,
  Check,
  ShieldCheck,
  Tag,
  ArrowRight,
  Plus,
  Minus,
  DollarSign
} from 'lucide-react';

const roomOptions = [
  { id: 'batchelor', name: 'Bachelor Room / Loft', price: 180, desc: 'Solo / Friends Stay' },
  { id: 'couple', name: 'Couple Deluxe Suite', price: 320, desc: 'Jacuzzi & Balcony' },
  { id: 'family', name: 'Family Luxury Villa', price: 480, desc: 'Interconnected 2-Bed' },
  { id: 'presidential', name: 'Presidential Penthouse', price: 850, desc: 'VIP Ultra Luxury' }
];

const availableAddons = [
  { id: 'breakfast', name: 'Gourmet Buffet Breakfast', price: 35, perNight: true, icon: '🍳' },
  { id: 'spa', name: 'Ayurvedic Spa & Hydrotherapy', price: 80, perNight: false, icon: '💆' },
  { id: 'transfer', name: 'Airport Rolls-Royce Chauffeur', price: 120, perNight: false, icon: '🚗' },
  { id: 'dinner', name: 'Private Beach Candlelight Setup', price: 95, perNight: false, icon: '🍷' }
];

const PricingCalculator = ({ onOpenBookingModal }) => {
  const [selectedRoom, setSelectedRoom] = useState(roomOptions[1]); // Default Couple
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState(['breakfast', 'spa']);
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'RKLUXURY' || promoCode.trim().toUpperCase() === 'TOP10') {
      setDiscountApplied(true);
    } else {
      alert('Try promo code: RKLUXURY for 15% discount!');
    }
  };

  // Calculations
  const baseRoomTotal = selectedRoom.price * nights;
  
  const addonsTotal = selectedAddons.reduce((acc, addonId) => {
    const addon = availableAddons.find((a) => a.id === addonId);
    if (!addon) return acc;
    return acc + (addon.perNight ? addon.price * nights : addon.price);
  }, 0);

  // Multi-night discount: 10% off for 3+ nights
  const multiNightDiscount = nights >= 3 ? baseRoomTotal * 0.10 : 0;
  const promoDiscount = discountApplied ? (baseRoomTotal + addonsTotal) * 0.15 : 0;
  const totalDiscount = multiNightDiscount + promoDiscount;

  const subtotal = baseRoomTotal + addonsTotal - totalDiscount;
  const taxesAndFees = subtotal * 0.12; // 12% luxury tax & service
  const grandTotal = Math.round(subtotal + taxesAndFees);

  const handleProceed = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        room: selectedRoom.name,
        nights,
        guests,
        total: grandTotal,
        addons: selectedAddons
      });
    }
  };

  return (
    <section id="pricing-calculator" className="py-20 lg:py-28 bg-stone-900 text-white relative overflow-hidden">
      {/* Glow accent */}
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-800 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            <span>Transparent & Guaranteed Rates</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Live Stay Cost & Package Estimator
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light">
            Customize your dates, room categories, and bespoke add-ons in real-time with zero hidden fees.
          </p>
        </div>

        {/* CALCULATOR MAIN INTERACTION CONTAINER */}
        <div className="mt-14 max-w-5xl mx-auto bg-stone-850/90 backdrop-blur-xl border border-stone-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* LEFT: SELECTION CONTROLS (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Step 1: Select Room */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                  1. Choose Room / Suite Type:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {roomOptions.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedRoom.id === room.id
                          ? 'bg-amber-600/20 border-amber-500 shadow-md ring-1 ring-amber-500'
                          : 'bg-stone-800/60 border-stone-700 hover:border-stone-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white">{room.name}</span>
                        <span className="text-xs font-bold text-amber-400">${room.price}/nt</span>
                      </div>
                      <span className="text-xs text-stone-400 block mt-1">{room.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Nights and Guests Steppers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Nights Counter */}
                <div className="bg-stone-800/60 border border-stone-700 p-4 rounded-2xl">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                    Duration (Nights)
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setNights((n) => Math.max(1, n - 1))}
                      className="w-10 h-10 rounded-xl bg-stone-700 hover:bg-amber-600 text-white flex items-center justify-center font-bold transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-serif font-bold text-amber-400">{nights} {nights === 1 ? 'Night' : 'Nights'}</span>
                    <button
                      type="button"
                      onClick={() => setNights((n) => Math.min(30, n + 1))}
                      className="w-10 h-10 rounded-xl bg-stone-700 hover:bg-amber-600 text-white flex items-center justify-center font-bold transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Guests Counter */}
                <div className="bg-stone-800/60 border border-stone-700 p-4 rounded-2xl">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                    Guests Count
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="w-10 h-10 rounded-xl bg-stone-700 hover:bg-amber-600 text-white flex items-center justify-center font-bold transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-serif font-bold text-amber-400">{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(10, g + 1))}
                      className="w-10 h-10 rounded-xl bg-stone-700 hover:bg-amber-600 text-white flex items-center justify-center font-bold transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3: Luxury Add-ons Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                  3. Select Luxury Add-ons & Experiences:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {availableAddons.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3 rounded-xl border flex items-center justify-between text-left transition-all ${
                          isChecked
                            ? 'bg-amber-500/20 border-amber-400/80 text-white'
                            : 'bg-stone-800/40 border-stone-700 text-stone-300 hover:border-stone-600'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{addon.icon}</span>
                          <span className="text-xs font-semibold">{addon.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-amber-300">
                            +${addon.price}
                          </span>
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              isChecked
                                ? 'bg-amber-500 border-amber-500 text-stone-900'
                                : 'border-stone-600'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* RIGHT: LIVE ESTIMATE BREAKDOWN CARD (5 cols) */}
            <div className="lg:col-span-5 bg-stone-900 border border-amber-500/40 p-6 sm:p-7 rounded-3xl flex flex-col justify-between shadow-2xl relative">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <h3 className="font-serif text-lg font-bold text-white">
                    Estimated Summary
                  </h3>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
                    Live Best Quote
                  </span>
                </div>

                {/* Line items */}
                <div className="space-y-2.5 text-xs text-stone-300">
                  <div className="flex justify-between">
                    <span>{selectedRoom.name} ({nights} {nights === 1 ? 'night' : 'nights'})</span>
                    <span className="font-bold text-white">${baseRoomTotal}</span>
                  </div>

                  {addonsTotal > 0 && (
                    <div className="flex justify-between text-stone-300">
                      <span>Selected Experiences ({selectedAddons.length})</span>
                      <span className="font-bold text-white">+${addonsTotal}</span>
                    </div>
                  )}

                  {multiNightDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Multi-Night Discount (10% Off)</span>
                      <span>-${Math.round(multiNightDiscount)}</span>
                    </div>
                  )}

                  {discountApplied && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Promo (RKLUXURY 15% Off)</span>
                      <span>-${Math.round(promoDiscount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-stone-400">
                    <span>Estimated Taxes & Resort Service (12%)</span>
                    <span>+${Math.round(taxesAndFees)}</span>
                  </div>
                </div>

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="pt-2 flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Promo (e.g. RKLUXURY)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1 bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-stone-800 hover:bg-amber-600 border border-stone-700 hover:border-amber-500 rounded-xl text-xs font-bold text-white transition-all"
                  >
                    Apply
                  </button>
                </form>

                {/* Grand Total */}
                <div className="pt-4 border-t border-stone-800">
                  <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                    Total Estimated Amount:
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">
                      ${grandTotal}
                    </span>
                    <span className="text-xs text-stone-400 font-medium">
                      (for {nights} {nights === 1 ? 'night' : 'nights'}, {guests} {guests === 1 ? 'guest' : 'guests'})
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  onClick={handleProceed}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>Reserve This Calculated Package</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-stone-400 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  No pre-payment required. Pay upon check-in.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PricingCalculator;
