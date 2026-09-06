import React, { useState } from 'react';
import {
  Beer,
  UtensilsCrossed,
  Coffee,
  Clock,
  CheckCircle2,
  ArrowRight,
  Flame,
  Sparkles,
  Zap,
  ShoppingBag
} from 'lucide-react';
import BachelorImageSlideshow from './BachelorImageSlideshow';
import {
  taproomPub20,
  voltCafe20,
  midnightMunchies20
} from './bachelorImagesData';

const diningSpots = [
  {
    id: 'pub',
    name: 'The Taproom & Sports Gastropub',
    tag: '16 Craft Taps • 8K Sports Screens',
    timing: '11:00 AM – 03:00 AM',
    images: taproomPub20,
    desc: 'The social hub for live Premier League, NBA, and F1 races with 16 craft beers on tap, double smash burgers, and smoked buffalo wings.',
    featuredMenu: [
      { name: 'Double Dry-Aged Wagyu Smash Burger', price: '$18', desc: 'Brioche bun, smoked cheddar, secret bacon jam' },
      { name: 'Smoked Crispy Korean Wings (12pc)', price: '$16', desc: 'Gochujang honey glaze, toasted sesame & scallions' },
      { name: 'Craft IPA Flight (4 Tasters)', price: '$14', desc: 'Hazy New England, West Coast & Tropical sours' }
    ]
  },
  {
    id: 'cafe',
    name: 'Volt 24/7 Espresso & Protein Fuel Bar',
    tag: 'Nitro Brews & Muscle Recovery',
    timing: 'Open 24 Hours',
    images: voltCafe20,
    desc: 'High-octane specialty coffee roasted in-house, nitro cold brews on tap, and custom whey protein smoothies designed for recovery.',
    featuredMenu: [
      { name: 'Draft Nitrogen Cold Brew', price: '$6', desc: 'Single-origin Colombian beans steeped for 24 hours' },
      { name: 'Monster 40g Whey Protein Shake', price: '$9', desc: 'Peanut butter, banana, creatine & oat milk' },
      { name: 'Prosciutto & Truffle Scrambled Croissant', price: '$12', desc: 'Organic free-range eggs on French butter pastry' }
    ]
  },
  {
    id: 'midnight',
    name: 'Midnight Munchies 24/7 Loft Delivery',
    tag: 'Fast 20-Min Doorstep Delivery',
    timing: '10:00 PM – 06:00 AM',
    images: midnightMunchies20,
    desc: 'Crave late-night comfort food while gaming or after the rooftop club? Order gourmet sourdough pizzas, ramen bowls, and loaded fries directly to your suite.',
    featuredMenu: [
      { name: 'Fire-Baked Truffle Pepperoni Pizza', price: '$20', desc: 'San Marzano tomatoes, fior di latte, hot honey drizzle' },
      { name: 'Tokyo Midnight Tonkotsu Ramen', price: '$17', desc: '20-hour pork broth, chashu belly & ajitsuke tamago' },
      { name: 'Loaded Parmesan Garlic Truffle Fries', price: '$11', desc: 'Crispy hand-cut fries with house garlic aioli' }
    ]
  }
];

const BachelorDining = ({ onOpenBookingModal }) => {
  const [activeSpot, setActiveSpot] = useState(diningSpots[0]);

  return (
    <section id="dining-fuel" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Beer className="w-3.5 h-3.5 text-amber-700" />
            <span>Craft Pubs & 24/7 Food</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            High-Octane Dining & 24/7 Fuel
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            No stuffy dress codes or rigid hours. Enjoy hearty craft burgers, artisan specialty coffee, and 24/7 midnight food delivered right to your gaming desk.
          </p>
        </div>

        {/* Spot Navigation Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {diningSpots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveSpot(spot)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeSpot.id === spot.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{spot.name.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Dining Showcase Card with 20-Photo Auto Slideshow */}
        <div className="mt-10 bg-stone-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-stone-800 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* 20-Image Auto Slideshow */}
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <BachelorImageSlideshow
                images={activeSpot.images}
                interval={1500}
                alt={activeSpot.name}
                showBadge={true}
                badgeText={activeSpot.tag}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />

              <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-xs text-white">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{activeSpot.timing}</span>
                </div>
              </div>
            </div>

            {/* Menu Highlights */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {activeSpot.name}
                </h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                  {activeSpot.desc}
                </p>

                {/* Menu list */}
                <div className="mt-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Fan Favorite Items:</span>
                  </div>

                  {activeSpot.featuredMenu.map((item, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{item.name}</div>
                        <div className="text-xs text-stone-400 mt-0.5">{item.desc}</div>
                      </div>
                      <div className="font-serif font-bold text-amber-400 text-base shrink-0">
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">
                  📱 Order seamlessly via your in-suite tablet
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenBookingModal) {
                      onOpenBookingModal({
                        roomTitle: `Table/Meal Reservation: ${activeSpot.name}`,
                        ratePerNight: 0,
                        badge: 'Bachelor Dining'
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Reserve Table / Inquire</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default BachelorDining;
