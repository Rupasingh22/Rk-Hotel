import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Wine,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowRight,
  Flame,
  Star,
  Users,
  Award
} from 'lucide-react';
import ImageSlideshow from './ImageSlideshow';
import { diningGallery20 } from './serviceImagesData';

const diningVenues = [
  {
    id: 'cellar',
    name: 'Subterranean 600-Label Wine Cellar',
    type: 'Rare Vintages & Sommelier Tasting',
    hours: '05:00 PM – 11:30 PM',
    capacity: 'Intimate • Max 12 Connoisseurs',
    desc: 'Deep beneath the resort in natural limestone vaults, savor 6-course degustation flights paired with rare 1982 Grand Cru Bordeaux and vintage champagnes by Master Sommelier Lucian.',
    signatureDishes: [
      'Perigord Black Truffle Tagliolini',
      'A5 Miyazaki Wagyu with Morel Reduction',
      'Valrhona Grand Cru Dark Chocolate Fondant'
    ],
    perks: ['Custom Sommelier Cellar Tour', 'Rare Vintage Coravin Flights', 'Engraved Crystal Keepsake Glass']
  },
  {
    id: 'beach-gazebo',
    name: 'Private Beach Gazebo 7-Course Dinner',
    type: 'Bespoke Coastal Romantic Dining',
    hours: '06:30 PM – 11:00 PM',
    capacity: 'Couples Exclusive • 1 Party per Gazebo',
    desc: 'An isolated candlelit silk pavilion where gentle waves meet the shore. Enjoy fresh caught lobsters, vintage Moët & Chandon, and a private solo violinist under starry skies.',
    signatureDishes: [
      'Butter-Poached Ocean King Lobster',
      'Wild Saffron Sea Bass Ceviche',
      'Smoked Madagascar Vanilla Firepit Flambé'
    ],
    perks: ['Dedicated Butler & Solo Musician', 'Candlelit Floral Beach Pathway', 'Complimentary Champagne Bottle']
  },
  {
    id: 'suite-chef',
    name: 'In-Suite Private Master Chef & Teppanyaki',
    type: '24/7 Villa & Penthouse Live Cooking',
    hours: '24 Hours On-Demand',
    capacity: '2 to 10 Guests (In-Suite / Terrace)',
    desc: 'Have our Michelin-trained chef prepare bespoke charcoal grilled delicacies, fresh seafood harvests, or artisanal ramen right on your private suite terrace or villa lawn.',
    signatureDishes: [
      'Charcoal Grilled Jumbo Tiger Prawns',
      'Tableside Hand-Rolled Toro Sushi Flight',
      'Artisanal Midnight Truffle Pasta'
    ],
    perks: ['Interactive Cooking Experience', 'Bespoke Diet Customization', 'Flair Mixologist Pairing Available']
  },
  {
    id: 'rooftop-lounge',
    name: 'The Golden Crest Sunset Champagne Bar',
    type: 'Rooftop Caviar & Mixology Lounge',
    hours: '04:00 PM – 01:00 AM',
    capacity: 'Open Seating & VIP Cabanas',
    desc: 'Perched on the 14th floor overlooking the ocean, enjoy signature botanical craft cocktails, Beluga caviar service, and sunset ambient DJ sets with sweeping panoramic views.',
    signatureDishes: [
      'Royal Beluga Caviar with Blinis',
      'Smoked Golden Negroni with Gold Leaf',
      'Crispy Softshell Crab Sliders'
    ],
    perks: ['Sunset DJ Lounge Sessions', 'VIP Infinity Pool Cabana Access', 'Late-Night Gourmet Bar Menu']
  }
];

const dietaryBadges = [
  { label: '100% Organic Farm Sourced', icon: '🌿' },
  { label: 'Jain & Pure Veg Menus', icon: '✨' },
  { label: 'Halal Certified Preparation', icon: '⭐' },
  { label: 'Gluten-Free Artisanal Breads', icon: '🌾' },
  { label: 'Keto & Plant-Based Degustation', icon: '🥗' }
];

const HauteDiningSection = ({ onOpenBookingModal }) => {
  const [activeVenueId, setActiveVenueId] = useState('cellar');

  const currentVenue =
    diningVenues.find((v) => v.id === activeVenueId) || diningVenues[0];

  const handleBookDining = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal({
        roomTitle: `Culinary Reservation: ${currentVenue.name}`,
        ratePerNight: 0,
        badge: currentVenue.type
      });
    }
  };

  return (
    <section id="haute-dining" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-700" />
            <span>Michelin Gastronomy & Wine Arts</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight">
            Haute Gastronomy & Private Dining
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg font-light leading-relaxed">
            Led by Executive Chef Antoine Laurent, our culinary artisans craft multisensory tasting menus, private beach dinners, and subterranean wine cellar pairings with 20 live rotating photos.
          </p>
        </div>

        {/* Dietary assurance pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {dietaryBadges.map((badge, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stone-100 border border-stone-200 text-xs font-medium text-stone-700 shadow-sm"
            >
              <span>{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>

        {/* Venue Selector Navigation Pills */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          {diningVenues.map((venue) => (
            <button
              key={venue.id}
              type="button"
              onClick={() => setActiveVenueId(venue.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeVenueId === venue.id
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30 ring-2 ring-amber-400'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{venue.name.split('&')[0]}</span>
            </button>
          ))}
        </div>

        {/* Active Dining Showcase Card with 20-Photo Slideshow */}
        <div className="mt-10 bg-stone-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-stone-800 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left 20-Photo Auto Slideshow changing every 1 second */}
            <div className="lg:col-span-6 relative h-80 lg:h-auto min-h-[420px] bg-stone-950">
              <ImageSlideshow
                images={diningGallery20}
                interval={1000}
                alt={currentVenue.name}
                showBadge={true}
                badgeText={currentVenue.type}
                overlayGradient="from-stone-950/90 via-stone-950/20 to-transparent"
                aspectRatioClass="h-full w-full min-h-[420px]"
              />

              {/* Hours & Capacity Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-30 flex items-center justify-between text-xs text-white pointer-events-none">
                <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{currentVenue.hours}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-amber-300">
                  <Users className="w-3.5 h-3.5" />
                  <span>{currentVenue.capacity}</span>
                </div>
              </div>
            </div>

            {/* Right Detailed Description & Signature Dishes */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {currentVenue.name}
                </h3>
                <p className="mt-3 text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                  {currentVenue.desc}
                </p>

                {/* Signature Dishes */}
                <div className="mt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2">
                    <Flame className="w-3.5 h-3.5" />
                    <span>Executive Chef Signature Highlights:</span>
                  </div>
                  <div className="space-y-2">
                    {currentVenue.signatureDishes.map((dish, dIdx) => (
                      <div
                        key={dIdx}
                        className="p-2.5 rounded-xl bg-stone-800/80 border border-stone-700 flex items-center gap-2.5 text-xs sm:text-sm text-stone-200"
                      >
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{dish}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exclusive Perks */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                    Included Dining Privileges:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentVenue.perks.map((perk, pIdx) => (
                      <span
                        key={pIdx}
                        className="text-xs px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3 h-3 text-amber-400" />
                        <span>{perk}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleBookDining}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Reserve Table / Private Chef Experience</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default HauteDiningSection;
