import React, { useState } from 'react';
import {
  Tag,
  Sparkles,
  Gift,
  Clock,
  Copy,
  Check,
  ArrowRight,
  Heart,
  User,
  Users
} from 'lucide-react';
import HomeImageSlideshow from './HomeImageSlideshow';
import { offersRomance20, offersSquad20, offersSummer20 } from './homeImagesData';

const offers = [
  {
    id: 1,
    title: 'Romantic Couple Escape',
    discount: '30% OFF',
    desc: 'Includes beachside candlelight 4-course dinner, complimentary sparkling wine bottle, and 60-minute couple aromatherapy spa.',
    code: 'HONEY30',
    validTill: 'Limited Time Deal',
    target: 'Couple Suites',
    icon: Heart,
    color: 'from-rose-500 to-pink-600',
    images: offersRomance20
  },
  {
    id: 2,
    title: 'Bachelor Weekend Blowout',
    discount: '25% OFF + VIP PASS',
    desc: 'Unlimited craft beer welcome bucket, priority VIP access to the Azure rooftop nightclub, and late 4:00 PM checkout.',
    code: 'BACHELOR25',
    validTill: 'Friday - Sunday Stays',
    target: 'Bachelor Rooms',
    icon: User,
    color: 'from-blue-600 to-indigo-700',
    images: offersSquad20
  },
  {
    id: 3,
    title: 'Family Summer Sanctuary',
    discount: 'KIDS DINE & STAY FREE',
    desc: 'Complimentary buffet for kids under 10, free access to the waterpark, and a complimentary 4-hour supervised kids club pass.',
    code: 'FAMILYKIDS',
    validTill: 'All Season Long',
    target: 'Family Suites',
    icon: Users,
    color: 'from-amber-500 to-orange-600',
    images: offersSummer20
  }
];

const OffersSection = ({ onOpenBookingModal }) => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section id="offers" className="py-20 lg:py-28 bg-stone-100/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-widest">
            <Gift className="w-3.5 h-3.5 text-amber-700" />
            <span>Seasonal Privileges</span>
          </div>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Special Offers & Packages
          </h2>
          <p className="mt-4 text-stone-600 text-base sm:text-lg">
            Unlock extraordinary savings and exclusive luxury complimentary perks designed for your dream getaway.
          </p>
        </div>

        {/* OFFERS GRID */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer) => {
            const Icon = offer.icon;
            const isCopied = copiedCode === offer.code;

            return (
              <div
                key={offer.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image Banner with 20-photo slideshow */}
                <div className="relative h-56 overflow-hidden">
                  <HomeImageSlideshow
                    images={offer.images}
                    interval={3500 + offer.id * 250}
                    alt={offer.title}
                    aspectRatioClass="h-full w-full"
                    overlayGradient="from-stone-950/80 via-stone-950/20 to-transparent"
                    showCounter={true}
                    showDots={true}
                    showControls={true}
                    showBadge={false}
                  />

                  <div className="absolute top-4 left-4 z-40">
                    <span className="bg-amber-500 text-stone-950 text-xs font-black px-3 py-1.5 rounded-xl shadow-lg uppercase tracking-wider">
                      {offer.discount}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-40 flex items-center justify-between text-white text-xs">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Icon className="w-4 h-4 text-amber-400" />
                      <span>{offer.target}</span>
                    </span>
                    <span className="text-stone-300 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {offer.validTill}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                      {offer.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {offer.desc}
                    </p>
                  </div>

                  {/* Promo Code Copy Box */}
                  <div className="pt-2">
                    <div className="p-3 bg-stone-50 rounded-2xl border border-dashed border-amber-400/80 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-stone-500">Promo Code</div>
                        <div className="text-sm font-mono font-bold text-stone-900 tracking-wider">
                          {offer.code}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(offer.code)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Book with offer */}
                    <button
                      type="button"
                      onClick={() => onOpenBookingModal?.({ promo: offer.code, offerTitle: offer.title })}
                      className="mt-4 w-full py-3 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <span>Claim This Offer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default OffersSection;
