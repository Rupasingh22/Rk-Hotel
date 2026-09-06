import React, { useState } from 'react';
import {
  Calculator,
  Users,
  Check,
  Plus,
  ArrowRight,
  Sparkles,
  Zap,
  Percent,
  CalendarCheck,
  Crown
} from 'lucide-react';

const suiteOptions = [
  { id: 'solo', name: 'Urban Solo Tech Studio', price: 149, maxCapacity: 2 },
  { id: 'duo', name: 'Duo Gamer Loft (Dual PS5)', price: 229, maxCapacity: 3 },
  { id: 'penthouse', name: 'Bachelor Penthouse Duplex', price: 449, maxCapacity: 6 },
  { id: 'squad-villa', name: 'Squad Bunk Villa (6 Pods)', price: 599, maxCapacity: 8 }
];

const squadAddons = [
  { id: 'cabana', name: 'VIP Rooftop Cabana & Bottle Service', price: 250, desc: 'Grey Goose / Macallan bottle parade + DJ VIP booth' },
  { id: 'jetski', name: '300HP Jet Ski Ocean Safari (2 Skis)', price: 240, desc: '60-min wave jumping + 4K GoPro action footage' },
  { id: 'keg', name: 'In-Room Craft IPA Keg & Smash Burgers', price: 160, desc: 'Fresh 20L craft beer keg + 8 double wagyu burgers' },
  { id: 'iv-detox', name: 'In-Suite IV Vitamin Recovery (Squad)', price: 280, desc: 'Rapid 30-min nurse-administered hangover reset' },
  { id: 'convoy', name: 'VIP Luxury Sprinter / Maybach Airport Convoy', price: 180, desc: 'Round-trip private terminal pickup with chilled beers' }
];

