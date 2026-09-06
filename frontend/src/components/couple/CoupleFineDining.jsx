import React, { useState } from 'react';
import { UtensilsCrossed, Heart, Flame, Clock, CheckCircle2, ShoppingBag, Star, Wine } from 'lucide-react';
import CoupleImageSlideshow from './CoupleImageSlideshow';
import { fineDining20, rooftopBar20 } from './coupleImagesData';

const diningVenues = [
  {
    id: 'aurora',
    name: 'Aurora — Oceanview Fine Dining',
    tag: 'Candlelit · Ocean Panorama · Tasting Menu',
    timing: '6:30 PM – 11:30 PM',
    images: fineDining20,
    desc: 'Award-winning Mediterranean fine dining set above the ocean with floor-to-ceiling views, a 7-course couples tasting menu, and a live classical duo serenading your table.',
    featuredMenu: [
      { name: 'Seared Wagyu Tenderloin & Truffle Jus', price: '$58', desc: 'A5 Japanese Wagyu, black truffle sauce, charred asparagus' },
      { name: 'Lobster Bisque with Brandy Cream', price: '$32', desc: 'Boston lobster, saffron foam, micro herbs, crusty sourdough' },
      { name: 'Couples Dessert Sharing Platter', price: '$28', desc: 'Belgian chocolate fondant, crème brûlée, macaron tower' }
    ]
  },
  {
    id: 'cabana',
    name: 'Cabana Rooftop Sunset Bar & Grill',
    tag: 'Al Fresco · Sunset Views · Cocktails',
    timing: '4:00 PM – 11:00 PM',
    images: rooftopBar20,
    desc: 'Golden hour cocktails and grilled Mediterranean platters under open skies with panoramic coastline views, firepit seating, and live acoustic guitar at sunset.',
    featuredMenu: [
      { name: 'Whole Grilled Sea Bass with Lemon Butter', price: '$38', desc: 'Caught daily, capers, cherry tomatoes & herb oil drizzle' },
      { name: 'Truffle Burrata & Heirloom Tomato Salad', price: '$22', desc: 'Buffalo burrata, aged balsamic, candied walnuts' },
      { name: 'Signature Sunset Cocktail for Two', price: '$24', desc: 'House rosé sangria, fresh peach, lavender syrup, prosecco' }
    ]
  },
  {
    id: 'inroom',
    name: 'In-Suite Candlelit Private Dinner',
    tag: '24/7 Butler Service · Maximum Privacy',
    timing: 'Any Hour You Choose',
    images: fineDining20,
    desc: 'The ultimate private dining experience delivered directly to your suite by a personal butler — custom menu design, tablecloth setup with rose petals, champagne chiller, and candles.',
    featuredMenu: [
      { name: 'Chef\'s Surprise 5-Course Private Menu', price: '$120/person', desc: 'Custom curated menu by Executive Chef — market fresh' },
      { name: 'Couples Champagne Breakfast in Bed', price: '$85/couple', desc: 'Moët & Chandon + full gourmet breakfast platter' },
      { name: 'Midnight Chocolate Fondue & Wine', price: '$65/couple', desc: 'Belgian dark & white chocolate, strawberries, marshmallows' }
    ]
  }
];

const CoupleFineDining = ({ onOpenBookingModal }) => {
  const [activeVenue, setActiveVenue] = useState(diningVenues[0]);

  return (
    <section id="couple-dining" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-widest">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Romantic Dining & Cuisine</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Culinary Love Stories
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Every plate is a declaration of love. From oceanview candlelit tables to private in-suite butler dinners — dining here is an experience that speaks louder than words.
          </p>
        </div>

        {/* Venue Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {diningVenues.map((venue) => (
            <button
              key={venue.id}
              type="button"
              onClick={() => setActiveVenue(venue)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeVenue.id === venue.id
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 ring-2 ring-rose-400'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {venue.name.split('—')[0].trim()}
            </button>
          ))}
        </div>

        {/* Active Venue Card */}
        <div className="mt-10 bg-stone-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative h-72 lg:h-auto min-h-[380px] bg-stone-950">
              <CoupleImageSlideshow
                images={activeVenue.images}
                interval={1600}
                alt={activeVenue.name}
                showBadge={true}
                badgeText={activeVenue.tag}
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px]"
              />
              <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
                <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-1.5 text-xs text-white">
                  <Clock className="w-3.5 h-3.5 text-rose-400" />
                  <span>{activeVenue.timing}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">{activeVenue.name}</h3>
                <p className="mt-2 text-stone-300 text-xs sm:text-sm leading-relaxed font-light">{activeVenue.desc}</p>

                <div className="mt-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Signature Dishes:</span>
                  </div>
                  {activeVenue.featuredMenu.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-white">{item.name}</div>
                        <div className="text-xs text-stone-400 mt-0.5">{item.desc}</div>
                      </div>
                      <div className="font-serif font-bold text-rose-400 text-base shrink-0">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-stone-400">🍾 Champagne welcome glass included</div>
                <button
                  type="button"
                  onClick={() => onOpenBookingModal?.({ roomTitle: `Table Reservation: ${activeVenue.name}`, badge: 'Fine Dining' })}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Reserve Table</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleFineDining;

