import React from 'react';
import {
  Coffee,
  Sparkles,
  IceCream2,
  Clock,
  CheckCircle2,
  ArrowRight,
  Heart,
  Smile,
  Cookie
} from 'lucide-react';
import FamilyImageSlideshow from './FamilyImageSlideshow';
import { familyCafe20 } from './familyImagesData';

const cafeTreats = [
  { name: '18-Flavor Italian Gelato Bar', price: '$5 / scoop', tag: '🍨 Kids Favorite', desc: 'Authentic artisan gelato: Nutella crunch, Sicilian pistachio, wild mango sorbet, Belgian dark chocolate, & strawberry swirl.' },
  { name: 'Specialty Parent Espresso & Cold Brew', price: '$6 - $8', tag: '☕ Parent Fuel', desc: 'Single-origin Ethiopian roasts, velvet oat milk lattes, iced caramel macchiatos, and nitro cold brew.' },
  { name: 'Fresh Morning French Viennoiserie', price: '$4 - $7', tag: '🥐 Baked at 6 AM', desc: 'Flaky pain au chocolat, almond croissants, warm cinnamon buns, and gluten-free wild blueberry muffins.' },
  { name: 'Organic Tropical Cold-Press Juices', price: '$7', tag: '🥤 Pure Wellness', desc: 'Freshly squeezed watermelon-mint, orange-pineapple booster, and green detox smoothies.' },
  { name: 'Giant Family Cookie Sharing Board', price: '$22', tag: '🍪 Fun for 4', desc: 'Warm gooey chocolate chip cookies, fudge brownies, marshmallows, and house vanilla bean dipping cream.' },
  { name: 'DIY Cookie & Cupcake Decorating Hour', price: 'Complimentary', tag: '🎨 Daily at 3:30 PM', desc: 'Children receive chef aprons and decorate their own cookies with colorful frostings, sprinkles, and fruit.' }
];

const FamilyCafe = ({ onOpenBookingModal }) => {
  return (
    <section id="family-cafe" className="py-20 lg:py-28 bg-stone-50 text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5 text-amber-600" />
            <span>Artisan Bakery, Gelato & Kid-Friendly Café</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Sweet Mornings & Afternoon Gelato Smiles
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            From the aroma of fresh butter croissants and steaming parent flat whites to afternoon gelato waffle cones, our family café is everyone's happy place.
          </p>
        </div>

        {/* Big Showcase Card */}
        <div className="mt-12 bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* 20-Photo Auto Slideshow */}
            <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[480px] bg-stone-100">
              <FamilyImageSlideshow
                images={familyCafe20}
                interval={1800}
                alt="Family Gelato Bar and Bakery Café"
                showBadge={true}
                badgeText="🍨 18 Artisan Gelato Flavors"
                showCounter={true}
                showDots={true}
                aspectRatioClass="h-full w-full min-h-[380px] lg:min-h-[480px]"
              />
              <div className="absolute bottom-4 left-4 z-30 pointer-events-none">
                <div className="bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open 6:30 AM – 10:30 PM Daily</span>
                </div>
              </div>
            </div>

            {/* Menu List */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                    The Sweet Oasis
                  </span>
                  <span className="text-xs text-stone-500 font-medium">Outdoor Garden Seating Available</span>
                </div>

                <h3 className="mt-1 text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                  La Dolce Family Café & Bakery
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Parents relax with award-winning barista brews while kids choose between hand-spun gelato cones or join the afternoon cupcake decorating workshop.
                </p>

                {/* Treats Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cafeTreats.map((item, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80 hover:border-amber-300 transition-colors">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-amber-700">{item.tag}</span>
                        <span className="text-xs font-bold text-stone-800">{item.price}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-stone-900 mt-1">{item.name}</h4>
                      <p className="mt-1 text-[11px] text-stone-500 leading-normal">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (onOpenBookingModal) {
                    onOpenBookingModal({
                      roomTitle: 'Family Bakery & Gelato Pass',
                      category: 'family',
                      specialRequests: 'Reserved Family Afternoon High Tea & Gelato Package'
                    });
                  }
                }}
                className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm shadow-xl shadow-amber-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Cookie className="w-4 h-4" />
                <span>Reserve Family Afternoon Tea & Bakery Table</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FamilyCafe;