const BachelorSquadCalculator = ({ onOpenBookingModal }) => {
  const [squadSize, setSquadSize] = useState(4);
  const [nights, setNights] = useState(3);
  const [selectedSuite, setSelectedSuite] = useState(suiteOptions[2]); // Penthouse default
  const [selectedAddons, setSelectedAddons] = useState(['cabana', 'jetski', 'keg']);

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  // Calculations
  const roomCost = selectedSuite.price * nights;
  const addonsCost = selectedAddons.reduce((acc, id) => {
    const item = squadAddons.find((a) => a.id === id);
    return acc + (item ? item.price : 0);
  }, 0);

  const subtotal = roomCost + addonsCost;
  const discountPercent = selectedAddons.length >= 3 ? 12 : 5;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const finalTotal = subtotal - discountAmount;

  const costPerBro = Math.round(finalTotal / squadSize);
  const costPerBroPerNight = Math.round(costPerBro / nights);

  const handleBookSquad = () => {
    if (onOpenBookingModal) {
      const addonNames = selectedAddons
        .map((id) => squadAddons.find((a) => a.id === id)?.name)
        .filter(Boolean)
        .join(', ');

      onOpenBookingModal({
        roomTitle: `Squad Getaway: ${selectedSuite.name} (${squadSize} Bros, ${nights}N) + [${addonNames}]`,
        ratePerNight: selectedSuite.price,
        category: 'batchelor',
        badge: `$${costPerBro}/bro Total Split`
      });
    }
  };

  return (
    <section id="squad-calculator" className="py-20 lg:py-28 bg-stone-950 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Trip Estimator</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            Squad Stay Builder & Cost Splitter
          </h2>
          <p className="mt-4 text-stone-300 text-base sm:text-lg font-light leading-relaxed">
            Planning a guys' weekend or bachelor party? Configure your suite, add nightlife perks, and see exactly what each member of your squad pays.
          </p>
        </div>

        {/* Calculator Widget Box */}
        <div className="mt-12 bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Controls: Squad size, Suite, Nights, Addons (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Step 1: Squad Size */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>1. Number of Bros in Squad:</span>
                  </label>
                  <span className="text-xs font-bold text-white bg-stone-800 px-3 py-1 rounded-full border border-stone-700">
                    {squadSize} Bros
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSquadSize(size)}
                      className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        squadSize === size
                          ? 'bg-amber-600 text-white ring-2 ring-amber-400 shadow-md'
                          : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-750'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Duration */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    2. Duration of Stay:
                  </label>
                  <span className="text-xs font-bold text-white bg-stone-800 px-3 py-1 rounded-full border border-stone-700">
                    {nights} Nights
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  {[1, 2, 3, 4, 5, 7].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setNights(num)}
                      className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        nights === num
                          ? 'bg-amber-600 text-white ring-2 ring-amber-400 shadow-md'
                          : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-750'
                      }`}
                    >
                      {num}N
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Loft Configuration */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 block">
                  3. Select Loft Configuration:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {suiteOptions.map((suite) => (
                    <button
                      key={suite.id}
                      type="button"
                      onClick={() => setSelectedSuite(suite)}
                      className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                        selectedSuite.id === suite.id
                          ? 'bg-amber-600/20 text-white border-amber-400 ring-2 ring-amber-400 shadow-md'
                          : 'bg-stone-850 text-stone-300 border-stone-750 hover:border-stone-600'
                      }`}
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-bold">{suite.name}</div>
                        <div className="text-[11px] text-stone-400 mt-0.5">
                          ${suite.price}/night &bull; Up to {suite.maxCapacity} guests
                        </div>
                      </div>
                      {selectedSuite.id === suite.id && (
                        <Check className="w-4 h-4 text-amber-400 shrink-0 ml-2" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Add-on Perks */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 block">
                  4. Add Squad Upgrades & Perks:
                </label>
                <div className="space-y-2.5">
                  {squadAddons.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          isChecked
                            ? 'bg-amber-600/15 border-amber-500 text-white'
                            : 'bg-stone-850 border-stone-750 text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 shrink-0 ${
                              isChecked
                                ? 'bg-amber-500 text-white'
                                : 'bg-stone-750 border border-stone-600'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <div className="text-xs sm:text-sm font-bold">{addon.name}</div>
                            <div className="text-[11px] text-stone-400 mt-0.5">{addon.desc}</div>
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

            {/* Right Split Cost Card (5 cols) */}
            <div className="lg:col-span-5 bg-stone-850 rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl flex flex-col justify-between space-y-6 sticky top-24">
              <div>
                <div className="flex items-center justify-between border-b border-stone-750 pb-4">
                  <h3 className="font-serif text-xl font-bold text-white">
                    Squad Cost Breakdown
                  </h3>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                    Split for {squadSize} Bros
                  </span>
                </div>

                {/* Big Per Person Highlight Banner */}
                <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-700 text-white text-center shadow-lg">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-100">
                    Cost Per Squad Member:
                  </div>
                  <div className="font-serif text-4xl sm:text-5xl font-bold mt-1">
                    ${costPerBro}
                  </div>
                  <div className="text-xs text-amber-100 mt-1 font-medium">
                    That's only <strong className="text-white font-bold">${costPerBroPerNight} / night</strong> per bro for {nights} nights!
                  </div>
                </div>

                {/* Line Item Breakdown */}
                <div className="mt-6 space-y-2.5 text-xs sm:text-sm text-stone-300">
                  <div className="flex justify-between">
                    <span>{selectedSuite.name} ({nights}N)</span>
                    <span className="font-bold text-white">${roomCost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Squad Upgrades ({selectedAddons.length} perks)</span>
                    <span className="font-bold text-white">${addonsCost}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-semibold bg-emerald-950/50 p-2 rounded-xl border border-emerald-500/30">
                    <span>Squad Bundle Discount ({discountPercent}%)</span>
                    <span>-${discountAmount}</span>
                  </div>
                  <div className="pt-3 border-t border-stone-750 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-white">Total Squad Bill:</span>
                    <span className="font-serif text-2xl font-bold text-amber-400">${finalTotal}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleBookSquad}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-sm shadow-xl shadow-amber-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Lock In Squad Rate (${costPerBro}/bro)</span>
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorSquadCalculator;
