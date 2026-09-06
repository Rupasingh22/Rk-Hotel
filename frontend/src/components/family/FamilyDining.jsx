import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  Heart,
  Baby,
  Smile
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyDining20 } from './familyImagesData';

const diningVenues = [
  {
    id: 'coral-buffet',
    name: 'The Grand Coral International Buffet',
    tag: 'Live Stations · Kids Buffet · Oceanfront',
    timing: 'Breakfast: 6:30–10:30 AM | Dinner: 6:00–10:00 PM',
    images: familyDining20,
    desc: 'An epic culinary world tour featuring 8 live cooking stations: Italian wood-fired Neapolitan pizza, fresh handmade pasta, sizzling wok stir-fries, ocean seafood paella, and prime carvery. Features a whimsical low-height Kids Buffet with healthy finger foods and fun treats.',
    sampleMenus: [
      { item: 'Hand-tossed Wood-Fired Margherita & Pepperoni Pizza', note: 'Kids favorite made fresh to order in 90 seconds' },
      { item: 'Slow-Roasted Herb Australian Prime Rib', note: 'Carved live with red wine jus & buttered mash' },
      { item: 'Dedicated Kids Mini Buffet Counter', note: 'Mini sliders, fruit skewers, rainbow pasta & frozen yogurt' }
    ]
  },
  {
    id: 'seaside-bbq',
    name: 'Seaside Family BBQ & Grill Garden',
    tag: 'Al Fresco · Family Sharing Boards · Live Music',
    timing: '5:30 PM – 10:30 PM Daily',
    images: familyDining20,
    desc: 'Dine with sand between your toes under swaying palm lanterns. Enjoy massive family sharing platters piled high with char-grilled tiger prawns, tender baby back ribs, grilled sweet corn, and artisan house burgers, complemented by live steel-drum island music.',
    sampleMenus: [
      { item: 'Family Coral Feast Board for 4-6', note: 'Grilled king prawns, calamari, glazed ribs, charred corn & fries' },
      { item: 'Kids Homemade Angus Burger & Sweet Potato Fries', note: 'Served on toasted brioche with organic honey-dill dip' },
      { item: 'Giant Chocolate Brownie Sundae for the Table', note: 'Vanilla bean gelato, warm fudge, strawberries & sprinkles' }
    ]
  },
  {
    id: 'in-villa-chef',
    name: 'In-Villa Private Chef & Family Feast',
    tag: 'Maximum Comfort · Custom Menus · 24/7 Butler',
    timing: 'Available Any Hour (2-Hour Advance Notice)',
    images: familyDining20,
    desc: 'The ultimate zero-stress dining for parents: a personal chef prepares a bespoke multicourse meal in your villa kitchen or balcony grill while kids play safely in the adjoining living room. Clean-up handled 100% by your dedicated butler.',
    sampleMenus: [
      { item: 'Custom 4-Course Family Table Banquet', note: 'Tailored precisely to your family\'s dietary tastes' },
      { item: 'Puree & Toddler Fresh Organic Menu', note: 'Steam-cooked fresh organic vegetables and fruit purees' },
      { item: 'Allergy-Safe Preparation Guarantee', note: '100% gluten-free, nut-free, and dairy-free options' }
    ]
  }
];

const FamilyDining = ({ onOpenBookingModal }) => {
  const [activeVenue, setActiveVenue] = useState(diningVenues[0]);

  const handleBookTable = (venue) => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Family Dining: ${venue.name}`,
        category: 'family',
        specialRequests: `Reserved Family Dining: ${venue.name} (${venue.timing})`
      });
    }
  };

  return (
    <section id="family-dining" className="py-20 lg:py-28 bg-white text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-widest">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Family Dining Arrangements & Grand Feasts</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Flavors That Bring Everyone to the Table
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Stress-free family dining where picky eaters rejoice, gourmet parents indulge, and toddlers are welcomed with comfortable highchairs and smiles.
          </p>
        </div>

        {/* Kids Eat Free Promo Banner */}
        <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-emerald-700/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Baby className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base">Kids Under 6 Eat 100% Free!</span>
              <p className="text-xs text-emerald-100">Children 6-12 receive 50% off all buffets and à la carte dining resort-wide.</p>
            </div>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-white text-emerald-800 font-bold text-xs uppercase tracking-wide shrink-0">
            Automatically Applied
          </span>
        </div>

        {/* Venue Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {diningVenues.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActiveVenue(v)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeVenue.id === v.id
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {v.name}
            </button>
          ))}
        </div>

        {/* Active Venue Layout */}
        <div className="mt-8 bg-stone-50 rounded-3xl overflow-hidden border border-stone-200 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[480px] bg-stone-900">
              <FamilyImageSlideshow
                images={activeVenue.images}
                interval={1800}
                alt={activeVenue.name}
                showBadge={true}
                badgeText={activeVenue.tag}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px] lg:min-h-[480px]"
              />
              <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
                <div className="bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{activeVenue.timing}</span>
                </div>
              </div>
            </div>

            {/* Info & Sample Menu */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
                  {activeVenue.tag}
                </span>
                <h3 className="mt-1 text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                  {activeVenue.name}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {activeVenue.desc}
                </p>

                {/* Sample Menus */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-3">
                    Featured Family Favorites
                  </h4>
                  <div className="space-y-3">
                    {activeVenue.sampleMenus.map((sm, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-white border border-stone-200/80">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="text-xs sm:text-sm font-bold text-stone-800">{sm.item}</span>
                        </div>
                        <p className="mt-1 text-xs text-stone-500 pl-6">{sm.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleBookTable(activeVenue)}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-700/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Reserve Family Table at {activeVenue.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyDining;
